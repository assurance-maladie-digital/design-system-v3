# Archive de la documentation par version : alternatives aux branches Netlify

Étude liée à la PR #2851 (menu « Version » de Storybook et workflow `docs-archive.yml`),
suite à la revue de VachetVirginie (4 commentaires du 30/11/2026).

## Contexte

La PR #2851 archive chaque version ainsi :

1. à la publication d'une release, le workflow pousse le tag sur une branche `archive-vX-Y-Z` ;
2. Netlify construit cette branche (branch deploy) et la sert sur `https://archive-vX-Y-Z--cnam-design-system.netlify.app/` ;
3. le workflow attend un HTTP 200, puis ajoute la version à `versions.json` (branche `docs-archive-index`) ;
4. le menu « Version » lit cet index et en déduit si la doc consultée est une archive.

## Problèmes relevés en revue (vérifiés dans le code)

| # | Problème | Constat |
|---|---|---|
| 1 | Durée de conservation | Netlify conserve le dernier déploiement réussi de chaque branche ; les autres sont supprimés après 90 jours par défaut, réglage modifiable selon l'offre ([doc Netlify](https://docs.netlify.com/site-deploys/manage-deploys/)). Aucun nombre maximal de branch deploys n'est documenté. Ces règles appartiennent à l'hébergeur et peuvent changer. |
| 2 | Reconstruction des sources | Netlify construit le tag. À la release, l'environnement est encore le bon. Pour un rattrapage (`workflow_dispatch` sur un ancien tag), l'image de build, les dépendances ou des ressources externes ont pu changer : le build peut échouer ou différer du site publié à l'époque. |
| 3 | Statut « version maintenue » | `isArchivedDoc` (`.storybook/addons/versions/versions.ts`) ne considère la doc comme archivée que si l'index contient une version plus récente. Si l'index est indisponible, une archive se présente comme maintenue. La dernière archive aussi, tant qu'aucune version plus récente n'est archivée. |
| 4 | Vérification et suppression | Un HTTP 200 ne prouve pas que le site servi correspond au bon tag. Sur délai dépassé, `git push origin --delete "$BRANCH"` s'exécute sans condition, y compris lors d'une relance sur une archive existante. |
| 5 | Exploitation | Une branche technique par version, un réglage Netlify hors du dépôt (`archive-v*`), des URL liées au nom du site Netlify. |

## Principe proposé

**Construire chaque version une seule fois, à la release, et conserver le résultat comme des fichiers figés qui nous appartiennent.**
L'hébergeur ne fait plus que servir ces fichiers : il ne construit rien et ne décide pas de leur conservation.

Dans toutes les options ci-dessous, le workflow :

1. construit Storybook depuis le tag, dans GitHub Actions (`pnpm run build-storybook`) ;
2. écrit un fichier `version.json` dans le build (`{ "version", "sha", "date" }`) ;
3. joint le build en `.zip` à la GitHub Release : c'est la copie de référence, redéployable à tout moment sans reconstruction ;
4. publie le build (selon l'option) ;
5. vérifie le déploiement en lisant `version.json` et en comparant le SHA, et non plus un simple HTTP 200 ;
6. n'ajoute la version à l'index qu'après cette vérification. En cas d'échec, rien n'est supprimé : le workflow échoue, simplement.

Le fichier `version.json` est écrit par le workflow, il fonctionne donc aussi pour les anciens tags, qui ne le contiennent pas dans leurs sources.

## Mesures (build local de la branche, 02/12/2026)

| Mesure | Valeur |
|---|---|
| Taille du build Storybook | 60 Mo, 1 984 fichiers |
| Taille compressée (`tar.gz`) | 18 Mo |
| Plus gros dossiers | `assets/` 21 Mo, `services/` 11 Mo, `sb-manager/` 6 Mo, `manifests/` 4 Mo |
| Mémoire | lancé directement (`storybook build`), le build manque de mémoire ; il passe avec `NODE_OPTIONS=--max-old-space-size=8192`, valeur déjà fixée par le script `build-storybook` que Netlify utilise |

Avec une release par mois environ, cela représente de l'ordre de 0,7 Go par an non compressé.

### Point bloquant : les chemins absolus vers `.storybook/public`

La doc référence ses images en chemin absolu (`/home-line.svg`, `/captcha/captcha.png`, `/logos/…`) :
**282 références dans 83 fichiers** (60 `.mdx`, 23 `.ts`), que l'on retrouve dans 79 fichiers du build.

Test : le build servi sous `/v0.0.0/` fonctionne (Storybook, navigation, docs), mais **les 9 images de la page d'accueil ne s'affichent pas** : elles sont demandées à la racine (`/home-line.svg`) et non dans `/v0.0.0/`.

Conséquence : toute solution qui sert les archives **dans un sous-dossier** doit traiter ces chemins. Une solution qui sert chaque archive **à la racine d'un sous-domaine** n'est pas concernée.

## Options

### Option A : un site d'archives unique, une version par sous-dossier

`https://<site-archives>/v1.2.0/`, servi par un seul site (Netlify ou GitHub Pages) depuis un dépôt dédié.

- **Conservation** : un seul déploiement contient toutes les versions. Le déploiement publié n'est jamais supprimé automatiquement, et les fichiers sont aussi dans git et dans les Releases.
- **Statut maintenu / archivé** : déduit de l'adresse (`/vX.Y.Z/` = archive), sans dépendre de l'index.
- **Dépôt dédié plutôt qu'une branche du dépôt principal**, pour ne pas alourdir les clones (environ 60 Mo par version).
- **Chemins absolus** : à traiter, deux pistes complémentaires :
  - *versions à venir* : rendre les chemins indépendants de la racine dans les sources (83 fichiers). À tester : Vite réécrit les chemins relatifs des templates Vue, la forme exacte (`./x`, `import.meta.env.BASE_URL`) doit être validée sur le build ;
  - *versions déjà publiées* : copier à la racine du site d'archives le dossier `public` de la version la plus récente, en repli. Les images inchangées s'affichent ; une image modifiée ou supprimée entre deux versions peut être inexacte dans une ancienne archive.
- **Coût** : un dépôt et un site à créer, une correction des chemins à faire.

### Option B : un déploiement Netlify par version, depuis le build figé

Le workflow publie le build déjà construit avec la CLI Netlify : `netlify deploy --dir <build> --alias v1-2-0`.
L'archive est servie à la racine de `https://v1-2-0--<site>.netlify.app/`.

- **Ce qui est réglé** : plus de reconstruction par Netlify (point 2), plus de branche Git par version (point 5), chemins absolus sans problème (servis à la racine), vérification par `version.json` (point 4).
- **Ce qui reste** : la conservation dépend toujours des règles Netlify pour les déploiements par alias (point 1, à vérifier). Le zip de la Release limite le risque : une archive supprimée se redéploie en une commande, sans reconstruction.
- **Prérequis** : un jeton Netlify (`NETLIFY_AUTH_TOKEN`) dans les secrets du dépôt.
- **Coût** : faible, proche de la PR actuelle (le workflow change, le menu et l'index restent).

### Options écartées ou à vérifier

| Option | Raison |
|---|---|
| Chromatic | Le dépôt publie déjà `prod` sur Chromatic (`chromatic.yml`) et chaque build y a une adresse permanente. Règles de conservation et usage comme doc publique à vérifier ; ajoute une dépendance à un service tiers. |
| Stockage objet + CDN (S3, OVH…) | Solide, mais demande de l'infrastructure, des secrets et un budget côté CNAM : disproportionné. |
| Zip seul dans la Release | Très fiable pour conserver, mais rien n'est consultable en ligne. Retenu en complément de A ou B. |

## Comparaison

| Critère | PR actuelle (branches) | A (site unique) | B (CLI + alias) |
|---|---|---|---|
| Reconstruction tardive | oui | non | non |
| Copie de référence (zip) | non | oui | oui |
| Conservation dépendante de Netlify | oui | non (si GitHub Pages) / faible (si Netlify) | oui, atténuée par le zip |
| Vérification du bon tag | HTTP 200 | `version.json` | `version.json` |
| Suppression sur échec | oui | non | non |
| Branche Git par version | oui | non | non |
| Chemins absolus | sans problème | à corriger | sans problème |
| Statut maintenu / archivé fiable | non | oui (adresse) | oui (adresse ou variable de build) |
| Effort | fait | élevé | faible |

## Recommandation

1. **Court terme : option B.** Elle règle les points 2, 4 et 5 pour un effort faible, et le zip de la Release couvre le risque de conservation du point 1.
2. **Dans tous les cas, corriger le point 3** : déduire le statut archivé de l'adresse servie (sous-domaine `vX-Y-Z--` ou sous-dossier `/vX.Y.Z/`), et non de l'index.
3. **Si la dépendance à Netlify doit disparaître : option A**, une fois les chemins des sources corrigés, en réutilisant les zips des Releases déjà archivées.

## Questions ouvertes

- Quelle durée de conservation Netlify s'applique à l'offre du site `cnam-design-system`, et aux déploiements par alias ?
- Un jeton Netlify peut-il être ajouté aux secrets du dépôt ?
- Faut-il archiver les versions antérieures à la mise en place (rattrapage) ? Si oui, leur build devra être vérifié manuellement (point 2).
- Quelles versions afficher comme « maintenues » ou « supportées » : seulement la dernière, ou la dernière de chaque majeure ?
