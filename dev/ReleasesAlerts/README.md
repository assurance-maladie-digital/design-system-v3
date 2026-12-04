# Release alerts

Chaque changement de contrat **cassant** — qui oblige le projet consommateur à modifier son code ou son usage (props, événements, slots, exports, comportement observable) — est décrit pour les consommateurs **avant la fin de la PR** qui l'introduit.

À documenter : prop, événement ou slot renommé ou supprimé ; type ou export modifié ; comportement qui invalide un usage existant.
Sans fichier : changement visible mais non cassant (ex. ordre d'affichage des colonnes), ajout rétro-compatible (nouvelle prop optionnelle), correctif qui rétablit le comportement documenté.

## Organisation

Un dossier par version, un sous-dossier par composant, **un fichier par changement** :

```
dev/ReleasesAlerts/
└── v1.2.2/
    ├── SyTable/
    │   ├── pied-de-tableau-vide.md
    │   └── pagination-boutons-et-annonces.md
    ├── SyTextField/
    │   └── contraste-textes.md
    └── _transverse/
        └── point-entree-vuetify-options.md
```

Chaque PR ajoute son propre fichier au lieu de compléter un fichier commun : deux PR mergées dans la même version ne modifient jamais le même fichier, et n'ont donc pas de conflit à résoudre au rebase.

- **Version** : la prochaine version publiée (`vX.Y.Z`). Si le dossier n'existe pas encore, le créer.
- **Composant** : nom du dossier du composant dans `src/components` (`SyTable`, `DatePicker`, `SyTextField`…). Un changement qui concerne plusieurs composants va dans le dossier du composant principal ; un changement transverse (plusieurs familles de composants, `package.json`, points d'entrée, configuration) va dans `_transverse/`.
- **Fichier** : nom court du changement, en kebab-case (`prop-direction-supprimee.md`).

## Contenu d'un fichier

```md
# Composant — titre du changement (#issue)

Ce qui change, et ce qui se passait avant.

## Conduite à tenir

- Ce que le consommateur doit faire pour s'adapter.
```

Le titre de niveau 1 nomme les composants concernés et la nature du changement cassant (« prop supprimée », « événement renommé », « comportement modifié »…). Les fichiers rédigés avant cette règle — y compris ceux marqués « non cassant » ou « changement visuel » — restent valables et n'ont pas à être repris.

## Rassembler les notes d'une version

```bash
cat dev/ReleasesAlerts/v1.2.2/*/*.md
```
