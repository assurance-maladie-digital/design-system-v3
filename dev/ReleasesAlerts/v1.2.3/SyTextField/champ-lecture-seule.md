# SyTextField — apparence de consultation (changement visuel non cassant)

En lecture seule et hors état désactivé, le fond blanc par défaut de SyTextField devient `surface-bright`. La bordure et le libellé flottant utilisent `border-variant` pour conserver un contraste suffisant ; la valeur utilise `on-surface`. Les couleurs de validation sont conservées, ainsi que le focus clavier et la sélection du texte. Les fonds personnalisés restent transmis à Vuetify.

La nouvelle prop `readonlyAppearance` (boolean, `true` par défaut) permet de désactiver uniquement cette apparence. Elle n’autorise pas la saisie : `readonly` reste inchangé. Le DatePicker utilisable désactive cette apparence sur son activateur et conserve son fond `white`, ses couleurs habituelles et ses valeurs noires. Un DatePicker réellement readonly active l’apparence de consultation.

## Conduite à tenir

- Aucune adaptation pour un champ réellement en consultation.
- Pour un activateur qui interdit la frappe mais permet une sélection, passer `readonly` et `:readonly-appearance="false"`.
- Vérifier les surcharges CSS et actualiser les références visuelles readonly sous Linux.
