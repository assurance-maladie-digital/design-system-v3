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

Toutes les options passées dans `items` sont sélectionnables, quel que soit leur libellé. Seule une option déclarée explicitement par le consommateur, comme `-choisir-`, garde le comportement d’option par défaut.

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

**Cause identifiée :** le composant devine l'option par défaut d'après son libellé. Or les libellés viennent des données : aucune règle sur le texte ne peut distinguer à coup sûr un placeholder d'une option normale.

Un premier correctif restreignait la détection aux libellés délimités par des tirets (`/^-.*(?:choisir|sélectionner).*-$/`). Il a été écarté en review :

- il changeait le comportement des placeholders à tiret unique (`-choisir`, `- Sélectionner une valeur`), reconnus jusqu'ici ;
- il gardait la cause structurelle : un libellé saisi comme `- Pré-choisir -` restait bloqué.

## Correctif

La détection d'après le libellé est supprimée. L'option par défaut est déclarée par le consommateur, par sa valeur, avec la nouvelle prop `defaultOptionValue` :

```vue
<SySelect
  v-model="value"
  :items="[{ text: '-choisir-', value: null }, ...items]"
  :default-option-value="null"
/>
```

- Sans `defaultOptionValue`, toutes les options sont sélectionnables, quel que soit leur libellé.
- Avec `defaultOptionValue`, l'option dont la valeur est égale garde le comportement d'option par défaut (non sélectionnable en simple ; en multiple, sans case à cocher, vide la sélection et s'affiche quand rien n'est sélectionné).
- La prop fonctionne aussi avec des items de type chaîne : la valeur est alors la chaîne elle-même.

## Fichiers concernés

| Fichier | Modification |
|---|---|
| `src/components/Customs/Selects/SySelect/SySelect.vue` | Nouvelle prop `defaultOptionValue` ; `isDefaultOption` compare la valeur de l'item à cette prop au lieu d'analyser le libellé. |
| `src/components/Customs/Selects/SySelect/tests/SySelect.spec.ts` | Tests de régression : options sélectionnables quel que soit leur libellé (clic, Entrée, Espace, multiple) ; aucune option par défaut sans la prop ; option par défaut reconnue par sa valeur, y compris pour des items chaînes. |
| `SySelect.stories.ts`, `SySelect.mdx`, `accessibilite/Accessibility.mdx` | Documentation de la prop et story `DefaultOption`. |
| `src/components/Tables/common/types.ts`, `common/filters/SelectFilter.vue` | Option de colonne `filterDefaultOptionValue`, transmise à `defaultOptionValue` de SySelect par le filtre select des tableaux. |
| `src/components/Tables/common/filters/tests/SelectFilter.spec.ts`, `SyTable.mdx`, `SyServerTable.mdx` | Tests et documentation de `filterDefaultOptionValue`. |
| `dev/ReleasesAlerts/v1.2.3/SySelect/option-par-defaut-declaree.md` | Note de changement cassant. |

## Vérifications

- Les tests de régression échouent avec l'ancienne détection et passent avec le correctif.
- Les tests de `SySelect` passent, ainsi qu'ESLint et `vue-tsc`.

## Décisions

- **Déclaration par la valeur (prop du composant)** plutôt qu'une propriété sur l'item : elle fonctionne avec des items de type chaîne et n'ajoute pas de clé réservée dans les données métier.
- **Changement cassant assumé** : un consommateur qui comptait sur `-choisir-` doit ajouter `defaultOptionValue`. Note dans `dev/ReleasesAlerts/v1.2.3/SySelect/`.

## Autres composants

- **Selects du DS :** la détection n’existe que dans `SySelect.vue`. `SyAutocomplete`, `SyInputSelect` et `SelectBtnField` n’en ont pas. `SyAutocomplete` réutilise la navigation clavier de `SySelect` (`useSySelectKeyboard`), qui ne contient pas cette détection.
- **SyAutocomplete, vérifié avec les libellés de l’issue :** en sélection simple, « JDD 02 - Tout sélectionner » est sélectionné. En sélection multiple, l’option s’ajoute à la sélection et chaque option a sa case à cocher. `-choisir-` y est une option normale : `SyAutocomplete` n’a pas d’option par défaut. Aucune modification n’est nécessaire.
- **Filtre select des tableaux (`SelectFilter`) :** il transmet à `SySelect` les `filterOptions` fournies par le consommateur. Pour qu'un consommateur puisse garder une option `-choisir-` dans un filtre, la colonne accepte `filterDefaultOptionValue`, transmise à `defaultOptionValue`.
- **Autres composants construits sur `SySelect` :** les paginations (`SyTablePagination`, `PaginatedTable/Pagination`), `PhoneField`, `UploadWorkflow` et `NumberPicker` construisent eux-mêmes leurs items, sans option `-choisir-` : ils ne sont pas concernés.

## Statut

Le correctif (prop `defaultOptionValue`) est implémenté dans `SySelect.vue` et couvert par des tests unitaires ciblés, sur la branche `fix/sy-select-default-option-label`.
