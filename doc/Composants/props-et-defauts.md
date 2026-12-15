# Props et valeurs par défaut

> Généré automatiquement par scripts/component-graph.mjs : ne pas éditer à la main.
> 87 composants publics (hors Amelipro). « pas de défaut » = aucune valeur par défaut détectée.

## Structure

### FooterBar

| Prop | Valeur par défaut |
|---|---|
| vuetifyOptions | pas de défaut |
| a11yCompliance | 'non-compliant' |
| linkItems | null |
| items | null |
| sitemapRoute | () => ({ name: 'sitemap' }) |
| helpRoute | () => ({ name: 'help' }) |
| cguRoute | () => ({ name: 'cgu' }) |
| cookiesRoute | () => ({ name: 'cookies' }) |
| legalNoticeRoute | () => ({ name: 'legalNotice' }) |
| a11yStatementRoute | () => ({ name: 'a11yStatement' }) |
| hideSitemapLink | false |
| hideHelpLink | false |
| hideCguLink | false |
| hideCookiesLink | false |
| hideLegalNoticeLink | false |
| hideA11yLink | false |
| version | undefined |
| hideLogo | false |
| hideSocialMediaLinks | false |
| socialMediaLinks | () => defaultSocialMediaLinks as SocialMediaLink[] |
| light | false |
| backOffice | false |
| backOfficeText | undefined |

### HeaderBar

| Prop | Valeur par défaut |
|---|---|
| sticky | true |
| hideWhenDown | false |
| homeLink | undefined |
| width | '1712px' |
| homeAriaLabel | locales.homeAriaLabel |
| serviceTitle | undefined |
| serviceSubtitle | undefined |
| headingLevelTitle | 1 |

### HeaderBurgerMenu

| Prop | Valeur par défaut |
|---|---|
| v-model:modelValue | false |
| innerTag | 'ul' |

### HeaderMenuItem

| Prop | Valeur par défaut |
|---|---|
| tag | 'li' |
| disabled | false |

### HeaderMenuSection

| Prop | Valeur par défaut |
|---|---|
| title | undefined |
| innerTag | 'ul' |
| tag | 'li' |
| titleTag | 'h2' |
| showTitle | true |

### HeaderSubMenu

| Prop | Valeur par défaut |
|---|---|
| innerTag | 'ul' |
| tag | 'div' |

### HeaderLogo

| Prop | Valeur par défaut |
|---|---|
| logoAlt | pas de défaut |
| serviceTitle | undefined |
| serviceSubtitle | undefined |
| homeLink | () => ({ href: '/', }) |
| headingLevelTitle | 1 |

### HeaderMenuBtn

| Prop | Valeur par défaut |
|---|---|
| v-model:modelValue | pas de défaut |

### HeaderLoading

| Prop | Valeur par défaut |
|---|---|
| width | '100px' |
| height | '1rem' |
| statusMessageId | undefined |
| standalone | false |
| ariaLabel | 'Chargement en cours...' |

### HeaderToolbar

| Prop | Valeur par défaut |
|---|---|
| leftMenu | () => [ { title: 'Assuré', href: 'https://www.ameli.fr/assu… |
| currentPageIndex | null |
| rightMenu | () => [ { title: 'Qui sommes-nous ?', href: 'https://www.as… |
| itemsSelectMenu | () => [ { text: 'Chirurgien-dentiste', value: 'Chirurgien-d… |
| ariaLeftLabel | 'Choix du public' |
| ariaRightLabel | 'Menu institutionnel' |
| newWindowText | locales.newWindowText |

### SubHeader

| Prop | Valeur par défaut |
|---|---|
| vuetifyOptions | pas de défaut |
| maxWidth | pas de défaut |
| minWidth | pas de défaut |
| width | pas de défaut |
| hideBackBtn | false |
| backBtnText | locales.backBtnText |
| backBtnAccessibleName | undefined |
| titleText | undefined |
| titleAccessibleName | undefined |
| subTitleText | undefined |
| subTitleAccessibleName | undefined |
| dataListGroupItems | undefined |
| loading | false |
| renderFixedHeight | false |
| headingLevel | 1 |
| dataListTitleLevel | undefined |

### SyHeading

| Prop | Valeur par défaut |
|---|---|
| level | 2 |

## Layout

### PageContainer

| Prop | Valeur par défaut |
|---|---|
| size | undefined |
| spacing | undefined |
| color | 'transparent' |
| uniqueId | undefined |
| role | undefined |
| ariaLabelledby | undefined |
| alignCenter | false |

### PageLayout

| Prop | Valeur par défaut |
|---|---|
| headerInfos | undefined |
| footerInfos | undefined |
| mainId | 'main' |
| contentColor | 'transparent' |
| hideSkipLink | false |
| locales | () => ({}) |

### ToolbarContainer

_Aucune prop._

## Navigation

### ContextualMenu

| Prop | Valeur par défaut |
|---|---|
| v-model:modelValue | pas de défaut |
| ariaLabel | pas de défaut |
| items | pas de défaut |

### SyPagination

| Prop | Valeur par défaut |
|---|---|
| modelValue | pas de défaut |
| pages | undefined |
| visible | undefined |
| label | undefined |
| ariaControls | undefined |
| buttonMode | false |
| headingLevel | 2 |

### SyTabs

| Prop | Valeur par défaut |
|---|---|
| items | pas de défaut |
| modelValue | undefined |
| confirmTabChange | false |
| confirmationMessage | 'Voulez-vous vraiment changer d\'onglet ?' |
| lazy | false |
| locales | () => ({}) |
| vuetifyOptions | () => ({}) |

### ExternalLinks

| Prop | Valeur par défaut |
|---|---|
| vuetifyOptions | pas de défaut |
| items | pas de défaut |
| position | 'top left' |
| btnText | locales.btnText |
| nudgeTop | 0 |
| nudgeBottom | 0 |
| fixed | false |
| ariaLabel | locales.ariaLabel |
| newWindowText | locales.newWindowText |

### HeaderNavigationBar

| Prop | Valeur par défaut |
|---|---|
| v-model:burgerMenu | false |
| vuetifyOptions | pas de défaut |
| homeAriaLabel | undefined |
| serviceTitle | undefined |
| serviceSubtitle | undefined |
| homeLink | undefined |
| sticky | true |
| hideWhenDown | false |
| maxHorizontalMenuItems | 6 |
| items | undefined |
| confirmTabChange | false |
| confirmationMessage | undefined |
| width | '1712px' |
| headingLevelTitle | 1 |

### SkipLink

| Prop | Valeur par défaut |
|---|---|
| label | undefined |
| skipLinks | () => [] |
| target | '#main' |
| locales | () => ({}) |

### SocialMediaLinks

| Prop | Valeur par défaut |
|---|---|
| links | null |
| headingLevel | 6 |
| useNativeHeading | true |
| dark | false |

### SyBtnMenu

| Prop | Valeur par défaut |
|---|---|
| modelValue | null |
| menuItems | () => [] |
| label | 'Menu utilisateur' |
| required | false |
| menuId | 'custom-btn-select-menu' |
| textKey | 'text' |
| valueKey | 'value' |
| iconKey | 'icon' |
| primaryInfo | 'Information principale' |
| secondaryInfo | undefined |
| hideIcon | false |
| hideLogoutBtn | false |
| isMobileView | false |
| iconOnly | false |
| showIdentityInList | false |
| options | () => ({ menu: {}, btn: {}, list: {} }) |

### SyNavList

| Prop | Valeur par défaut |
|---|---|
| items | pas de défaut |
| label | undefined |
| iconColor | 'primary' |
| width | undefined |
| actionsVisibility | 'hover' |
| flat | false |
| locales | () => ({}) |

## Boutons

### BackBtn

| Prop | Valeur par défaut |
|---|---|
| hideBackIcon | pas de défaut |
| dark | pas de défaut |
| color | undefined |
| backgroundColor | 'white' |
| locales | () => ({}) |

### BackToTopBtn

| Prop | Valeur par défaut |
|---|---|
| threshold | 120 |
| nudgeRight | '16px' |
| nudgeBottom | '16px' |
| target | undefined |
| vuetifyOptions | pas de défaut |

### CopyBtn

| Prop | Valeur par défaut |
|---|---|
| vuetifyOptions | pas de défaut |
| ariaLabel | 'bouton de copie' |
| ariaOwns | 'copy-btn' |
| textToCopy | '' |
| hideTooltip | false |
| tooltipDuration | 5000 |
| separatorsToRemove | undefined |

### DownloadBtn

| Prop | Valeur par défaut |
|---|---|
| filePromise | pas de défaut |
| fallbackFilename | undefined |
| backgroundColor | 'white' |
| dark | false |
| locales | () => ({}) |
| vuetifyOptions | pas de défaut |

### FranceConnectBtn

| Prop | Valeur par défaut |
|---|---|
| href | pas de défaut |
| isConnectPlus | false |
| dark | false |

### LangBtn

| Prop | Valeur par défaut |
|---|---|
| vuetifyOptions | pas de défaut |
| modelValue | 'fr' |
| hideDownArrow | false |
| ariaLabel | locales.label |
| availableLanguages | () => ['fr', 'en'] |

### UserMenuBtn

| Prop | Valeur par défaut |
|---|---|
| v-model:modelValue | null |
| vuetifyOptions | pas de défaut |
| menuItems | () => [] |
| additionalInformation | 'Information supplémentaire' |
| fullName | 'Prénom Nom' |
| hideLogoutBtn | false |
| isMobileView | false |
| hideUserIcon | false |
| logoutText | 'Se déconnecter' |

## Formulaires

### DatePicker

| Prop | Valeur par défaut |
|---|---|
| useCombinedMode | false |
| autoClamp | pas de défaut |
| bgColor | pas de défaut |
| birthDate | pas de défaut |
| clearable | pas de défaut |
| customRules | pas de défaut |
| customSuccessRules | pas de défaut |
| customWarningRules | pas de défaut |
| dateFormatReturn | pas de défaut |
| density | pas de défaut |
| disableErrorHandling | pas de défaut |
| disabled | pas de défaut |
| errorMessages | pas de défaut |
| hasError | pas de défaut |
| hasSuccess | pas de défaut |
| hasWarning | pas de défaut |
| displayAppendIcon | pas de défaut |
| displayAsterisk | pas de défaut |
| displayHolidayDays | pas de défaut |
| displayIcon | pas de défaut |
| displayPrependIcon | pas de défaut |
| displayRange | pas de défaut |
| displayTodayButton | pas de défaut |
| displayWeekendDays | pas de défaut |
| format | pas de défaut |
| headingLevel | pas de défaut |
| helpText | pas de défaut |
| hideDetails | pas de défaut |
| hint | pas de défaut |
| isBirthDate | pas de défaut |
| isOutlined | pas de défaut |
| isValidateOnBlur | pas de défaut |
| label | pas de défaut |
| maxErrors | pas de défaut |
| modelValue | pas de défaut |
| noCalendar | pas de défaut |
| noIcon | pas de défaut |
| period | pas de défaut |
| persistentHint | pas de défaut |
| placeholder | pas de défaut |
| readonly | pas de défaut |
| required | pas de défaut |
| rules | pas de défaut |
| showSuccessMessages | pas de défaut |
| successMessages | pas de défaut |
| showWeekNumber | pas de défaut |
| textFieldActivator | pas de défaut |
| title | pas de défaut |
| useVuetifyValidation | pas de défaut |
| validateWithReturnFormat | pas de défaut |
| warningMessages | pas de défaut |
| width | pas de défaut |

### Captcha *(déprécié)*

| Prop | Valeur par défaut |
|---|---|
| customRules | pas de défaut |
| customSuccessRules | pas de défaut |
| customWarningRules | pas de défaut |
| disableErrorHandling | pas de défaut |
| disabled | pas de défaut |
| errorMessages | pas de défaut |
| hasError | pas de défaut |
| hasSuccess | pas de défaut |
| hasWarning | pas de défaut |
| isValidateOnBlur | pas de défaut |
| label | pas de défaut |
| maxErrors | pas de défaut |
| modelValue | undefined |
| readonly | pas de défaut |
| required | true |
| rules | pas de défaut |
| showSuccessMessages | pas de défaut |
| successMessages | pas de défaut |
| useVuetifyValidation | pas de défaut |
| validateOn | pas de défaut |
| warningMessages | pas de défaut |
| urlCreate | pas de défaut |
| urlGetImage | pas de défaut |
| urlGetAudio | pas de défaut |
| type | 'image' |
| tagTitle | 'h3' |
| helpDesk | '3648' |
| isClearable | false |
| locale | () => (typeof navigator !== 'undefined' ? navigator.languag… |
| locales | () => ({}) |

### SelectBtnField

| Prop | Valeur par défaut |
|---|---|
| modelValue | null |
| items | () => [] |
| label | undefined |
| ariaLabelledby | undefined |
| multiple | false |
| inline | false |
| helpText | undefined |
| hideDetails | false |
| locales | () => ({}) |
| customRules | pas de défaut |
| customSuccessRules | pas de défaut |
| customWarningRules | pas de défaut |
| disableErrorHandling | pas de défaut |
| disabled | pas de défaut |
| errorMessages | pas de défaut |
| hasError | pas de défaut |
| hasSuccess | pas de défaut |
| hasWarning | pas de défaut |
| isValidateOnBlur | false |
| maxErrors | pas de défaut |
| readonly | pas de défaut |
| required | pas de défaut |
| rules | pas de défaut |
| showSuccessMessages | pas de défaut |
| successMessages | pas de défaut |
| useVuetifyValidation | pas de défaut |
| validateOn | pas de défaut |
| warningMessages | pas de défaut |

### SyInputSelect *(déprécié → SySelect)*

| Prop | Valeur par défaut |
|---|---|
| vuetifyOptions | pas de défaut |
| modelValue | null |
| items | () => [] |
| textKey | 'text' |
| valueKey | 'value' |
| label | 'Sélectionnez une option' |
| outlined | true |
| required | false |
| errorMessages | () => [] |
| isHeaderToolbar | false |
| displayAsterisk | false |
| readonly | false |
| disabled | false |
| clearable | false |
| customRules | () => [] |
| disableErrorHandling | false |
| bgColor | 'white' |
| locales | () => ({}) |

### SySelect

| Prop | Valeur par défaut |
|---|---|
| modelValue | null |
| items | () => [] |
| label | 'Sélectionnez une option' |
| menuId | 'sy-select-menu' |
| outlined | true |
| variantStyle | undefined |
| color | 'primary' |
| textKey | 'text' |
| plainTextKey | '' |
| valueKey | 'value' |
| displayAsterisk | false |
| returnObject | false |
| density | 'default' |
| bgColor | 'white' |
| clearable | false |
| hideDetails | false |
| width | 'undefined' |
| multiple | false |
| defaultOptionValue | undefined |
| chips | false |
| helpText | '' |
| allowHtml | false |
| autocomplete | 'on' |
| prependIcon | undefined |
| appendIcon | undefined |
| prependTooltip | undefined |
| appendTooltip | undefined |
| tooltipLocation | 'top' |
| noIcon | false |
| disableClickButton | true |
| locales | () => ({}) |
| customRules | pas de défaut |
| customSuccessRules | pas de défaut |
| customWarningRules | pas de défaut |
| disableErrorHandling | pas de défaut |
| disabled | pas de défaut |
| errorMessages | pas de défaut |
| hasError | pas de défaut |
| hasSuccess | pas de défaut |
| hasWarning | pas de défaut |
| isValidateOnBlur | pas de défaut |
| maxErrors | pas de défaut |
| readonly | pas de défaut |
| required | pas de défaut |
| rules | pas de défaut |
| showSuccessMessages | pas de défaut |
| successMessages | pas de défaut |
| useVuetifyValidation | pas de défaut |
| validateOn | pas de défaut |
| warningMessages | pas de défaut |

### SyAutocomplete

| Prop | Valeur par défaut |
|---|---|
| bgColor | 'white' |
| chips | false |
| clearable | false |
| debounce | 200 |
| density | 'default' |
| displayAsterisk | false |
| filter | true |
| hideDetails | false |
| hideNoData | false |
| items | () => [] |
| label | 'Rechercher' |
| loading | false |
| menuId | 'sy-autocomplete-menu' |
| modelValue | null |
| multiple | false |
| noDataText | undefined |
| placeholder | '' |
| plainTextKey | '' |
| helpText | '' |
| returnObject | false |
| selectionText | undefined |
| textKey | 'text' |
| valueKey | 'value' |
| locales | () => ({}) |
| customRules | pas de défaut |
| customSuccessRules | pas de défaut |
| customWarningRules | pas de défaut |
| disableErrorHandling | pas de défaut |
| disabled | pas de défaut |
| errorMessages | pas de défaut |
| hasError | pas de défaut |
| hasSuccess | pas de défaut |
| hasWarning | pas de défaut |
| isValidateOnBlur | false |
| maxErrors | pas de défaut |
| readonly | pas de défaut |
| required | pas de défaut |
| rules | pas de défaut |
| showSuccessMessages | pas de défaut |
| successMessages | pas de défaut |
| useVuetifyValidation | pas de défaut |
| validateOn | pas de défaut |
| warningMessages | pas de défaut |

### SyCheckbox

| Prop | Valeur par défaut |
|---|---|
| modelValue | false |
| indeterminate | false |
| label | undefined |
| helpText | '' |
| ariaLabel | undefined |
| ariaLabelledby | undefined |
| ariaDescribedby | undefined |
| title | undefined |
| color | 'primary' |
| hideDetails | 'auto' |
| density | 'default' |
| id | undefined |
| name | undefined |
| value | undefined |
| trueValue | undefined |
| falseValue | undefined |
| multiple | undefined |
| controlsIds | pas de défaut |
| cycleIndeterminate | false |
| displayAsterisk | false |
| decorative | false |
| locales | () => ({}) |
| customRules | pas de défaut |
| customSuccessRules | pas de défaut |
| customWarningRules | pas de défaut |
| disableErrorHandling | pas de défaut |
| disabled | pas de défaut |
| errorMessages | pas de défaut |
| hasError | pas de défaut |
| hasSuccess | pas de défaut |
| hasWarning | pas de défaut |
| isValidateOnBlur | false |
| maxErrors | pas de défaut |
| readonly | pas de défaut |
| required | pas de défaut |
| rules | pas de défaut |
| showSuccessMessages | pas de défaut |
| successMessages | pas de défaut |
| useVuetifyValidation | pas de défaut |
| validateOn | pas de défaut |
| warningMessages | pas de défaut |

### SyCheckBoxGroup

| Prop | Valeur par défaut |
|---|---|
| ariaLabel | undefined |
| ariaLabelledby | undefined |
| color | 'primary' |
| density | 'default' |
| displayAsterisk | false |
| helpText | '' |
| hideDetails | 'auto' |
| id | undefined |
| label | undefined |
| modelValue | null |
| multiple | false |
| name | undefined |
| options | () => [] |
| title | undefined |
| locales | () => ({}) |
| customRules | pas de défaut |
| customSuccessRules | pas de défaut |
| customWarningRules | pas de défaut |
| disableErrorHandling | pas de défaut |
| disabled | pas de défaut |
| errorMessages | pas de défaut |
| hasError | pas de défaut |
| hasSuccess | pas de défaut |
| hasWarning | pas de défaut |
| isValidateOnBlur | false |
| maxErrors | pas de défaut |
| readonly | pas de défaut |
| required | pas de défaut |
| rules | pas de défaut |
| showSuccessMessages | pas de défaut |
| successMessages | pas de défaut |
| useVuetifyValidation | pas de défaut |
| validateOn | pas de défaut |
| warningMessages | pas de défaut |

### SyForm

| Prop | Valeur par défaut |
|---|---|
| v-model:modelValue | null |
| validateOnSubmit | true |

### SyRadioGroup

| Prop | Valeur par défaut |
|---|---|
| ariaLabel | undefined |
| ariaLabelledby | undefined |
| color | 'primary' |
| density | 'default' |
| displayAsterisk | false |
| helpText | '' |
| hideDetails | 'auto' |
| id | undefined |
| label | undefined |
| modelValue | null |
| name | undefined |
| options | () => [] |
| title | undefined |
| locales | () => ({}) |
| customRules | pas de défaut |
| customSuccessRules | pas de défaut |
| customWarningRules | pas de défaut |
| disableErrorHandling | pas de défaut |
| disabled | pas de défaut |
| errorMessages | pas de défaut |
| hasError | pas de défaut |
| hasSuccess | pas de défaut |
| hasWarning | pas de défaut |
| isValidateOnBlur | false |
| maxErrors | pas de défaut |
| readonly | pas de défaut |
| required | pas de défaut |
| rules | pas de défaut |
| showSuccessMessages | pas de défaut |
| successMessages | pas de défaut |
| useVuetifyValidation | pas de défaut |
| validateOn | pas de défaut |
| warningMessages | pas de défaut |

### SyTextField

| Prop | Valeur par défaut |
|---|---|
| modelValue | undefined |
| prependIcon | undefined |
| appendIcon | undefined |
| prependInnerIcon | undefined |
| appendInnerIcon | undefined |
| prependTooltip | undefined |
| appendTooltip | undefined |
| tooltipLocation | 'top' |
| variantStyle | 'outlined' |
| color | 'primary' |
| isClearable | false |
| showDivider | pas de défaut |
| label | '' |
| readonly | pas de défaut |
| isActive | false |
| baseColor | undefined |
| bgColor | 'white' |
| centerAffix | undefined |
| counter | false |
| counterValue | undefined |
| density | 'default' |
| isDirty | false |
| disabled | pas de défaut |
| isFlat | false |
| isFocused | false |
| areSpinButtonsHidden | false |
| hint | undefined |
| id | undefined |
| loading | false |
| maxWidth | undefined |
| messages | undefined |
| minWidth | undefined |
| name | undefined |
| displayPersistentClear | false |
| displayPersistentCounter | false |
| displayPersistentHint | false |
| displayPersistentPlaceholder | false |
| placeholder | undefined |
| prefix | undefined |
| isReversed | false |
| role | undefined |
| rounded | undefined |
| isOnSingleLine | false |
| suffix | undefined |
| theme | undefined |
| isTiled | false |
| type | 'text' |
| width | undefined |
| displayAsterisk | false |
| noIcon | false |
| disableClickButton | true |
| allowIconButtonWhenReadonly | false |
| autocomplete | 'off' |
| helpText | '' |
| maxlength | undefined |
| title | undefined |
| hideDetails | false |
| locales | () => ({}) |
| customRules | pas de défaut |
| customSuccessRules | pas de défaut |
| customWarningRules | pas de défaut |
| disableErrorHandling | pas de défaut |
| errorMessages | pas de défaut |
| hasError | pas de défaut |
| hasSuccess | pas de défaut |
| hasWarning | pas de défaut |
| isValidateOnBlur | pas de défaut |
| maxErrors | pas de défaut |
| required | pas de défaut |
| rules | pas de défaut |
| showSuccessMessages | pas de défaut |
| successMessages | pas de défaut |
| useVuetifyValidation | pas de défaut |
| validateOn | pas de défaut |
| warningMessages | pas de défaut |

### DiacriticPicker

| Prop | Valeur par défaut |
|---|---|
| modelValue | '' |
| btnTitle | 'éÉ' |
| diacritics | () => [ 'é', 'è', 'ê', 'ë', 'à', 'â', 'ä', 'æ', 'î', 'ï', '… |
| inputAriaLabel | locales.inputAriaLabel |
| vuetifyOptions | pas de défaut |

### FileUpload

| Prop | Valeur par défaut |
|---|---|
| modelValue | pas de défaut |
| disabled | false |
| multiple | false |
| fileSizeMax | 10_485_760 |
| fileSizeUnits | undefined |
| allowedExtensions | () => ['pdf', 'jpg', 'jpeg', 'png'] |
| locales | () => ({}) |
| maxWidth | pas de défaut |
| minWidth | pas de défaut |
| width | pas de défaut |

### LunarCalendar

| Prop | Valeur par défaut |
|---|---|
| v-model:modelValue | pas de défaut |
| label | '' |
| placeholder | undefined |
| isClearable | false |
| displayPrependIcon | true |
| displayAppendIcon | false |
| minYear | undefined |
| maxYear | undefined |
| helpText | '' |
| noIcon | false |
| displayAsterisk | false |
| prependTooltip | undefined |
| appendTooltip | undefined |
| tooltipLocation | 'top' |
| variantStyle | 'outlined' |
| color | 'primary' |
| density | 'default' |
| loading | false |
| hint | undefined |
| bgColor | 'white' |
| baseColor | undefined |
| counter | false |
| id | undefined |
| name | undefined |
| autocomplete | 'off' |
| disabled | pas de défaut |
| readonly | pas de défaut |
| required | pas de défaut |
| hideDetails | false |
| locales | () => ({}) |
| customRules | pas de défaut |
| customSuccessRules | pas de défaut |
| customWarningRules | pas de défaut |
| disableErrorHandling | pas de défaut |
| errorMessages | pas de défaut |
| hasError | pas de défaut |
| hasSuccess | pas de défaut |
| hasWarning | pas de défaut |
| isValidateOnBlur | pas de défaut |
| maxErrors | pas de défaut |
| rules | pas de défaut |
| showSuccessMessages | pas de défaut |
| successMessages | pas de défaut |
| useVuetifyValidation | pas de défaut |
| validateOn | pas de défaut |
| warningMessages | pas de défaut |

### MonthPicker

| Prop | Valeur par défaut |
|---|---|
| label | pas de défaut |
| density | pas de défaut |
| hint | pas de défaut |
| helpText | 'Format MM/AAAA' |
| placeholder | pas de défaut |
| disabled | false |
| readonly | false |
| clearable | pas de défaut |
| customRules | pas de défaut |
| customSuccessRules | pas de défaut |
| customWarningRules | pas de défaut |
| disableErrorHandling | pas de défaut |
| errorMessages | pas de défaut |
| hasError | pas de défaut |
| hasSuccess | pas de défaut |
| hasWarning | pas de défaut |
| isValidateOnBlur | pas de défaut |
| maxErrors | pas de défaut |
| modelValue | undefined |
| required | pas de défaut |
| rules | pas de défaut |
| showSuccessMessages | pas de défaut |
| successMessages | pas de défaut |
| useVuetifyValidation | pas de défaut |
| validateOn | pas de défaut |
| warningMessages | pas de défaut |
| minYear | pas de défaut |
| maxYear | pas de défaut |
| yearsOrder | pas de défaut |
| initialView | pas de défaut |
| locales | () => ({}) |
| displayAsterisk | false |

### NirField

| Prop | Valeur par défaut |
|---|---|
| modelValue | undefined |
| label | 'Identifiant d\'assuré' |
| numberLabel | 'Numéro de sécurité sociale' |
| keyLabel | 'Clé de validation' |
| displayKey | true |
| helpText | '' |
| nirTooltip | undefined |
| keyTooltip | undefined |
| nirTooltipPosition | 'append' |
| keyTooltipPosition | 'append' |
| displayAsterisk | false |
| width | '100%' |
| bgColor | 'white' |
| density | 'default' |
| hideDetails | false |
| hideSpinButtons | false |
| placeholder | undefined |
| variant | 'outlined' |
| clearable | false |
| counter | false |
| numberHint | undefined |
| keyHint | undefined |
| persistentHint | false |
| persistentPlaceholder | false |
| disableErrorHandling | false |
| nirType | 'simple' |
| withoutFieldset | false |
| customLocale | () => locales |
| customKeyRules | () => [] |
| customKeyWarningRules | () => [] |
| customNumberRules | () => [] |
| customNumberWarningRules | () => [] |
| customRulesPrecedence | false |
| disabled | false |
| errorMessages | null |
| hasError | false |
| hasSuccess | false |
| hasWarning | false |
| isValidateOnBlur | true |
| keyRules | () => [] |
| maxErrors | 1 |
| numberRules | () => [] |
| readonly | false |
| required | false |
| showSuccessMessages | false |
| successMessages | null |
| useVuetifyValidation | false |
| warningMessages | null |
| validateOn | undefined |

### PasswordField

| Prop | Valeur par défaut |
|---|---|
| modelValue | null |
| variantStyle | 'outlined' |
| color | 'primary' |
| label | pas de défaut |
| clearable | false |
| placeholder | undefined |
| displayAsterisk | false |
| bgColor | 'white' |
| autocompleteType | 'current-password' |
| helpText | undefined |
| hideDetails | false |
| locales | () => ({}) |
| vuetifyOptions | pas de défaut |
| customRules | pas de défaut |
| customSuccessRules | pas de défaut |
| customWarningRules | pas de défaut |
| disableErrorHandling | pas de défaut |
| disabled | pas de défaut |
| errorMessages | pas de défaut |
| hasError | pas de défaut |
| hasSuccess | pas de défaut |
| hasWarning | pas de défaut |
| isValidateOnBlur | pas de défaut |
| maxErrors | pas de défaut |
| readonly | pas de défaut |
| required | pas de défaut |
| rules | pas de défaut |
| showSuccessMessages | pas de défaut |
| successMessages | pas de défaut |
| useVuetifyValidation | pas de défaut |
| validateOn | pas de défaut |
| warningMessages | pas de défaut |

### PeriodField

| Prop | Valeur par défaut |
|---|---|
| bgColor | 'white' |
| customFromRules | () => [] |
| customFromWarningRules | () => [] |
| customRules | () => [] |
| customToRules | () => [] |
| customToWarningRules | () => [] |
| customWarningRules | () => [] |
| dateFormatReturn | '' |
| density | 'default' |
| disableErrorHandling | false |
| disabled | false |
| displayAppendIcon | false |
| displayIcon | true |
| format | 'DD/MM/YYYY' |
| headingLevel | 2 |
| hideDetails | false |
| isOutlined | true |
| modelValue | () => ({ from: null, to: null }) |
| noCalendar | false |
| noIcon | false |
| placeholderFrom | 'Début' |
| placeholderTo | 'Fin' |
| readonly | false |
| required | false |
| showSuccessMessages | false |
| showWeekNumber | false |
| locales | () => ({}) |

### PhoneField

| Prop | Valeur par défaut |
|---|---|
| customRules | pas de défaut |
| customSuccessRules | pas de défaut |
| customWarningRules | pas de défaut |
| disableErrorHandling | pas de défaut |
| disabled | pas de défaut |
| errorMessages | pas de défaut |
| hasError | pas de défaut |
| hasSuccess | pas de défaut |
| hasWarning | pas de défaut |
| isValidateOnBlur | pas de défaut |
| label | pas de défaut |
| maxErrors | pas de défaut |
| modelValue | '' |
| readonly | pas de défaut |
| required | pas de défaut |
| rules | pas de défaut |
| showSuccessMessages | pas de défaut |
| successMessages | pas de défaut |
| useVuetifyValidation | pas de défaut |
| validateOn | pas de défaut |
| warningMessages | pas de défaut |
| isClearable | false |
| dialCodeModel | '' |
| outlined | true |
| withCountryCode | false |
| displayFormat | 'code' |
| customIndicatifs | () => [] |
| useCustomIndicatifsOnly | false |
| displayAsterisk | true |
| bgColor | 'white' |
| helpText | '' |
| hideDetails | pas de défaut |
| autocompleteCountryCode | 'tel-country-code' |
| autocompletePhone | 'tel-national' |
| withoutFieldset | false |
| locales | () => ({}) |

### RangeField

| Prop | Valeur par défaut |
|---|---|
| v-model:modelValue | pas de défaut |
| vuetifyOptions | pas de défaut |
| min | 0 |
| max | 100 |
| step | 1 |
| bgColor | 'white' |
| fieldsetLabel | false |
| thumbMinLabel | locales.minLabel |
| thumbMaxLabel | locales.maxLabel |
| textFieldMinLabel | locales.minLabel |
| textFieldMaxLabel | locales.maxLabel |

### SearchListField

| Prop | Valeur par défaut |
|---|---|
| modelValue | () => [] |
| items | () => [] |
| outlined | true |
| bgColor | 'white' |
| returnObject | false |
| label | pas de défaut |
| listLabel | undefined |
| locales | () => ({}) |

### SyTextArea

| Prop | Valeur par défaut |
|---|---|
| uniqueId | undefined |
| counter | false |
| modelValue | '' |
| trim | false |
| replaceTabs | undefined |
| maxLines | undefined |
| autoWrap | undefined |
| normalize | false |
| variant | 'outlined' |
| color | 'primary' |
| label | pas de défaut |
| bgColor | 'white' |
| clearable | false |
| helpText | '' |
| hideDetails | false |
| displayAsterisk | false |
| locales | () => ({}) |
| customRules | pas de défaut |
| customSuccessRules | pas de défaut |
| customWarningRules | pas de défaut |
| disableErrorHandling | pas de défaut |
| disabled | pas de défaut |
| errorMessages | pas de défaut |
| hasError | pas de défaut |
| hasSuccess | pas de défaut |
| hasWarning | pas de défaut |
| isValidateOnBlur | pas de défaut |
| maxErrors | pas de défaut |
| readonly | pas de défaut |
| required | pas de défaut |
| rules | pas de défaut |
| showSuccessMessages | pas de défaut |
| successMessages | pas de défaut |
| useVuetifyValidation | pas de défaut |
| validateOn | pas de défaut |
| warningMessages | pas de défaut |

### UploadWorkflow

| Prop | Valeur par défaut |
|---|---|
| v-model:modelValue | () => [] |
| maxWidth | pas de défaut |
| minWidth | pas de défaut |
| width | pas de défaut |
| vuetifyOptions | pas de défaut |
| uploadList | () => [] |
| sectionTitle | undefined |
| showFilePreview | false |
| readonlyPreview | false |
| infoText | '' |
| headingLevel | 4 |
| locales | () => ({}) |

### DateTextInput

| Prop | Valeur par défaut |
|---|---|
| calendarActivator | false |
| disableClickButton | false |
| externalErrorMessages | () => [] |
| validateOnModelChange | true |
| modelValue | undefined |
| customRules | () => [] |
| customSuccessRules | () => [] |
| customWarningRules | () => [] |
| disableErrorHandling | false |
| disabled | false |
| errorMessages | null |
| hasError | false |
| hasSuccess | false |
| hasWarning | false |
| isValidateOnBlur | true |
| label | pas de défaut |
| maxErrors | 1 |
| readonly | false |
| required | false |
| rules | pas de défaut |
| showSuccessMessages | false |
| successMessages | null |
| useVuetifyValidation | pas de défaut |
| warningMessages | null |
| density | 'default' |
| persistentHint | false |
| hideDetails | false |
| hint | undefined |
| clearable | true |
| bgColor | 'white' |
| placeholder | undefined |
| title | false |
| autoClamp | false |
| birthDate | pas de défaut |
| dateFormatReturn | undefined |
| displayAppendIcon | false |
| displayIcon | true |
| displayPrependIcon | true |
| displayRange | false |
| format | locales.formatDefault |
| helpText | pas de défaut |
| isBirthDate | pas de défaut |
| isOutlined | true |
| noIcon | false |
| validateWithReturnFormat | false |

### ComplexDatePicker

| Prop | Valeur par défaut |
|---|---|
| autoClamp | pas de défaut |
| bgColor | pas de défaut |
| birthDate | pas de défaut |
| clearable | pas de défaut |
| customRules | pas de défaut |
| customSuccessRules | pas de défaut |
| customWarningRules | pas de défaut |
| dateFormatReturn | pas de défaut |
| density | pas de défaut |
| disableErrorHandling | pas de défaut |
| disabled | pas de défaut |
| errorMessages | pas de défaut |
| hasError | pas de défaut |
| hasSuccess | pas de défaut |
| hasWarning | pas de défaut |
| displayAppendIcon | pas de défaut |
| displayAsterisk | pas de défaut |
| displayHolidayDays | pas de défaut |
| displayIcon | pas de défaut |
| displayPrependIcon | pas de défaut |
| displayRange | pas de défaut |
| displayTodayButton | pas de défaut |
| displayWeekendDays | pas de défaut |
| format | pas de défaut |
| headingLevel | pas de défaut |
| helpText | pas de défaut |
| hideDetails | pas de défaut |
| hint | pas de défaut |
| isBirthDate | pas de défaut |
| isOutlined | pas de défaut |
| isValidateOnBlur | pas de défaut |
| label | pas de défaut |
| maxErrors | pas de défaut |
| modelValue | pas de défaut |
| noCalendar | pas de défaut |
| noIcon | pas de défaut |
| period | pas de défaut |
| persistentHint | pas de défaut |
| placeholder | pas de défaut |
| readonly | pas de défaut |
| required | pas de défaut |
| rules | pas de défaut |
| showSuccessMessages | pas de défaut |
| successMessages | pas de défaut |
| showWeekNumber | pas de défaut |
| textFieldActivator | pas de défaut |
| title | pas de défaut |
| useVuetifyValidation | pas de défaut |
| validateWithReturnFormat | pas de défaut |
| warningMessages | pas de défaut |
| width | pas de défaut |

## Tableaux

### PaginatedTable *(déprécié → SyTable)*

| Prop | Valeur par défaut |
|---|---|
| v-model:options | () => ({}) |
| serverItemsLength | undefined |
| suffix | undefined |
| itemsPerPage | undefined |
| caption | '' |
| multiSort | false |
| mustSort | false |
| locales | () => ({}) |

### SyServerTable

| Prop | Valeur par défaut |
|---|---|
| v-model:options | () => ({}) |
| v-model:modelValue | () => [] |
| serverItemsLength | 0 |
| items | undefined |
| suffix | pas de défaut |
| saveState | true |
| caption | '' |
| hideCaption | false |
| showFilters | false |
| resizableColumns | false |
| filterInputConfig | () => ({}) |
| density | 'default' |
| striped | false |
| enableColumnControls | pas de défaut |
| headers | pas de défaut |
| showSelect | false |
| showSelectSingle | false |
| stickySelect | false |
| showExpand | pas de défaut |
| selectionKey | pas de défaut |
| multiSort | false |
| mustSort | false |
| itemsPerPageOptions | undefined |
| headingLevel | 2 |
| pinnedColumns | pas de défaut |
| pinnedColumnKey | pas de défaut |
| clickableRow | false |
| pageInput | false |
| hideDefaultFooter | false |
| stickyBulkActions | true |
| editable | false |

### SyTable

| Prop | Valeur par défaut |
|---|---|
| v-model:options | () => ({}) |
| v-model:modelValue | () => [] |
| items | () => [] |
| suffix | pas de défaut |
| saveState | true |
| caption | '' |
| hideCaption | false |
| showFilters | false |
| filterInputConfig | () => ({}) |
| density | 'default' |
| striped | false |
| resizableColumns | false |
| enableColumnControls | pas de défaut |
| headers | pas de défaut |
| showSelect | false |
| showSelectSingle | false |
| stickySelect | false |
| showExpand | pas de défaut |
| selectionKey | pas de défaut |
| multiSort | false |
| mustSort | false |
| itemsPerPageOptions | undefined |
| headingLevel | 2 |
| pinnedColumns | pas de défaut |
| pinnedColumnKey | pas de défaut |
| clickableRow | false |
| pageInput | false |
| hideDefaultFooter | false |
| stickyBulkActions | true |
| editable | false |

### TableToolbar

| Prop | Valeur par défaut |
|---|---|
| nbTotal | 0 |
| nbFiltered | undefined |
| search | undefined |
| searchLabel | undefined |
| showAddButton | false |
| addButtonLabel | undefined |
| loading | false |
| locales | () => ({}) |
| vuetifyOptions | pas de défaut |

## Filtres

### FilterInline

| Prop | Valeur par défaut |
|---|---|
| modelValue | () => [] |
| locales | () => ({}) |

### FilterSideBar

| Prop | Valeur par défaut |
|---|---|
| modelValue | () => [] |
| modale | false |
| locales | () => ({}) |
| zIndex | undefined |
| title | undefined |
| headingLevel | 2 |

## Données

### Accordion

| Prop | Valeur par défaut |
|---|---|
| v-model:modelValue | () => [] |
| items | pas de défaut |
| headingLevel | 3 |
| groupId | 'default' |
| iconPosition | 'left' |
| compact | false |
| density | 'default' |
| vuetifyOptions | () => ({}) |

### ChipList

| Prop | Valeur par défaut |
|---|---|
| items | () => [] |
| overflowLimit | 4 |
| readonly | false |
| resetText | undefined |
| displayPrependStateIcon | false |
| displayAppendStateIcon | false |
| customIcon | undefined |
| listAriaLabel | undefined |
| listAriaLabelledby | undefined |
| vuetifyOptions | () => ({}) |

### CollapsibleList

| Prop | Valeur par défaut |
|---|---|
| listTitle | pas de défaut |
| items | pas de défaut |
| headingLevel | 4 |

### SyIcon

| Prop | Valeur par défaut |
|---|---|
| icon | pas de défaut |
| label | pas de défaut |
| decorative | pas de défaut |
| role | pas de défaut |
| autoDetectButton | pas de défaut |
| color | pas de défaut |
| size | pas de défaut |
| width | pas de défaut |

### SyIconButton

| Prop | Valeur par défaut |
|---|---|
| icon | pas de défaut |
| label | pas de défaut |
| color | pas de défaut |
| size | pas de défaut |
| disabled | pas de défaut |
| variant | pas de défaut |

### DataList

| Prop | Valeur par défaut |
|---|---|
| items | pas de défaut |
| icons | undefined |
| listTitle | undefined |
| titleClass | 'text-subtitle-1 font-weight-bold mb-3' |
| titleTag | 'h4' |
| row | false |
| placeholder | undefined |
| loading | false |
| itemsNumberLoading | 1 |
| headingLoading | false |
| renderHtmlValue | false |
| maxWidth | undefined |
| minWidth | undefined |
| width | undefined |

### DataListGroup

| Prop | Valeur par défaut |
|---|---|
| items | pas de défaut |
| icons | undefined |
| itemWidth | '200px' |
| titlesTag | 'h4' |
| loading | false |
| renderHtmlValue | false |

### DataListItem

| Prop | Valeur par défaut |
|---|---|
| vuetifyOptions | pas de défaut |
| label | '' |
| value | undefined |
| action | undefined |
| placeholder | locales.placeholder |
| chip | false |
| icon | undefined |
| row | false |
| renderHtmlValue | false |

### FileList

| Prop | Valeur par défaut |
|---|---|
| uploadList | pas de défaut |
| locales | () => ({}) |
| seeLabel | undefined |
| importLabel | undefined |
| deleteLabel | undefined |
| maxWidth | pas de défaut |
| minWidth | pas de défaut |
| width | pas de défaut |

### FilePreview

| Prop | Valeur par défaut |
|---|---|
| v-model:complete | false |
| file | undefined |
| options | undefined |
| locales | () => ({}) |
| trackConsultation | false |
| readonly | false |
| pdfWorkerSrc | undefined |

### Logo

| Prop | Valeur par défaut |
|---|---|
| hideSignature | false |
| hideOrganism | false |
| risquePro | false |
| ariaLabel | undefined |
| avatar | false |
| dark | false |
| size | LogoSize.NORMAL |

### LogoBrandSection

| Prop | Valeur par défaut |
|---|---|
| theme | 'default' |
| serviceTitle | undefined |
| serviceSubTitle | undefined |
| mobileVersion | false |
| reduceLogo | false |
| homeLink | () => ({ href: '/', }) |
| headingLevelTitle | 1 |
| headingLevelSubtitle | 2 |
| locales | () => ({}) |

## Feedback

### CookieBanner

| Prop | Valeur par défaut |
|---|---|
| v-model:modelValue | true |
| vuetifyOptions | pas de défaut |
| items | undefined |
| headingLevel | 2 |
| headingLevelInformation | 3 |
| locales | () => ({}) |

### CookiesInformation

| Prop | Valeur par défaut |
|---|---|
| v-model:modelValue | pas de défaut |
| type | pas de défaut |
| tableItems | pas de défaut |
| headingLevel | 2 |
| headingLevelRadioGroup | 3 |

### CookiesSelection

| Prop | Valeur par défaut |
|---|---|
| items | pas de défaut |
| headingLevel | 2 |

### CookiesTable

| Prop | Valeur par défaut |
|---|---|
| items | pas de défaut |

### DialogBox

| Prop | Valeur par défaut |
|---|---|
| v-model:modelValue | false |
| title | undefined |
| width | '800px' |
| cancelBtnText | locales.cancelBtn |
| confirmBtnText | locales.confirmBtn |
| hideActions | false |
| persistent | false |
| autofocusValidateBtn | false |
| draggable | pas de défaut |
| headingLevel | 2 |
| scrollable | false |
| scrim | undefined |
| vuetifyOptions | pas de défaut |

### NotificationBar

| Prop | Valeur par défaut |
|---|---|
| vuetifyOptions | pas de défaut |
| closeBtnText | 'Fermer' |
| rounded | 4 |
| bottom | false |
| showAll | false |

### RatingPicker

| Prop | Valeur par défaut |
|---|---|
| type | pas de défaut |
| label | null |
| readonly | false |
| itemLabels | null |
| twoEmotions | false |
| hideAlert | false |
| modelValue | -1 |
| center | false |
| freeTextLabel | 'Pouvez-vous nous en dire plus ?' |
| lockAfterSelection | true |
| locales | () => ({}) |

### SyAlert

| Prop | Valeur par défaut |
|---|---|
| v-model:modelValue | true |
| type | 'info' |
| closable | false |
| density | 'default' |
| variant | 'tonal' |
| role | 'alert' |
| ariaLive | undefined |

## Templates

### ErrorPage

| Prop | Valeur par défaut |
|---|---|
| pageTitle | pas de défaut |
| message | pas de défaut |
| code | pas de défaut |
| codeErrorText | pas de défaut |
| btnText | pas de défaut |
| btnHref | pas de défaut |
| btnLink | pas de défaut |
| hideBtn | pas de défaut |
| headingLevel | pas de défaut |
| uniqueId | pas de défaut |
| role | pas de défaut |

### MaintenancePage

| Prop | Valeur par défaut |
|---|---|
| pageTitle | undefined |
| message | undefined |
| code | undefined |
| src | undefined |
| uniqueId | undefined |
| headingLevel | 1 |

### NotFoundPage

| Prop | Valeur par défaut |
|---|---|
| btnText | undefined |
| btnHref | undefined |
| btnLink | '/' |
| hideBtn | false |
| headingLevel | 1 |
| src | undefined |
| uniqueId | undefined |

### StatusPage

| Prop | Valeur par défaut |
|---|---|
| pageTitle | undefined |
| message | undefined |
| code | undefined |
| codeErrorText | 'Code d\'erreur\xa0: ' |
| btnText | undefined |
| btnHref | undefined |
| btnLink | '/' |
| hideBtn | false |
| uniqueId | undefined |
| role | undefined |
| headingLevel | 1 |

### DeclarationAccessibilityPage

| Prop | Valeur par défaut |
|---|---|
| entityName | pas de défaut |
| schemaUrl | undefined |
| schemaUrlLabel | undefined |
| actionsRealisedUrl | undefined |
| actionsRealisedUrlLabel | undefined |
| planActionsUrl | undefined |
| planActionsUrlLabel | undefined |
| siteName | pas de défaut |
| siteUrl | pas de défaut |
| rgaaVersion | '4' |
| auditEntity | undefined |
| auditDate | undefined |
| evaluationMethod | 'auto-evaluation' |
| overallComplianceRate | null |
| averageComplianceRate | null |
| auditGridUrl | undefined |
| contactEmail | pas de défaut |
| contactPhone | undefined |
| nonConformities | () => [] |
| exemptions | () => [] |
| nonObligatoryContents | () => [] |
| declarationDate | undefined |
| updateDate | undefined |
| technologies | () => [] |
| testEnvironments | () => [] |
| accessibilityTools | () => [] |
| verifiedPages | () => [] |
