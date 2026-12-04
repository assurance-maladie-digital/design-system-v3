# Étude — SySelect (Issue #2889)

## Problème

`SySelect` traite comme option par défaut (placeholder du type `-choisir-`) toute option dont le libellé contient un `-` et le mot `choisir` ou `sélectionner`, n’importe où dans le texte.

**Exemple :** les options « JDD 02 - Tout sélectionner » et « Pré-choisir les cibles » s’affichent dans la liste mais ne peuvent pas être sélectionnées.

Dans l’application concernée (IPDO_X, Portail des Opérations), les libellés viennent de données saisies par les utilisateurs : le consommateur ne maîtrise pas leur contenu.

## Bug ou mauvaise utilisation ?

C’est un bug du composant. L’usage décrit dans l’issue est normal : une liste d’items `{ text, value }` passée à `items`.

- **La règle n’est pas documentée :** ni `SySelect.mdx`, ni `Usages.mdx`, ni les stories ne parlent d’une option par défaut reconnue d’après son libellé. Le consommateur ne peut pas savoir que ces mots sont réservés.
- **La détection est trop large :** elle a été ajoutée avec le mode `multiple` (#710) pour reconnaître un item `-choisir-`. Elle accepte pourtant n’importe quel libellé qui contient un `-` et l’un des deux mots. Le trait d’union de « Pré-choisir » suffit.
- **Le comportement dépend de détails d’écriture :** la détection est sensible à la casse et aux accents. « Tout Sélectionner » ou « Tout selectionner » restent sélectionnables, mais pas « Tout sélectionner ».
- **Aucun autre composant n’en dépend :** dans le DS, seuls les tests de `SySelect` utilisent `-choisir-`. Le filtre de tableau (`SelectFilter`) n’utilise plus d’option par défaut.

## Comportement attendu

Toutes les options passées dans `items` sont sélectionnables, quel que soit leur libellé. Seul un placeholder explicite, comme `-choisir-`, garde le comportement d’option par défaut.

## Analyse du code

Dans `SySelect.vue`, `isDefaultOption` faisait la détection :

```ts
return typeof itemText === 'string' && itemText.includes('-') && (itemText.includes('choisir') || itemText.includes('sélectionner'))
```

Une option reconnue comme option par défaut :

- en sélection simple, n’est pas sélectionnée : `selectItem` s’arrête sans émettre `update:modelValue`, au clic comme au clavier (Entrée, Espace) ;
- en sélection multiple, vide toute la sélection au clic, n’affiche pas de case à cocher, et son libellé s’affiche dans le champ quand rien n’est sélectionné.

Reproduction sur `dev` (contenant la 1.2.2), avec les libellés de l’issue :

| Libellé | Simple (clic, Entrée) | Multiple, avec une option déjà sélectionnée |
|---|---|---|
| `JDD 01 - Paramètres` | sélectionné | comportement normal |
| `JDD 02 - Tout sélectionner` | rien n’est émis | toute la sélection est vidée |
| `Pré-choisir les cibles` | rien n’est émis | toute la sélection est vidée |
| `JDD 04 - Tout Sélectionner` (majuscule) | sélectionné | ajouté à la sélection |

En sélection multiple, seules 2 cases à cocher s’affichent sur 4 options, et le champ vide affiche « JDD 02 - Tout sélectionner ».

**Cause identifiée :** la détection teste la présence des mots dans le libellé, et non la forme d’un placeholder.

## Correctif

Une option n’est traitée comme option par défaut que si son libellé entier est délimité par des tirets et contient `choisir` ou `sélectionner` :

```ts
const DEFAULT_OPTION_PATTERN = /^-.*(?:choisir|sélectionner).*-$/
```

Le motif est appliqué au libellé sans les espaces de début et de fin.

| Libellé | Avant | Après |
|---|---|---|
| `-choisir-`, `- Veuillez sélectionner -`, `-- choisir --` | option par défaut | option par défaut |
| `JDD 02 - Tout sélectionner`, `Pré-choisir les cibles` | option par défaut | option normale |
| `-Choisir-` (majuscule) | option normale | option normale |

## Fichiers concernés

| Fichier | Modification |
|---|---|
| `src/components/Customs/Selects/SySelect/SySelect.vue` | `isDefaultOption` ne reconnaît plus qu’un libellé délimité par des tirets. |
| `src/components/Customs/Selects/SySelect/tests/SySelect.spec.ts` | Tests de régression avec les libellés de l’issue : sélection simple au clic, à Entrée et à Espace ; sélection multiple complétée au lieu d’être vidée, avec les cases à cocher affichées ; placeholder `-choisir-` toujours non sélectionnable. |

## Vérifications

- Les tests de régression échouent avec l’ancienne détection (5 tests) et passent avec le correctif.
- Les tests de `SySelect` passent (195 tests), ainsi qu’ESLint et `vue-tsc`.
- Les tests des composants construits sur `SySelect` passent (Tables, PhoneField, UploadWorkflow, RatingPicker, PaginatedTable : 737 tests).
- Le markup n’est pas modifié : la suite axe n’a pas été relancée.

## Décisions

- La règle reste sensible à la casse, comme avant. Le `/i` proposé dans l’issue (`/^-\s*(choisir|sélectionner)\s*-$/i`) rendrait non sélectionnable `-Choisir-`, qui l’est aujourd’hui.
- Les placeholders entourés de tirets avec du texte autour du mot (`- Veuillez sélectionner -`) restent reconnus : le motif de l’issue, limité à `-choisir-` / `-sélectionner-`, aurait changé leur comportement.
- Aucune note ReleasesAlerts : aucun placeholder reconnu aujourd’hui ne change de comportement, seuls des libellés bloqués à tort redeviennent sélectionnables.

## Autres composants

- **Selects du DS :** la détection n’existe que dans `SySelect.vue`. `SyAutocomplete`, `SyInputSelect` et `SelectBtnField` n’en ont pas. `SyAutocomplete` réutilise la navigation clavier de `SySelect` (`useSySelectKeyboard`), qui ne contient pas cette détection.
- **SyAutocomplete, vérifié avec les libellés de l’issue :** en sélection simple, « JDD 02 - Tout sélectionner » est sélectionné. En sélection multiple, l’option s’ajoute à la sélection et chaque option a sa case à cocher. Même `-choisir-` y est une option normale : `SyAutocomplete` n’a pas d’option par défaut. Aucune modification n’est nécessaire.
- **Composants construits sur `SySelect` :** ils bénéficient du correctif sans autre modification. Ce sont le filtre select des tableaux (`SelectFilter`), les paginations (`SyTablePagination`, `PaginatedTable/Pagination`), `PhoneField`, `UploadWorkflow` et `NumberPicker`.

## Hors périmètre

Une option par défaut déclarée explicitement (propriété de l’item ou prop du composant), à la place de la détection d’après le libellé, comme le propose l’issue. Ce serait un changement cassant pour les consommateurs qui comptent sur `-choisir-` : à traiter séparément, avec une note ReleasesAlerts.

## Statut

Le correctif est implémenté dans `SySelect.vue` et couvert par des tests unitaires ciblés, sur la branche `fix/sy-select-default-option-label`.
