# Harmonisations des props : recommandations

Déduit des données de `cartographie-composants.md` et `props-et-defauts.md` (84 composants publics hors Amelipro).
⚠️ « pas de défaut » signifie « aucune valeur par défaut détectée » : cela inclut les défauts fournis par un spread (`...validationPropsDefaults`). Certains « écarts »
ci-dessous sont donc des artefacts du relevé, pas de vraies divergences.

> **Composants dépréciés** : Captcha (remplaçant à l'étude), SyInputSelect → SySelect, PaginatedTable → SyTable.
> Leurs écarts relevés n'appellent plus de correction : ils disparaîtront avec le composant.

## 1. Vocabulaire des booléens : 6 préfixes concurrents

Pour le même concept « masquer/afficher », cohabitent :

- `hide*` : hideBackBtn, hideIcon, hideLogo, hideTooltip, hideDetails, hideCaption, hideDefaultFooter, hideNoData, hideSpinButtons, hideLogoutBtn, hideUserIcon, hideDownArrow, hideBackIcon, hideSitemapLink, hideHelpLink, hideCguLink, hideCookiesLink, hideLegalNoticeLink, hideA11yLink, hideSocialMediaLinks, hideWhenDown, hideAlert, hideBtn, hideActions, hideSignature, hideOrganism…
- `no*` : noIcon, noCalendar
- `without*` : withoutFieldset
- `disable*` : disableClickButton, disableErrorHandling (≠ disabled !)
- `show*` / `display*` : showTitle, showFilters, showSelect, showExpand, displayIcon, displayAsterisk, displayFormat, displayRange, showWeekNumber, showSuccessMessages…
- `visible`, `has*` : visible, hasError, hasSuccess, hasWarning

**Recommandation** : adopter une seule convention positive pour les nouvelles props (ex. `show*`), et documenter un tableau d'équivalence. Renommer les existants = breaking change → cible v2. En attendant, bannir `no*`/`without*` pour les nouveautés (double négation) et réserver `disable*` à l'action (≠ état `disabled`).

## 2. Famille validation : défauts et types divergents

~17 composants partagent le contrat `FieldValidationProps`, mais :

- **Défauts divergents réels** : `isValidateOnBlur` vaut `true` dans NirField (vs false ailleurs) ; `maxErrors` = 1 dans NirField ; `displayAsterisk` = `true` dans PhoneField (vs false partout ailleurs) ; `showSuccessMessages` = false dans NirField/PeriodField ; `required` = `true` dans Captcha (unique).
- **Types de règles triplés** : `customRules` est `SyValidationRule[]` dans 13 composants, `ValidationRule[]` dans SyInputSelect (déprécié)/PeriodField, `DatePickerRule[]` dans DatePicker ; `customSuccessRules`/`customWarningRules` idem.

**Recommandation** : unifier sous un seul type `SyValidationRule` (les autres en alias deprecatés), et justifier ou aligner les défauts divergents de NirField/PhoneField/PeriodField/Captcha : aujourd'hui non documentés comme des écarts assumés.

## 3. `modelValue` : conventions « vide » incohérentes

Défauts observés pour le v-model : `undefined`, `null`, `''`, `false`, `-1` (RatingPicker), `() => []`, `() => ({ from: null, to: null })`, `'fr'` (LangBtn).

**Recommandation** : fixer la convention par famille (champs texte → `''` ou `undefined` ; listes → `[]` ; sélecteurs → `null`/`undefined`) et documenter laquelle. `-1` de RatingPicker mérite un passage à `undefined` (sentinelle magique).

## 4. Prop `locales` : pattern non uniforme

AGENTS.md prescrit `locales?: typeof defaultLocales` + `withDefaults(() => defaultLocales)`. En réalité : `DeepPartial<typeof defaultLocales>` (majorité), `Partial<SyNavListLocales>`, `DeepPartial<typeof locales>`, `PropType<DeepPartial<…>>`, `() => DeepPartial<…>` (PaginatedTable : type fonction comme type de prop, probablement une erreur).

**Recommandation** : unifier le type (ex. `DeepPartial<typeof defaultLocales>`). La signature fautive de PaginatedTable n'a plus à être corrigée (composant déprécié).

## 5. Concepts homonymes

- **Label accessibles** : `ariaLabel`, `ariaLabelledby`, `homeAriaLabel`, `label`, `title`, `helpText`, `hint` se chevauchent. `helpText` et `hint` désignent le même concept d'aide de champ.
- **Niveaux de titre** : `headingLevel` (3 vs 6 par défaut), `headingLevelTitle` (1), `titleTag` ('h2' vs 'h4') : trois noms, deux styles (nombre vs balise) pour un même besoin.
- **Listes** : `items` (18), `menuItems` (SyBtnMenu/UserMenuBtn), `options` (3 sens différents : options Vuetify dans SyBtnMenu, `Option[]` dans SyCheckBoxGroup, config fichier dans FilePreview), `uploadList`. FileList et UploadWorkflow (imbriqués) portent la même liste sous `uploadList` avec types `Item[]` vs `UploadItem[]`.
- **Dimensions** : `width`/`minWidth`/`maxWidth` répétés dans SubHeader, FileUpload, UploadWorkflow, FileList, DataList : candidat à une interface partagée.

## 6. Types à unifier pour un même nom

| Prop | Types concurrents |
|---|---|
| `color` | `string`, `ColorType`, `Color` |
| `icon` | `IconValue`, `string` (DataListItem) |
| `density` | `DensityType`, `TableDensityType` |
| `variant` | `VTextarea['variant']`, `Variant` |
| `size` | `string`, `Size`, `LogoSize` |
| `theme` | `string`, `Theme` |
| `type` | `string`, `CaptchaType`, `CookieTypes` |

**Recommandation** : un type de token unique par concept dans `src/types/` (ex. `SyColor`, `SyDensity`, `SyVariant`), les autres noms en alias.

## 7. « Absence de valeur » : styles concurrents

`undefined`, `''`, `null`, « pas de défaut » cohabitent pour le même sens : `helpText` ('' vs undefined), `placeholder` ('' vs undefined), `label` ('' vs littéraux), `items` (undefined vs `() => []`, et `items?.length` vs `items.length` diffère côté conso), `multiple` (undefined vs false), `hideDetails`/`dark`/`readonly`/`disabled`/`clearable` (pas de défaut vs false), `vuetifyOptions` (pas de défaut vs `() => ({})` dans 22 composants sans défaut).

**Recommandation** : convention unique : `undefined` explicite (pas de littéral vide), tableaux/objets → factory `() => []`/`() => ({})`.

## 8. IDs par défaut constants : risque de collision réel

`menuId` vaut `'sy-select-menu'`, `'custom-btn-select-menu'`, `'sy-autocomplete-menu'` : **deux instances du même composant sur une page → ID dupliqué → violation RGAA**. Générer par instance (`useId`/`uniqueId`) plutôt qu'une constante.

## 9. Divergences ponctuelles à arbitrer

- `bgColor` = `'white'` dans 12 champs, absent dans DatePicker.
- `homeLink` = `() => ({ href: '/' })` dans LogoBrandSection/HeaderLogo, `undefined` dans HeaderBar/HeaderNavigationBar (qui les embarquent) : le parent ne transmet pas le même défaut que l'enfant.
- `homeAriaLabel` : défaut locales dans HeaderBar, `undefined` dans HeaderNavigationBar.
- `clearable`, `format`, `isOutlined`, `displayIcon`, `noCalendar`, `showWeekNumber`… : `pas de défaut` chez DatePicker vs défaut explicite dans PeriodField (qui l'embarque probablement), vérifier la propagation.
- `titleTag` 'h2' (HeaderMenuSection) vs 'h4' (DataList).

## 10. Interfaces partagées à extraire (imbrications)

Au-delà de `FieldValidationProps` (déjà mutualisé), les clusters de props répétés suggèrent :

- **HeaderProps** : homeLink, homeAriaLabel, serviceTitle, serviceSubTitle, headingLevelTitle, sticky… (HeaderBar, HeaderNavigationBar, HeaderLogo, LogoBrandSection).
- **TableProps** : items, hideCaption, hideDefaultFooter, suffix, density, vuetifyOptions… (SyTable, SyServerTable ; PaginatedTable déprécié).
- **FieldLayoutProps** : label, helpText/hint, placeholder, disabled, readonly, required, displayAsterisk, hideDetails…
- **DimensionProps** : width, minWidth, maxWidth (FileUpload, UploadWorkflow, FileList, SubHeader, DataList).

## 11. Littéraux français en valeur par défaut de prop

Défauts codés en dur alors que la convention exige `locales.ts` : `'bouton de copie'` (CopyBtn), `'Chargement en cours...'` (HeaderLoading), `'Menu utilisateur'` (SyBtnMenu), `'Sélectionnez une option'` (SyInputSelect, déprécié, et SySelect), `'Rechercher'` (SyAutocomplete), `'Identifiant d'assuré'` (NirField), `'Format MM/AAAA'` (MonthPicker).

**Recommandation** : déplacer dans `locales` de chaque composant, sinon le texte n'est pas surchargeable par le consommateur.

## Priorisation suggérée

1. **Quick wins (non-breaking)** : §8 menuId (bug a11y), §11 littéraux → locales, §4 type locales, doc des conventions (§1, §3, §7).
2. **Refacto interne (non-breaking)** : §10 interfaces partagées, §6 alias de types.
3. **Breaking (v2 / codemod)** : §1 renommages booléens, §2 types de règles, §5 helpText/hint + items/menuItems/uploadList, §9 alignement de défauts.

> Impact d'un renommage pondéré par les dépendants directs (cf. cartographie) : SyTextField 13, SyHeading 12, SySelect/SyIconButton 9 : renommer une prop sur ces hubs touche le plus de composants internes.
