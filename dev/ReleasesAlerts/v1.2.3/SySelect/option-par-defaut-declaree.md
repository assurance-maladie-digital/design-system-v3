# SySelect, filtres select de SyTable / SyServerTable — option par défaut déclarée avec `defaultOptionValue`, comportement modifié (#2889)

Jusqu'ici, `SySelect` traitait comme option par défaut toute option dont le libellé contenait un `-` et le mot `choisir` ou `sélectionner` (par exemple `-choisir-`). Cette option ne pouvait pas être sélectionnée. En sélection multiple, elle vidait la sélection, n'avait pas de case à cocher, et son libellé s'affichait dans le champ quand rien n'était sélectionné.

Cette détection d'après le libellé est supprimée : elle bloquait aussi des options normales, comme « JDD 02 - Tout sélectionner » ou « Pré-choisir les cibles ». L'option par défaut se déclare maintenant par sa valeur, avec la nouvelle prop `defaultOptionValue`. Sans cette prop, toutes les options sont sélectionnables, quel que soit leur libellé.

## Conduite à tenir

- Si vos items contiennent une option du type `-choisir-` ou `- Sélectionner -`, passez sa valeur à `defaultOptionValue` :

  ```vue
  <SySelect
    v-model="value"
    :items="[{ text: '-choisir-', value: null }, ...items]"
    :default-option-value="null"
  />
  ```

- Dans les filtres select de `SyTable` et `SyServerTable`, déclarez-la dans la colonne avec `filterDefaultOptionValue` :

  ```ts
  {
    key: 'status',
    filterType: 'select',
    filterOptions: [{ text: '-choisir-', value: null }, ...options],
    filterDefaultOptionValue: null,
  }
  ```

- Sans `defaultOptionValue` (ou `filterDefaultOptionValue`), cette option devient une option normale : elle peut être sélectionnée et sa valeur est émise.
- `null` et `undefined` restent réservés à l'absence de sélection. Une option qui a l'une de ces valeurs émet `null`, mais le champ reste vide et elle n'est pas annoncée comme sélectionnée. Pour une option sélectionnable du type « Aucun », donnez-lui une autre valeur, par exemple `'none'`.
- Aucune action n'est nécessaire si vos items n'ont pas d'option de ce type.
