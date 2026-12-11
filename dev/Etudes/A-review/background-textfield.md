# SyTextField — apparence de consultation

## Objectif

Un champ réellement en consultation conserve un texte lisible et sélectionnable et reçoit le focus clavier. Son fond blanc par défaut devient opaque en `surface-bright`, conformément à l’évolution design de novembre. Un fond personnalisé reste conservé. Les champs désactivés et les champs utilisables gardent leur apparence habituelle.

## Contrat explicite

`readonly` interdit la saisie. `readonlyAppearance` (boolean, `true` par défaut) active l’apparence de consultation lorsque `readonly` est actif et `disabled` inactif. DatePicker transmet `readonly: true` pour empêcher la frappe et `readonlyAppearance: props.readonly` pour distinguer l’activateur utilisable du champ en consultation. Il transmet `bgColor` sans le transformer.

SyTextField ne connaît aucune classe du DatePicker et ne reconnaît aucune chaîne RGB spéciale. Les trois computed locaux dérivent uniquement les props ; aucun état supplémentaire ni watcher n’est nécessaire.

## Couleurs et accessibilité

- Fond blanc par défaut en consultation : `surface-bright` opaque.
- Bordure au repos et libellé flottant : `border-variant`, avec repli `--v-border-color`. Le token `on-disabled` précédemment utilisé donnait un contraste de seulement 2,66:1 en CNAM/PA et 2,71:1 en AP sur le fond du champ (non-conformité RGAA 3.3).
- Valeur et libellé intérieur : `on-surface` ; aucune diminution globale d’opacité.
- Au focus sur le fond par défaut : bordure habituelle (`primary` hors validation).
- Erreur, avertissement et succès : bordure et libellé conservent leurs couleurs de validation ; la valeur reste neutre sur le fond de consultation.
- Fond personnalisé hors validation : la bordure interne et le libellé héritent du premier plan contrasté calculé par Vuetify ; le focus épaissit la bordure. Le libellé flottant ne doit pas hériter du gris de l’outline.

Référence : [WCAG 1.4.11 — contraste non textuel](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html). Le choix du token neutre de bordure doit être vérifié avec la dernière maquette ; les tests de contraste ne constituent pas une validation design.

## Vérification

Tests de transitions des props et des backgrounds (white, personnalisé, disabled), readonly natif avec et sans apparence de consultation, DatePicker utilisable puis readonly. Mesures de contraste et de focus sous Cypress sur CNAM, PA et AmeliPro, outlined et underlined ; états de validation vides et renseignés. Les dates utilisables de PeriodField doivent rester noires sur fond blanc, y compris en succès.

Les références visuelles doivent être inspectées puis générées sous Linux. Les références des états utilisables de DatePicker et PeriodField ne doivent pas changer pour cette évolution readonly. Les tests axe complètent les mesures navigateur et ne prouvent pas à eux seuls les contrastes ou la conformité RGAA complète.

## Périmètre

SyTextField et les champs qui le composent, dont DatePicker et MonthPicker. SySelect, SyAutocomplete et SyTextArea sont hors périmètre et nécessitent un suivi séparé pour leur harmonisation readonly. Le thème expérimental AP2026 n’est pas couvert par les mesures des trois marques.

Note consommateur : `dev/ReleasesAlerts/v1.2.3/SyTextField/champ-lecture-seule.md`.
