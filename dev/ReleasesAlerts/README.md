# Release alerts

Chaque changement **cassant** pour le consommateur est décrit **avant la fin de la PR** qui l'introduit.

## Le critère : une seule question

> **Le consommateur qui ne fait rien subit-il une rupture ?** — erreur de compilation ou de type, erreur à l'exécution, test qui échoue (hors snapshots DOM, voir plus bas), snapshot visuel qui diffère, usage documenté qui ne fonctionne plus.

- **Oui → un fichier est obligatoire**, même si le changement est par ailleurs souhaitable (correctif a11y, conformité RGAA, correctif de bug).
- **Non → pas de fichier.** Le changement reste communiqué par le message de commit / la PR, qui alimente le `CHANGELOG.md` généré.

« Subit une rupture » couvre en pratique :

- prop, événement, slot, export ou type renommé, supprimé ou dont la signature change ;
- nom accessible ou rôle modifiés (les lecteurs d'écran des consommateurs casquent dessus) ;
- usage documenté ou contournement documenté qui cesse de fonctionner.

Un changement de **structure HTML** (balisage interne, classes, sélecteurs ciblables) n'est **pas** une rupture, y compris s'il fait différer les snapshots DOM du consommateur : ces snapshots ne sont pas un contrat du design system.

**Sans fichier** (pas une rupture, même si le rendu ou le comportement change) :

- correctif qui rétablit le comportement documenté ou visé ;
- correctif a11y ou visuel sans impact sur les noms accessibles, rôles ou contraste des textes d'usage courant ;
- réorganisation du balisage HTML interne (balises, classes, sélecteurs), même consommateur-visible ;
- ajout rétro-compatible (nouvelle prop optionnelle, nouveau slot, nouvel export) ;
- nouveau composant.

En cas de doute, ne pas créer de fichier : une rupture non signalée sera remontée par les consommateurs, un faux signal dans les release alerts décrédibilise l'ensemble du registre.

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

Viser **15 lignes maximum**. Le fichier ne répond qu'à deux questions : *qu'est-ce qui casse chez le consommateur* et *que faire*. Le pourquoi (cause du bug, ratios de contraste, historique, liste exhaustive des composants impactés) reste dans la PR et la doc.

```md
# Composant — nature du changement cassant (#issue)

<Un à deux énoncés : ce qui change, et ce que le consommateur constate concrètement (erreur, test qui échoue, snapshot qui diffère).>

## Conduite à tenir

- <Une puce par cas concerné, à l'impératif. « Aucune action requise » si le changement est transparent avec l'usage standard.>
```

Règles de rédaction :

- Le titre de niveau 1 nomme les composants concernés et la **nature du changement cassant** (« prop supprimée », « événement renommé », « nom accessible modifié »…), jamais « correctif » ni « changement visuel ».
- Pas de section « avant / après » détaillée : décrire le nouveau comportement suffit.
- Un exemple de code avant/après uniquement si l'action du consommateur n'est pas évidente.
- Les fichiers rédigés avant cette règle restent valables et n'ont pas à être repris.

## Rassembler les notes d'une version

```bash
cat dev/ReleasesAlerts/v1.2.2/*/*.md
```
