# Archive de la documentation par version : la PR #2851 (en brouillon)

État de la PR #2851 « Documentation : archive par version (branches Netlify) », passée en brouillon le 02/12/2026
le temps de trancher entre cette solution et ses alternatives ([archive-documentation-versions](./archive-documentation-versions.md)).

| | |
|---|---|
| Branche | `feat/releases-docs-versions` |
| Dernier rebase sur `dev` | 02/12/2026, tête `a21601399` |
| État | brouillon, fusionnable, 4 commentaires de revue sans réponse |
| Impact sur la librairie publiée | aucun (Storybook, scripts et workflow uniquement) |

---

## Besoin

Un client a demandé à consulter la documentation d'une version précédente. La doc en ligne ne montre que la dernière version.

## Approches écartées avant la PR

| Approche | Raison de l'abandon |
|---|---|
| Lier les previews Netlify des PR de release | Artefacts de relecture, supprimés par Netlify (30 à 90 jours selon l'offre) : liens morts dans la doc officielle |
| GitHub Pages en sous-dossier (`…github.io/design-system-v3/v1.2.2/`) | Testé sur un build : chemins d'images absolus et liens internes `/?path=` cassés. Pour les anciennes versions, corrigeables seulement en post-traitant le build (voir les chiffres ci-dessous) |

Chiffres des chemins absolus, selon la source :

| Source | Chemins d'images absolus | Liens internes `/?path=` |
|---|---|---|
| Description de la PR #2851 (27/11/2026) | 174 dans 43 fichiers | 155 dans 41 fichiers |
| [archive-documentation-versions](./archive-documentation-versions.md) (02/12/2026, recherche de toutes les entrées de `.storybook/public` dans `src` et `.storybook`) | 282 dans 83 fichiers | non mesuré |

L'écart vient de la méthode de comptage ou de l'évolution du code entre les deux dates ; l'ordre de grandeur est le même.
Une réécriture des chemins d'images dans le build a été testée le 02/12 (images affichées dans une archive servie en sous-dossier) ; les liens `/?path=` n'ont pas été testés.

## Solution de la PR : une branche Netlify par version

Netlify ne supprime jamais automatiquement le dernier déploiement d'une branche. Chaque version est donc archivée sur une branche qui ne reçoit plus de commit,
et servie à la racine d'un sous-domaine : chemins absolus et liens internes fonctionnent sans modification.

| Version | Branche | Archive |
|---|---|---|
| 1.2.2 | `archive-v1-2-2` | `https://archive-v1-2-2--cnam-design-system.netlify.app/` |

### Workflow `.github/workflows/docs-archive.yml`

Déclenché à la publication d'une release, ou à la main (`workflow_dispatch`, champ `tag`) pour les anciennes versions :

1. valide le tag (`vX.Y.Z`) ;
2. crée la branche `archive-vX-Y-Z` sur le commit du tag. Netlify la construit avec le `netlify.toml` du tag ;
3. attend une réponse HTTP 200 de l'archive (30 min maximum) ;
4. ajoute alors la version à `versions.json`, sur la branche `docs-archive-index` ;
5. si l'archive ne répond pas, supprime la branche et échoue.

Aucun secret : le workflow utilise le `GITHUB_TOKEN` (`contents: write`). Les branches qu'il pousse ne déclenchent pas les autres workflows du dépôt.

### Menu « Version » (barre d'outils Storybook)

- Bouton `Version X.Y.Z` (version de `package.json`), sur toutes les pages.
- Lit `versions.json` sur `raw.githubusercontent.com`.
- Trois états : doc maintenue, doc archivée (une version plus récente est dans l'index), index indisponible.
- Archives ouvertes dans un nouvel onglet, signalé à l'écran et dans le nom accessible (RGAA 13.2).
- `PopoverProvider` + `TooltipLinkList` plutôt qu'un `Select` : avec un `Select`, chaque flèche du clavier changerait de page.

### Fichiers

| Fichier | Rôle |
|---|---|
| `.github/workflows/docs-archive.yml` | création de la branche d'archive, attente, mise à jour de l'index |
| `scripts/lib/docArchive.mjs`, `scripts/docs-archive-index.mjs` | lecture et mise à jour de `versions.json` (tri, doublons, fichier absent ou invalide) |
| `.storybook/addons/versions/` | menu, URL des archives, statut maintenu / archivé |
| `.storybook/manager.ts` | enregistrement du menu |
| tests (`versions.spec.ts`, `docArchive.spec.ts`) | 48 tests au total avec `src/stories/Demarrer` |

### Actions prévues après le merge

1. Netlify (administrateur, une fois) : activer les branch deploys pour le motif `archive-v*` sur le site `cnam-design-system`.
2. Archiver les versions existantes en lançant le workflow une fois par tag.
3. Les releases suivantes sont archivées automatiquement (le workflow doit être présent dans le commit du tag).

### Limites déjà identifiées dans la PR

- Les archives des versions antérieures à la PR n'affichent pas le menu elles-mêmes.
- Un build Netlify par version archivée.
- La durabilité repose sur la règle de conservation actuelle de Netlify.
- Le nom du site Netlify est écrit à deux endroits (workflow et `versions.ts`).

---

## Revue (VachetVirginie, 30/11/2026) : constats vérifiés dans le code

| # | Commentaire | Constat |
|---|---|---|
| 1 | Combien d'hébergements possibles ? | Aucun nombre maximal de branch deploys documenté. Le dernier déploiement de chaque branche est conservé ; les autres sont supprimés après 90 jours par défaut, réglage dépendant de l'offre ([doc Netlify](https://docs.netlify.com/site-deploys/manage-deploys/)). |
| 2 | Le workflow reconstruit les sources au lieu de restaurer le site d'époque | Fondé pour le rattrapage d'anciens tags : environnement, dépendances ou ressources externes ont pu changer. Au déclenchement normal (release), le build a lieu au moment de la sortie. |
| 3 | Le statut « version maintenue » est déduit de façon fragile | Confirmé : `isArchivedDoc` ne regarde que l'index. Index indisponible ou dernière archive : une archive se présente comme maintenue. |
| 4 | Dette d'exploitation Netlify, vérification par HTTP 200, suppression sur délai dépassé | Confirmé : un 200 ne prouve pas que le bon tag est servi, et `git push origin --delete` s'exécute sans condition, y compris sur une archive existante lors d'une relance. |

## Corrections possibles si la PR est reprise telle quelle

| Point | Correction |
|---|---|
| 3 | Déduire le statut archivé de l'adresse servie (hôte `archive-v*--`), plus de l'index |
| 4 | Vérifier le déploiement par l'API Netlify : `https://api.netlify.com/api/v1/sites/cnam-design-system.netlify.app/deploys?branch=archive-vX-Y-Z`, état `ready` et `commit_ref` égal au SHA du tag. Appel vérifié le 02/12/2026 : il répond sans jeton (interrogé par le domaine, pas par le nom du site) et renvoie `state`, `branch`, `commit_ref`. Ne supprimer la branche que si ce run l'a créée |
| 2 | Documenter le risque du rattrapage d'anciens tags ; vérifier chaque archive rattrapée à l'œil |
| 1 | Joindre le build en zip à la GitHub Release, pour pouvoir republier sans reconstruire si Netlify supprime une archive |

## Ce qui reste réutilisable quelle que soit la décision

- Le menu « Version » et ses choix d'accessibilité.
- L'index `versions.json` et son script de mise à jour, avec leurs tests.
- Seuls changent, selon l'option retenue : le workflow, `archiveUrl` et la détection du statut archivé.

## Décision attendue

Reprendre cette PR avec les corrections ci-dessus, ou basculer vers une des alternatives de [archive-documentation-versions](./archive-documentation-versions.md).
