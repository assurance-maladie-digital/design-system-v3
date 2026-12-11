# Veille Synapse — POC local

Évaluer une montée de version Vuetify **entre deux versions choisies**, puis
suivre les évolutions documentaires et de présentation dans le temps.
Le catalogue est lu dans `origin/feat/add-carto` avec `git show`, sans checkout
ni copie du graphe. Son commit et sa date de génération accompagnent les preuves.

## Démarrer depuis la racine du dépôt

Prérequis : Node de `.nvmrc`, pnpm du `packageManager`, dépendances déjà installées,
référence Git `origin/feat/add-carto` disponible. Aucune dépendance ajoutée.

```sh
pnpm veille:serve live
# http://127.0.0.1:4178
```

Dans « Évaluer une montée de version », confirmer la version actuelle et saisir
une cible stable exacte. Exemple de syntaxe : `3.9.0` → `3.9.2`.
La valeur initiale du champ actuel vient de la peerDependency du dépôt : elle
ne constitue pas une détection de la version installée dans votre application.

L’évaluation est aussi disponible en ligne de commande :

```sh
pnpm veille:upgrade 3.9.0 3.9.2
```

Cette commande consulte GitHub directement, **sans clé TinyFetch**. Elle prend
toutes les releases stables avec `départ < version <= cible`, même si des
versions plus récentes existent. Elle parcourt toutes les pages de releases
(maximum 20 pages de 100) : les dates de backports ne suivent pas forcément
l’ordre des versions. Si la cible est absente, l’API échoue ou l’historique
reste incomplet, aucune évaluation partielle n’est enregistrée.
Les préversions ne sont pas prises en charge dans ce POC.

Chaque release génère immédiatement une alerte à qualifier : notes publiées,
lien officiel, version exacte, composants candidats, contrôles proposés.
La détection de noms comme `VDialog` restreint le rapprochement ; sans nom
reconnu, le périmètre est conservateur et couvre les utilisateurs de Vuetify.
Une chaîne de dépendances explique les impacts indirects, repliés à l’écran.
Le catalogue peut contenir des liens larges : ces impacts restent à confirmer.

Les filtres permettent de sélectionner une évaluation, une release et un état
de décision. Les alertes générales non rattachables à une version exacte peuvent
être incluses ou exclues. Une modification de documentation n’est jamais
attribuée arbitrairement à la version installée.

## Veille continue : documentation et styles

Configurer les sources, symboles Vuetify et contrôles dans `sources.json`.
`VEILLE_CONFIG` permet de choisir un autre fichier JSON.
La configuration utilise explicitement la documentation Vuetify 3
(`v3.vuetifyjs.com`) et couvre dialogues, menus, calendriers, tableaux,
champs de saisie et le flux des 20 releases Vuetify les plus récentes.

Définir `TINYFISH_API_KEY` dans l’environnement, puis :

```sh
pnpm veille:collect
pnpm veille:serve live
```

Reprise ciblée d’une source et de ses styles : `pnpm veille:collect vuetify-dialog`.

Autre possibilité : renseigner `dev/veille/tinyfish.env` avec
`TINYFISH_API_KEY=votre-cle`. Le CLI charge automatiquement ce fichier local,
ignoré par Git. Ne pas partager sa valeur dans le chat ni la versionner.

Un modèle sans clé est fourni :

```sh
cp dev/veille/tinyfish.env.example dev/veille/tinyfish.env
```

Une collecte est ponctuelle : relancer la commande pour comparer. Aucun
planificateur, envoi de message ni abonnement payant n’est configuré par le POC.
L’API TinyFetch est appelée une fois par page documentaire, avec HTML,
`ttl: 0`, sélection de `main` et exclusion des menus/pieds de page.
La clé reste dans l’environnement serveur et n’est pas écrite dans les preuves.

| Source | Comparaison | Preuves conservées |
| --- | --- | --- |
| Documentation TinyFetch | Texte utile, nombres, liens et code ; espaces de prose normalisés | HTML extrait, texte normalisé, URL, dates, SHA-256 |
| Présentation HTTP + HTML rendu TinyFetch | CSS lié, imports CSS courants, styles intégrés, classes et styles inline du contenu principal | HTML initial et rendu, feuilles CSS avec URL, contenu comparé |
| Releases GitHub | Ajout ou édition des notes par version | Notes, tag, publication et lien officiel |

**Les changements de style sont conservés**, y compris marges, couleurs,
typographie et focus. Ils donnent lieu à une vérification visuelle et des
contrastes. Le texte des menus/pieds de page reste exclu des diffs documentaires.
Les feuilles CSS partagées sont comparées intégralement : elles peuvent aussi
contenir des règles utilisées ailleurs sur le site, donc générer du bruit.
Les URL hachées des bundles sont conservées dans les preuves sans être, à elles
seules, considérées comme un changement de CSS.

La première observation initialise la référence. Ensuite, chaque succès est
comparé à la dernière observation réussie du même périmètre. Une erreur de
collecte conserve la référence précédente et reste visible. Une modification
du fournisseur, de l’URL, du sélecteur ou du normaliseur réinitialise la référence.
Les alertes restent présentes et leurs décisions ne sont pas écrasées par
les collectes suivantes. Les sorties de la fenêtre des 20 releases ne sont
pas considérées comme des suppressions ; cette fenêtre est distincte de
l’évaluation d’upgrade, qui parcourt tout l’historique.

## Validation par l’équipe

Pour chaque alerte : examiner les preuves, confirmer le périmètre et choisir
« À examiner », « Action retenue » ou « Écartée », avec un nom et une justification.
Le journal conserve les décisions successives et leurs dates.
Le nom est déclaratif : ce POC local n’offre pas d’authentification multiutilisateur.

Les données sont dans `.data/live/` : `state.json` et observations datées dans
`snapshots/`. Ces données sont ignorées par Git. Une observation référencée
ne change pas après son écriture ; le fichier d’état est remplacé atomiquement.
Un verrou évite deux écritures concurrentes. Après un arrêt brutal, vérifier
qu’aucun processus n’écrit avant de retirer un éventuel `write.lock` résiduel.

Le serveur écoute uniquement sur `127.0.0.1`. Les formulaires ont un jeton,
les contenus externes sont échappés et les preuves sont servies en JSON.
Pour un autre port : définir `VEILLE_PORT` avant le lancement.

## Démonstration hors ligne

```sh
pnpm veille:demo
pnpm veille:serve demo
```

Le mode démo utilise la vraie cartographie et des contenus **fictifs** : référence,
changement des menus ignoré, changement documentaire, CSS modifié et release
fictive. L’évaluation de démonstration porte sur `3.12.2` → `3.12.3` ; elle
n’affirme pas que ces notes correspondent à une vraie release. Les données
de démonstration sont séparées dans `.data/demo/`. Relancer la commande ne
réinitialise pas les décisions existantes.

## Validation technique et limites

```sh
pnpm exec eslint --config dev/veille/eslint.config.mjs dev/veille
pnpm veille:test
```

Tests ciblés : extraction, diffs, erreurs, conservation des références,
propagation cyclique, décisions persistantes, contrat TinyFetch, CSS/imports,
intervalle de versions, pagination, filtrage et règles axe sur les états de page.
Les tests axe sous jsdom ne mesurent pas les contrastes réels.

Ce POC ne teste pas le code de Vuetify entre les tags et ne remplace pas une
installation de la cible dans un checkout de test. L’évaluation historique
repose sur les notes publiées ; des changements peuvent ne pas y être décrits.
Les styles collectés sur la documentation actuelle ne constituent pas une
comparaison du rendu de Synapse entre deux versions Vuetify.
Les feuilles CSS injectées uniquement par JavaScript, imports CSS non reconnus,
images, polices, pseudo-éléments et styles calculés nécessitent un navigateur.
Le HTML rendu de TinyFetch est réutilisé pour les attributs des pages JavaScript.
Sans contenu principal, les CSS disponibles restent surveillés avec un
avertissement « CSS uniquement ». Si aucun style n’est observable, si une feuille
CSS échoue ou si le diff est trop grand, la source est signalée en erreur.

Une alerte n’est pas une non-conformité RGAA. Contrôler les interactions
réelles, contrastes et restitution au lecteur d’écran avant de conclure.
Les priorités proposées sont des heuristiques lexicales, à confirmer.
Le stockage local croît avec les collectes : pas de purge automatique dans ce POC.

Règles appliquées : AGENTS.md §7 (tests par comportement), §9 (documentation
outillage), §10 (réutilisation et dépendances) ; skills `pnpm`, `vitest`,
`a11y-testing`, `a11y-aria-patterns` et `a11y-contrast` pour les contrôles,
formulaires natifs et focus visible. L’outil de développement est indépendant
des composants publics et n’ajoute aucun export à la bibliothèque.

Références : [TinyFetch REST](https://docs.tinyfish.ai/tinyfetch/api/fetch),
[releases GitHub](https://docs.github.com/en/rest/releases/releases#list-releases),
[guide de migration Vuetify](https://vuetifyjs.com/en/getting-started/upgrade-guide/),
[RGAA : critères et tests](https://accessibilite.numerique.gouv.fr/methode/criteres-et-tests/).
