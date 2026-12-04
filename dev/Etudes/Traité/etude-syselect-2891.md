# Étude — SySelect (Issue #2891)

## Problème

À l’ouverture de la liste de `SySelect`, l’option activée au clavier est la première, et non l’option déjà sélectionnée.

**Exemple :** avec « Option 3 » sélectionnée, ouvrir la liste puis appuyer sur flèche bas active « Option 2 » au lieu de partir d’« Option 3 ».

## Bug ou bonne pratique d’accessibilité ?

C’est un bug. La bonne pratique d’accessibilité demande justement le comportement attendu par l’issue, et `SySelect` le prévoyait déjà en partie.

- **Motif de référence :** l’exemple « Select-Only Combobox » de l’APG (W3C) sert de modèle pour ce type de composant ; le RGAA s’appuie sur ces motifs de conception. À l’ouverture par flèche bas, Entrée ou Espace, l’APG indique « Opens the listbox […] without moving focus or changing selection ». Dans le code de l’exemple, la liste s’ouvre sur l’option active, c’est-à-dire en pratique l’option sélectionnée.
- **Exceptions prévues par l’APG :** flèche haut et Home ouvrent la liste sur la première option, End sur la dernière.
- **Select natif :** il ouvre aussi la liste sur l’option sélectionnée.
- **Intention du code :** `toggleMenu` contenait déjà une recherche de l’option sélectionnée (« Si un élément est déjà sélectionné, l’activer »), et l’ouverture par Entrée ou Espace fonctionnait.

Source : https://www.w3.org/WAI/ARIA/apg/patterns/combobox/examples/combobox-select-only/

## Comportement attendu

- Au clic, à Entrée, à Espace et à la flèche bas, la liste s’ouvre sur l’option sélectionnée, sinon sur la première.
- À la flèche haut et à Home, elle s’ouvre sur la première option ; à End, sur la dernière.

## Analyse du code

Reproduction sur `dev`, avec « Option 3 » sélectionnée au montage :

| Ouverture | Option activée à l’ouverture | Après une flèche bas |
|---|---|---|
| clic | **Option 1** | Option 2 |
| Entrée | Option 3 | Option 3 |
| Espace | Option 3 | Option 3 |
| flèche bas | **Option 1** | Option 2 |
| flèche haut | Option 1 | Option 2 |

Deux causes :

1. **Ouverture au clic :** `@click="toggleMenu"` passe l’événement de clic comme premier argument de `toggleMenu`, qui l’interprète comme `skipInitialFocus`. La recherche de l’option sélectionnée est donc sautée, et le watcher d’ouverture de `useSySelectKeyboard` active la première option.
2. **Ouverture à la flèche bas :** `handleDownKey` reprend le dernier index parcouru, sinon 0, sans tenir compte de la sélection.

Le watcher d’ouverture repart lui aussi du dernier index parcouru. Après une interaction, le bug peut donc disparaître ; il réapparaît à la première ouverture avec une valeur initiale (formulaire pré-rempli) et quand la valeur change depuis l’extérieur (réinitialisation, `v-model` modifié par le code).

**Cause identifiée :** l’option activée à l’ouverture était choisie à plusieurs endroits (`toggleMenu`, watcher d’ouverture, gestionnaires de touches), avec des règles différentes, dont aucune ne s’appliquait au clic ni à la flèche bas.

## Correctif

Le choix de l’option activée à l’ouverture est centralisé dans `useSySelectKeyboard` :

- nouvelle option `getSelectedIndex` : `SySelect` lui fournit l’index de l’option sélectionnée ;
- à l’ouverture par clic, Entrée, Espace ou flèche bas, l’option sélectionnée est activée, sinon la première ;
- les touches qui ouvrent la liste sur une option précise (flèche haut, Home, End, Page précédente, Page suivante, saisie d’un caractère) passent par `openWithFocus`, qui empêche le watcher d’ouverture de remplacer leur choix ;
- `toggleMenu` de `SySelect` ne fait plus qu’ouvrir ou fermer la liste : l’argument de clic n’a plus d’effet.

## Fichiers concernés

| Fichier | Modification |
|---|---|
| `src/components/Customs/Selects/SySelect/composables/useSySelectKeyboard.ts` | Option `getSelectedIndex`, choix de l’option activée à l’ouverture centralisé, `openWithFocus` pour les touches qui choisissent leur option. |
| `src/components/Customs/Selects/SySelect/SySelect.vue` | `toggleMenu` simplifié, `getSelectedIndex` transmis au composable. |
| `src/components/Customs/Selects/SySelect/tests/SySelect.spec.ts` | Tests de régression : ouverture au clic, à Entrée, à Espace et à la flèche bas sur l’option sélectionnée ; flèche bas après un clic ; première option sans sélection ; flèche haut, Home et End ; sélection modifiée depuis l’extérieur. |

## Vérifications

- Les tests de régression couvrant le bug échouent sur `dev` (4 tests : clic, flèche bas, flèche bas après un clic, sélection modifiée depuis l’extérieur) et passent avec le correctif. Les 6 autres protègent les comportements déjà corrects.
- Les tests des selects passent (440 tests), ainsi que ceux des composants construits sur `SySelect` (Tables, PhoneField, UploadWorkflow, RatingPicker, PaginatedTable) : 1 187 tests au total.
- La suite a11y (axe) passe, ainsi qu’ESLint et `vue-tsc`.
- Aucune vérification manuelle avec un lecteur d’écran n’a été faite.

## Décisions

- **`SyAutocomplete`** utilise aussi `useSySelectKeyboard`, mais ne fournit pas `getSelectedIndex` : sa règle d’ouverture (dernière option parcourue, sinon la première) est inchangée. Ses tests passent.
- **Mode multiple :** la liste s’ouvre sur la première option sélectionnée dans l’ordre de la liste.
- **Flèche haut :** elle reste sur la première option, conformément au tableau clavier de l’APG.

## Hors périmètre

`SySelect` déplace le focus DOM dans la liste. L’APG garde le focus sur le champ et indique l’option active avec `aria-activedescendant`. C’est un écart distinct, à étudier séparément.

## Statut

Le correctif est implémenté et couvert par des tests unitaires ciblés, sur la branche `fix/sy-select-focus-selected-option`.
