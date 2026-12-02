# Archive de la documentation : option A, un site d'archives unique

Suite de l'étude [archive-documentation-versions](./archive-documentation-versions.md) (PR #2851).
Ce document détaille l'**option A** : toutes les versions archivées servies par un seul site,
une version par sous-dossier (`https://<site-archives>/v1.2.0/`).

> **Principe** : chaque version est construite une seule fois, à la release. Le build est figé,
> conservé en zip dans la GitHub Release et publié dans un dépôt dédié. L'hébergeur ne construit
> rien et ne décide pas de la conservation : il sert le contenu du dépôt.

---

## Architecture

```
assurance-maladie-digital/design-system-v3          assurance-maladie-digital/<dépôt d'archives>
──────────────────────────────────────────          ─────────────────────────────────────────────
release vX.Y.Z publiée                               main
   │                                                  ├── index.html      → redirige vers la doc maintenue
   ├─ build Storybook du tag (une seule fois)         ├── versions.json   → index lu par le menu « Version »
   ├─ réécriture des chemins + version.json           ├── v1.2.0/         → build figé + version.json
   ├─ zip joint à la Release (copie de référence)     ├── v1.3.0/
   └─ commit dans le dépôt d'archives ──────────────► └── …
                                                          │
                                                          ▼
                                                  site statique unique (Netlify ou GitHub Pages)
                                                  https://<site-archives>/vX.Y.Z/
```

Le fichier `versions.json` et le dossier de la version sont ajoutés **dans le même commit** :
le déploiement étant atomique, une version apparaît dans le menu exactement quand ses fichiers sont en ligne.
Plus besoin d'attendre puis de supprimer quoi que ce soit en cas d'échec.

---

## Mesures et vérifications (build local, 02/12/2026)

### Taille

| Mesure | Valeur |
|---|---|
| Build Storybook | 60 Mo, 1 984 fichiers (18 Mo en `tar.gz`) |
| Dont `.storybook/public` | 13 Mo, identiques d'une version à l'autre en grande partie |
| Plus gros fichier | 4,1 Mo (`sb-manager/globals-runtime.js`) |
| Mémoire du build | échec avec les réglages par défaut, passe avec `NODE_OPTIONS=--max-old-space-size=8192` |

### Chemins absolus : la réécriture après build fonctionne

La doc référence les fichiers de `.storybook/public` en chemin absolu (`/home-line.svg`, `/captcha/captcha.png`, `/components/sy-select.svg`…) :
282 références dans 83 fichiers source (60 `.mdx`, 23 `.ts`). Servis sous `/vX.Y.Z/`, ces fichiers sont demandés à la racine du site et n'existent pas.

Correction testée : réécrire, dans les `.js`, `.mjs` et `.html` du build, les chaînes qui commencent par `/<entrée de public>` en `./<entrée de public>`.
Tout le contenu Storybook (docs et stories) est rendu dans `iframe.html`, à la racine du build : un chemin relatif `./x` se résout donc en `/vX.Y.Z/x`.

| Page testée sous `/v0.0.0/` | Sans réécriture | Avec réécriture |
|---|---|---|
| Démarrer / Accueil | 0 image sur 9 | 9 sur 9 |
| Formulaires / Captcha | image du captcha en 404 | `/v0.0.0/captcha/captcha.png` en 200 |
| Formulaires / Selects / Introduction | non testé | 4 sur 4 |

Contrôles de la règle de réécriture :

- elle ne cible que les entrées réelles de `.storybook/public` (liste lue au moment du build, donc propre à chaque version) ;
- sur le build, toutes les chaînes réécrites sont des chemins de fichiers, y compris les chemins assemblés dans un template (`/components/sy-select${…}.svg`). Aucune route ni autre chaîne n'est touchée ;
- aucun fichier `.css` du build ne contient ces chemins. Si un `url(/x)` apparaît un jour dans le CSS (servi depuis `assets/`), la réécriture en `./x` serait fausse : le script doit alors échouer plutôt que réécrire.

Cette réécriture marche aussi pour les **anciennes versions** : elle s'applique au build, pas aux sources.
Corriger les sources (chemins indépendants de la racine) reste souhaitable à terme, mais n'est plus un prérequis.

---

## Hébergement

| | Site Netlify relié au dépôt d'archives | GitHub Pages |
|---|---|---|
| Limite de taille | pas de limite totale documentée ; 10 Mo par fichier recommandés ([forum Netlify](https://answers.netlify.com/t/what-is-the-maximum-allowed-object-size/145182)) | site publié limité à 1 Go ([doc GitHub](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits)), soit environ 16 versions à 60 Mo |
| Bande passante | selon l'offre Netlify | limite souple de 100 Go par mois |
| Conservation | le déploiement publié n'est jamais supprimé automatiquement | pas de notion de rétention : le site reflète la branche |
| Build | aucun (dossier publié = racine du dépôt) | aucun |
| Adresse | `https://<nom>.netlify.app/` ou domaine personnalisé | `https://assurance-maladie-digital.github.io/<dépôt>/` |

**Recommandation : un site Netlify dédié**, sans commande de build. La limite de 1 Go de GitHub Pages serait atteinte en un peu plus d'un an.
Le site actuel `cnam-design-system` n'est pas réutilisé : il sert la doc maintenue.

### Croissance du dépôt d'archives

- Environ 18 Mo compressés par version. Git ne stocke qu'une fois les fichiers identiques entre versions (une grande partie de `public`), la croissance réelle sera donc inférieure.
- Le dépôt reste sous la limite recommandée de 1 Go pendant plusieurs dizaines de versions.
- Au-delà, une version très ancienne peut être retirée du site sans être perdue : son zip reste dans la Release.

---

## Workflow `docs-archive.yml` (déclenché à la publication d'une release)

1. **Vérifier le tag** (`vX.Y.Z`) et refuser une version déjà présente dans le dépôt d'archives, sauf relance explicite (`workflow_dispatch` avec `force: true`).
2. **Construire** : checkout du tag, Node depuis `.nvmrc`, `pnpm install --frozen-lockfile`, puis `pnpm run build-storybook` avec `NODE_OPTIONS=--max-old-space-size=8192` (les runners GitHub ont 16 Go de mémoire).
3. **Post-traiter** avec `scripts/docs-archive-build.mjs` :
   - réécrire les chemins absolus vers `public` (voir ci-dessus), et échouer si un `.css` en contient ;
   - écrire `version.json` : `{ "version": "X.Y.Z", "sha": "<sha du tag>", "date": "<ISO>" }`.
4. **Conserver** : zipper le build et le joindre à la Release (`gh release upload vX.Y.Z docs-vX.Y.Z.zip`).
5. **Publier** : cloner le dépôt d'archives, copier le build dans `vX.Y.Z/`, ajouter la version à `versions.json` (script existant `docs-archive-index.mjs`), un seul commit, push.
6. **Vérifier** : lire `https://<site-archives>/vX.Y.Z/version.json` jusqu'à ce que le SHA corresponde (délai maximal de 15 min). En cas d'échec, le workflow échoue et **rien n'est supprimé**.

Ce qui disparaît par rapport à la PR #2851 : la branche `archive-vX-Y-Z`, l'attente d'un HTTP 200, la suppression de branche, le réglage Netlify `archive-v*` et la branche `docs-archive-index`.

### Accès au dépôt d'archives

Le `GITHUB_TOKEN` d'un workflow ne peut pas pousser dans un autre dépôt. Options :

| Option | Portée | Remarque |
|---|---|---|
| Clé de déploiement SSH (deploy key) en écriture | ce seul dépôt | la plus simple, recommandée |
| Jeton d'une GitHub App de l'organisation | dépôts choisis | plus de configuration |
| Jeton personnel | tous les dépôts de la personne | à éviter |

---

## Changements dans le menu « Version » (PR #2851)

| Élément | Aujourd'hui | Option A |
|---|---|---|
| `ARCHIVE_INDEX_URL` | `raw.githubusercontent.com/…/docs-archive-index/versions.json` | `https://<site-archives>/versions.json` |
| `archiveUrl(version)` | `https://archive-vX-Y-Z--cnam-design-system.netlify.app/` | `https://<site-archives>/vX.Y.Z/` |
| Doc archivée ou maintenue | une version plus récente existe dans l'index (fragile) | l'adresse servie : hôte du site d'archives, ou chemin `/vX.Y.Z/` |

La détection par l'adresse règle le point 3 de la revue : une archive se présente comme archive même si l'index est indisponible, et même si c'est la plus récente.

---

## Rattrapage des versions déjà publiées

Pour les versions antérieures à la mise en place, le workflow se lance à la main (`workflow_dispatch`) sur chaque tag.
Le risque relevé en revue reste valable : un ancien tag reconstruit aujourd'hui peut échouer ou différer du site d'époque.
Chaque archive rattrapée doit donc être vérifiée à l'œil (accueil, une page de composant, une story) avant d'être annoncée.
Les versions qui n'ont pas le menu « Version » ne pointeront pas vers les autres archives : c'est attendu.

---

## Coût et risques

| Élément | Effort |
|---|---|
| Créer le dépôt d'archives, le site Netlify et la clé de déploiement | administrateurs de l'organisation et de Netlify |
| Script `docs-archive-build.mjs` (réécriture + `version.json`) et ses tests | faible |
| Réécriture du workflow | moyen |
| Adaptation de `versions.ts` et de ses tests | faible |

| Risque | Parade |
|---|---|
| Une future version utilise `url(/x)` dans le CSS | le script échoue au lieu de produire une archive cassée |
| Une nouvelle forme de chemin absolu échappe à la réécriture | vérification visuelle de la première archive de chaque majeure ; à terme, corriger les sources |
| Le dépôt d'archives grossit | retirer les versions très anciennes du site, le zip reste dans la Release |
| Le build manque de mémoire | `NODE_OPTIONS` fixé dans le workflow |

---

## Questions ouvertes

- Qui crée le dépôt d'archives et le site Netlify, et avec quel nom (et domaine personnalisé ou non) ?
- La clé de déploiement convient-elle aux règles de sécurité de l'organisation ?
- Quelles anciennes versions faut-il rattraper ?
- Faut-il retirer du site les versions trop anciennes au bout d'un certain temps, ou tout garder ?
