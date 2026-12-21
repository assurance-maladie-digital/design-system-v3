# Cartographie des composants du Design System

> Généré automatiquement par scripts/component-graph.mjs : ne pas éditer à la main.
> Périmètre : 87 composants publics exportés par src/components/index.ts, **hors composants Amelipro**.

## Méthodologie et limites

- **Contrats** : extraits via l'AST TypeScript depuis le fichier racine exporté de chaque composant.
  defineProps (forme type et forme objet), withDefaults (valeurs par défaut, y compris les spreads
  d'objets locaux comme validationPropsDefaults), defineModel (modèles nommés : burgerMenu, complete…).
- **Requis** : prop non optionnelle dans le type ET sans valeur par défaut (avec withDefaults, Vue
  traite une prop avec défaut comme optionnelle côté consommateur).
- **Arêtes** : qualifiées par la preuve détectée dans l'arborescence du composant :
  « import + template » (importé et instancié), « import seul » (importé, usage non visible dans le
  template : rendu dynamique, re-export, référence de type), « template seul » (balise utilisée sans
  import détecté : enregistrement global ou résolution indirecte).
- **Types** : les types sont repris du code source ; les références non résolues apparaissent telles
  quelles. Les props héritées d'interfaces étendues (FieldValidationProps…) sont aplaties dans la liste.
- **Couverture** : les contrats sont lus sur le fichier exporté seul ; les dépendances sont agrégées
  sur le sous-arbre de fichiers atteint depuis la racine via les imports (sous-composants inclus ;
  les .vue du dossier jamais importés, ex. démos de stories, sont exclus).
- **Diagrammes** : dans les classDiagrams, « +prop? » = prop optionnelle ; « +nom~model~ » = v-model
  (defineModel) ; les signatures complètes (type, requis, défaut) sont dans les tables sous chaque diagramme.
- **Dépréciés** : un composant exposant une story DeprecationNotice est marqué « (déprécié → remplaçant) »
  dans les titres et regroupé dans le bloc « Dépréciés » (encadrement rouge pointillé) du graphe global.
- **Vuetify** : usage relevé par composant sur son sous-arbre de fichiers (possédés + partagés,
  transitifs). Code couleur des imports : vert = import par sous-chemin (forme recommandée),
  rouge = import via le barrel 'vuetify/components' (à corriger : pèse sur le bundle),
  bleu = API qui n'est pas un composant Vue (composables useDisplay/useTheme, types, 'vuetify/lib').
- **Fuites Vuetify dans les props** : un type de prop suivi de « ⚠ » expose un symbole issu de
  'vuetify*' ou un alias interne qui en dérive (ex. IconType) : le consommateur doit connaître
  Vuetify pour typer sa valeur, couplage direct de l'API publique.

## Graphe global des imbrications

```mermaid
---
config:
  layout: elk
  elk:
    mergeEdges: true
    nodePlacementStrategy: NETWORK_SIMPLEX
---
flowchart TD
	subgraph sg0["Structure"]
		FooterBar
		HeaderBar
		HeaderBurgerMenu
		HeaderMenuItem
		HeaderMenuSection
		HeaderSubMenu
		HeaderLogo
		HeaderMenuBtn
		HeaderLoading
		HeaderToolbar
		SubHeader
		SyHeading
	end
	subgraph sg1["Layout"]
		PageContainer
		PageLayout
		ToolbarContainer
	end
	subgraph sg2["Navigation"]
		ContextualMenu
		SyPagination
		SyTabs
		ExternalLinks
		HeaderNavigationBar
		SkipLink
		SocialMediaLinks
		SyBtnMenu
		SyNavList
	end
	subgraph sg3["Boutons"]
		BackBtn
		BackToTopBtn
		CopyBtn
		DownloadBtn
		FranceConnectBtn
		LangBtn
		UserMenuBtn
	end
	subgraph sg4["Formulaires"]
		DatePicker
		SelectBtnField
		SySelect
		SyAutocomplete
		SyCheckbox
		SyCheckBoxGroup
		SyForm
		SyRadioGroup
		SyTextField
		DiacriticPicker
		FileUpload
		LunarCalendar
		MonthPicker
		NirField
		PasswordField
		PeriodField
		PhoneField
		RangeField
		SearchListField
		SyTextArea
		UploadWorkflow
		DateTextInput
		ComplexDatePicker
	end
	subgraph sg5["Tableaux"]
		SyServerTable
		SyTable
		TableToolbar
	end
	subgraph sg6["Filtres"]
		FilterInline
		FilterSideBar
	end
	subgraph sg7["Données"]
		Accordion
		ChipList
		CollapsibleList
		SyIcon
		SyIconButton
		DataList
		DataListGroup
		DataListItem
		FileList
		FilePreview
		Logo
		LogoBrandSection
	end
	subgraph sg8["Feedback"]
		CookieBanner
		CookiesInformation
		CookiesSelection
		CookiesTable
		DialogBox
		NotificationBar
		RatingPicker
		SyAlert
	end
	subgraph sg9["Templates"]
		ErrorPage
		MaintenancePage
		NotFoundPage
		StatusPage
		DeclarationAccessibilityPage
	end
	subgraph sgDep["Dépréciés"]
		Captcha
		SyInputSelect
		PaginatedTable
	end
	FooterBar --> SocialMediaLinks
	FooterBar --> SyIcon
	HeaderBar --> HeaderLogo
	HeaderBurgerMenu --> HeaderMenuBtn
	HeaderSubMenu --> SyIcon
	HeaderLogo --> SyHeading
	HeaderMenuBtn --> SyIcon
	HeaderToolbar --> SyIcon
	SubHeader --> SyIcon
	SubHeader --> DataListGroup
	SubHeader --> HeaderLoading
	SubHeader --> SyHeading
	PageLayout -.-> FooterBar
	PageLayout --> HeaderBar
	PageLayout --> SkipLink
	PageLayout -.-> SyHeading
	PageLayout -.-> UserMenuBtn
	SyPagination --> SyHeading
	ExternalLinks --> SyIcon
	HeaderNavigationBar --> HeaderBar
	HeaderNavigationBar --> HeaderBurgerMenu
	HeaderNavigationBar --> HeaderMenuItem
	HeaderNavigationBar --> SyTabs
	SocialMediaLinks --> SyIcon
	SyBtnMenu -.-> SyIcon
	SyNavList --> SyIcon
	SyNavList -.-> SyIconButton
	BackBtn --> SyIcon
	BackToTopBtn --> SyIcon
	CopyBtn --> SyIcon
	DownloadBtn --> SyIcon
	FranceConnectBtn --> SyIcon
	LangBtn --> SyIcon
	UserMenuBtn --> SyBtnMenu
	UserMenuBtn --> SyIcon
	DatePicker -.-> SyIcon
	DatePicker --> SyHeading
	DatePicker -.-> SyTextField
	DatePicker -.-> ComplexDatePicker
	DatePicker --> DateTextInput
	DatePicker --> SyForm
	Captcha --> SyIcon
	Captcha --> SyTextField
	SelectBtnField --> SyIcon
	SyInputSelect --> SyIcon
	SySelect -.-> SyCheckbox
	SySelect -.-> SyIcon
	SyAutocomplete -.-> SyCheckbox
	SyAutocomplete --> SyIcon
	SyAutocomplete --> SyTextField
	SyCheckbox --> SyIcon
	SyCheckBoxGroup --> SyCheckbox
	SyForm --> SyCheckbox
	SyForm --> SyTextField
	SyForm --> SyTextArea
	SyForm --> SyCheckBoxGroup
	SyForm --> SyRadioGroup
	SyForm --> SySelect
	SyForm --> SyAutocomplete
	SyForm --> SelectBtnField
	SyForm --> NirField
	SyForm --> PasswordField
	SyForm --> PhoneField
	SyForm --> MonthPicker
	SyForm --> LunarCalendar
	SyTextField --> SyIcon
	FileUpload --> SyIcon
	LunarCalendar --> SyTextField
	MonthPicker --> SyIcon
	MonthPicker --> SyTextField
	NirField --> SyTextField
	PasswordField --> SyIcon
	PasswordField --> SyTextField
	PeriodField --> DatePicker
	PhoneField --> SySelect
	PhoneField --> SyTextField
	PhoneField --> SyIcon
	PhoneField --> SyForm
	RangeField --> SyTextField
	SearchListField --> SyIcon
	SearchListField ==> SyTextField
	SyTextArea --> SyIcon
	UploadWorkflow -.-> SySelect
	UploadWorkflow -.-> DialogBox
	UploadWorkflow --> FileList
	UploadWorkflow -.-> FilePreview
	UploadWorkflow --> FileUpload
	UploadWorkflow --> SyHeading
	PaginatedTable --> SySelect
	SyServerTable -.-> SyCheckbox
	SyServerTable -.-> SyTextField
	SyTable -.-> SyCheckbox
	SyTable -.-> SyTextField
	TableToolbar --> SyIcon
	FilterInline -.-> ChipList
	FilterInline --> SyIcon
	FilterSideBar --> ChipList
	FilterSideBar --> SyIcon
	FilterSideBar --> SyHeading
	Accordion --> SyIcon
	ChipList --> SyIcon
	CollapsibleList --> SyHeading
	SyIcon --> SySelect
	SyIcon --> SyRadioGroup
	SyIconButton --> SyIcon
	DataList --> DataListItem
	DataList --> HeaderLoading
	DataListGroup --> DataList
	DataListItem --> SyIcon
	FileList --> SyIcon
	LogoBrandSection --> Logo
	LogoBrandSection --> SyHeading
	CookieBanner --> SyIcon
	CookieBanner --> CookiesSelection
	CookieBanner --> SyHeading
	CookieBanner --> SyIconButton
	CookiesInformation --> CookiesTable
	CookiesInformation --> SyIcon
	CookiesInformation --> SyHeading
	CookiesSelection --> CookiesInformation
	DialogBox --> SyHeading
	DialogBox --> SyIconButton
	NotificationBar --> SyIcon
	RatingPicker --> SyIcon
	RatingPicker --> SySelect
	RatingPicker -.-> SyAlert
	SyAlert -.-> SyIcon
	ErrorPage --> StatusPage
	MaintenancePage --> StatusPage
	NotFoundPage --> StatusPage
	StatusPage --> PageContainer
	StatusPage --> SyHeading
	DateTextInput --> SyTextField
	DateTextInput -.-> DatePicker
	ComplexDatePicker --> DateTextInput
	ComplexDatePicker -.-> SyIcon
	ComplexDatePicker -.-> SyHeading
	ComplexDatePicker -.-> DatePicker
	classDef cat0 fill:#e3f2fd,stroke:#1565c0,color:#000
	class FooterBar,HeaderBar,HeaderBurgerMenu,HeaderMenuItem,HeaderMenuSection,HeaderSubMenu,HeaderLogo,HeaderMenuBtn,HeaderLoading,HeaderToolbar,SubHeader,SyHeading cat0
	classDef cat1 fill:#e8f5e9,stroke:#2e7d32,color:#000
	class PageContainer,PageLayout,ToolbarContainer cat1
	classDef cat2 fill:#fff3e0,stroke:#e65100,color:#000
	class ContextualMenu,SyPagination,SyTabs,ExternalLinks,HeaderNavigationBar,SkipLink,SocialMediaLinks,SyBtnMenu,SyNavList cat2
	classDef cat3 fill:#f3e5f5,stroke:#6a1b9a,color:#000
	class BackBtn,BackToTopBtn,CopyBtn,DownloadBtn,FranceConnectBtn,LangBtn,UserMenuBtn cat3
	classDef cat4 fill:#e0f7fa,stroke:#00838f,color:#000
	class DatePicker,Captcha,SelectBtnField,SyInputSelect,SySelect,SyAutocomplete,SyCheckbox,SyCheckBoxGroup,SyForm,SyRadioGroup,SyTextField,DiacriticPicker,FileUpload,LunarCalendar,MonthPicker,NirField,PasswordField,PeriodField,PhoneField,RangeField,SearchListField,SyTextArea,UploadWorkflow,DateTextInput,ComplexDatePicker cat4
	classDef cat5 fill:#fce4ec,stroke:#ad1457,color:#000
	class PaginatedTable,SyServerTable,SyTable,TableToolbar cat5
	classDef cat6 fill:#f1f8e9,stroke:#558b2f,color:#000
	class FilterInline,FilterSideBar cat6
	classDef cat7 fill:#ede7f6,stroke:#4527a0,color:#000
	class Accordion,ChipList,CollapsibleList,SyIcon,SyIconButton,DataList,DataListGroup,DataListItem,FileList,FilePreview,Logo,LogoBrandSection cat7
	classDef cat8 fill:#fffde7,stroke:#f9a825,color:#000
	class CookieBanner,CookiesInformation,CookiesSelection,CookiesTable,DialogBox,NotificationBar,RatingPicker,SyAlert cat8
	classDef cat9 fill:#efebe9,stroke:#4e342e,color:#000
	class ErrorPage,MaintenancePage,NotFoundPage,StatusPage,DeclarationAccessibilityPage cat9
	classDef deprecated stroke:#b00020,stroke-width:2px,stroke-dasharray:6 4
	class Captcha,SyInputSelect,PaginatedTable deprecated
```

**Légende** : arête pleine = import + template · pointillée = import seul · épaisse = template seul. Couleurs = catégories du sommaire (détail des arêtes dans les diagrammes par catégorie). Encadrement rouge pointillé = composant déprécié.

## Structure

```mermaid
classDiagram
	class FooterBar {
		«Structure»
		+vuetifyOptions? ComponentsProps
		+a11yCompliance? string
		+linkItems? LinkItem null
		+items? LinkItem null
		+sitemapRoute? RouteLocationRaw
		+helpRoute? RouteLocationRaw
		+cguRoute? RouteLocationRaw
		+cookiesRoute? RouteLocationRaw
		+legalNoticeRoute? RouteLocationRaw
		+a11yStatementRoute? RouteLocationRaw
		+hideSitemapLink? boolean
		+hideHelpLink? boolean
		+hideCguLink? boolean
		+hideCookiesLink? boolean
		+hideLegalNoticeLink? boolean
		+hideA11yLink? boolean
		+version? string undefined
		+hideLogo? boolean
		+hideSocialMediaLinks? boolean
		+socialMediaLinks? SocialMediaLink
		+light? boolean
		+backOffice? boolean
		+backOfficeText? string
	}
	class HeaderBar {
		«Structure»
		+sticky? boolean
		+hideWhenDown? boolean
		+homeLink?
		+width? string number
		+homeAriaLabel? string
		+serviceTitle? string
		+serviceSubtitle? string
		+headingLevelTitle? 1 2 3 4 5 6
	}
	class HeaderBurgerMenu {
		«Structure»
		+modelValue~model~ boolean
		+innerTag? string
	}
	class HeaderMenuItem {
		«Structure»
		+tag? string
		+disabled? boolean
	}
	class HeaderMenuSection {
		«Structure»
		+title? string
		+innerTag? string
		+tag? string
		+titleTag? string
		+showTitle? boolean
	}
	class HeaderSubMenu {
		«Structure»
		+innerTag? string
		+tag? string
	}
	class HeaderLogo {
		«Structure»
		+logoAlt string
		+serviceTitle? string
		+serviceSubtitle? string
		+homeLink?
		+headingLevelTitle? 1 2 3 4 5 6
	}
	class HeaderMenuBtn {
		«Structure»
		+modelValue~model~ boolean
	}
	class HeaderLoading {
		«Structure»
		+width? string
		+height? string
		+statusMessageId? string
		+standalone? boolean
		+ariaLabel? string
	}
	class HeaderToolbar {
		«Structure»
		+leftMenu? PropType MenuItem
		+currentPageIndex? number
		+rightMenu? PropType MenuItem
		+itemsSelectMenu? PropType SelectItem
		+ariaLeftLabel? string
		+ariaRightLabel? string
		+newWindowText? string
	}
	class SubHeader {
		«Structure»
		+vuetifyOptions? ComponentsProps
		+maxWidth? NumberOrNumberString
		+minWidth? NumberOrNumberString
		+width? NumberOrNumberString
		+hideBackBtn? boolean
		+backBtnText? string
		+backBtnAccessibleName? string
		+titleText? string
		+titleAccessibleName? string
		+subTitleText? string
		+subTitleAccessibleName? string
		+dataListGroupItems? DataListGroupItems undefined
		+loading? boolean
		+renderFixedHeight? boolean
		+headingLevel? 1 2 3 4 5 6
		+dataListTitleLevel? 1 2 3 4 5 6
	}
	class SyHeading {
		«Structure»
		+level? 1 2 3 4 5 6
	}
	HeaderBar o-- HeaderLogo : import + template
	HeaderBurgerMenu o-- HeaderMenuBtn : import + template
	HeaderLogo o-- SyHeading : import + template
	SubHeader o-- HeaderLoading : import + template
	SubHeader o-- SyHeading : import + template
```

### Signatures des props

#### FooterBar

| Prop | Type | Requis | Défaut |
|---|---|---|---|
| vuetifyOptions | ComponentsProps | non | pas de défaut |
| a11yCompliance | string | non | 'non-compliant' |
| linkItems | LinkItem[] \| null | non | null |
| items | LinkItem[] \| null | non | null |
| sitemapRoute | RouteLocationRaw | non | () => ({ name: 'sitemap' }) |
| helpRoute | RouteLocationRaw | non | () => ({ name: 'help' }) |
| cguRoute | RouteLocationRaw | non | () => ({ name: 'cgu' }) |
| cookiesRoute | RouteLocationRaw | non | () => ({ name: 'cookies' }) |
| legalNoticeRoute | RouteLocationRaw | non | () => ({ name: 'legalNotice' }) |
| a11yStatementRoute | RouteLocationRaw | non | () => ({ name: 'a11yStatement' }) |
| hideSitemapLink | boolean | non | false |
| hideHelpLink | boolean | non | false |
| hideCguLink | boolean | non | false |
| hideCookiesLink | boolean | non | false |
| hideLegalNoticeLink | boolean | non | false |
| hideA11yLink | boolean | non | false |
| version | string \| undefined | non | undefined |
| hideLogo | boolean | non | false |
| hideSocialMediaLinks | boolean | non | false |
| socialMediaLinks | SocialMediaLink[] | non | () => defaultSocialMediaLinks as SocialMediaLink[] |
| light | boolean | non | false |
| backOffice | boolean | non | false |
| backOfficeText | string | non | undefined |

#### HeaderBar

| Prop | Type | Requis | Défaut |
|---|---|---|---|
| sticky | boolean | non | true |
| hideWhenDown | boolean | non | false |
| homeLink | { 'aria-label'?: string 'to'?: RouteLocationRaw 'href'?: string } | non | undefined |
| width | string \| number | non | '1712px' |
| homeAriaLabel | string | non | locales.homeAriaLabel |
| serviceTitle | string | non | undefined |
| serviceSubtitle | string | non | undefined |
| headingLevelTitle | 1 \| 2 \| 3 \| 4 \| 5 \| 6 | non | 1 |

#### HeaderBurgerMenu

| Prop | Type | Requis | Défaut |
|---|---|---|---|
| v-model:modelValue | boolean | non | false |
| innerTag | string | non | 'ul' |

#### HeaderMenuItem

| Prop | Type | Requis | Défaut |
|---|---|---|---|
| tag | string | non | 'li' |
| disabled | boolean | non | false |

#### HeaderMenuSection

| Prop | Type | Requis | Défaut |
|---|---|---|---|
| title | string | non | undefined |
| innerTag | string | non | 'ul' |
| tag | string | non | 'li' |
| titleTag | string | non | 'h2' |
| showTitle | boolean | non | true |

#### HeaderSubMenu

| Prop | Type | Requis | Défaut |
|---|---|---|---|
| innerTag | string | non | 'ul' |
| tag | string | non | 'div' |

#### HeaderLogo

| Prop | Type | Requis | Défaut |
|---|---|---|---|
| logoAlt | string | oui | pas de défaut |
| serviceTitle | string | non | undefined |
| serviceSubtitle | string | non | undefined |
| homeLink | { 'to'?: RouteLocationRaw 'href'?: string 'aria-label'?: string } | non | () => ({ href: '/', }) |
| headingLevelTitle | 1 \| 2 \| 3 \| 4 \| 5 \| 6 | non | 1 |

#### HeaderMenuBtn

| Prop | Type | Requis | Défaut |
|---|---|---|---|
| v-model:modelValue | boolean | non | pas de défaut |

#### HeaderLoading

| Prop | Type | Requis | Défaut |
|---|---|---|---|
| width | string | non | '100px' |
| height | string | non | '1rem' |
| statusMessageId | string | non | undefined |
| standalone | boolean | non | false |
| ariaLabel | string | non | 'Chargement en cours...' |

#### HeaderToolbar

| Prop | Type | Requis | Défaut |
|---|---|---|---|
| leftMenu | PropType<MenuItem[]> | non | () => [ { title: 'Assuré', href: 'https://www.ameli.fr/assu… |
| currentPageIndex | number | non | null |
| rightMenu | PropType<MenuItem[]> | non | () => [ { title: 'Qui sommes-nous ?', href: 'https://www.as… |
| itemsSelectMenu | PropType<SelectItem[]> | non | () => [ { text: 'Chirurgien-dentiste', value: 'Chirurgien-d… |
| ariaLeftLabel | string | non | 'Choix du public' |
| ariaRightLabel | string | non | 'Menu institutionnel' |
| newWindowText | string | non | locales.newWindowText |

#### SubHeader

| Prop | Type | Requis | Défaut |
|---|---|---|---|
| vuetifyOptions | ComponentsProps | non | pas de défaut |
| maxWidth | NumberOrNumberString | non | pas de défaut |
| minWidth | NumberOrNumberString | non | pas de défaut |
| width | NumberOrNumberString | non | pas de défaut |
| hideBackBtn | boolean | non | false |
| backBtnText | string | non | locales.backBtnText |
| backBtnAccessibleName | string | non | undefined |
| titleText | string | non | undefined |
| titleAccessibleName | string | non | undefined |
| subTitleText | string | non | undefined |
| subTitleAccessibleName | string | non | undefined |
| dataListGroupItems | DataListGroupItems \| undefined | non | undefined |
| loading | boolean | non | false |
| renderFixedHeight | boolean | non | false |
| headingLevel | 1 \| 2 \| 3 \| 4 \| 5 \| 6 | non | 1 |
| dataListTitleLevel | 1 \| 2 \| 3 \| 4 \| 5 \| 6 | non | undefined |

#### SyHeading

| Prop | Type | Requis | Défaut |
|---|---|---|---|
| level | 1 \| 2 \| 3 \| 4 \| 5 \| 6 | non | 2 |


## Layout

```mermaid
classDiagram
	class PageContainer {
		«Layout»
		+size? xl lg md sm xs
		+spacing? xl lg md sm xs
		+color? string
		+uniqueId? string
		+role? AriaRole
		+ariaLabelledby? string
		+alignCenter? boolean
	}
	class PageLayout {
		«Layout»
		+headerInfos? PageLayoutHeaderInfos
		+footerInfos? PageLayoutFooterInfos
		+mainId? string
		+contentColor? string
		+hideSkipLink? boolean
		+locales?
	}
	class ToolbarContainer {
		«Layout»
	}
```

### Signatures des props

#### PageContainer

| Prop | Type | Requis | Défaut |
|---|---|---|---|
| size | 'xl' \| 'lg' \| 'md' \| 'sm' \| 'xs' | non | undefined |
| spacing | 'xl' \| 'lg' \| 'md' \| 'sm' \| 'xs' | non | undefined |
| color | string | non | 'transparent' |
| uniqueId | string | non | undefined |
| role | AriaRole | non | undefined |
| ariaLabelledby | string | non | undefined |
| alignCenter | boolean | non | false |

#### PageLayout

| Prop | Type | Requis | Défaut |
|---|---|---|---|
| headerInfos | PageLayoutHeaderInfos | non | undefined |
| footerInfos | PageLayoutFooterInfos | non | undefined |
| mainId | string | non | 'main' |
| contentColor | string | non | 'transparent' |
| hideSkipLink | boolean | non | false |
| locales | DeepPartial<typeof defaultLocales> | non | () => ({}) |

#### ToolbarContainer

_Aucune prop détectée._


## Navigation

```mermaid
classDiagram
	class ContextualMenu {
		«Navigation»
		+modelValue~model~ string null
		+ariaLabel string
		+items MenuItem
	}
	class SyPagination {
		«Navigation»
		+modelValue number
		+pages? number
		+visible? number
		+label? string
		+ariaControls? string
		+buttonMode? boolean
		+headingLevel? 1 2 3 4 5 6
	}
	class SyTabs {
		«Navigation»
		+items TabItem
		+modelValue? number string
		+confirmTabChange? boolean
		+confirmationMessage? string
		+lazy? boolean
		+locales?
		+vuetifyOptions?
	}
	class ExternalLinks {
		«Navigation»
		+vuetifyOptions? ComponentsProps
		+items Array text string href string
		+position?
		+btnText? string
		+nudgeTop? number string
		+nudgeBottom? number string
		+fixed? boolean
		+ariaLabel? string
		+newWindowText? string
	}
	class HeaderNavigationBar {
		«Navigation»
		+burgerMenu~model~ boolean
		+vuetifyOptions? ComponentsProps
		+homeAriaLabel? string
		+serviceTitle? string
		+serviceSubtitle? string
		+homeLink?
		+sticky? boolean
		+hideWhenDown? boolean
		+maxHorizontalMenuItems? number
		+items? NavigationItem
		+confirmTabChange? boolean
		+confirmationMessage? string boolean
		+width? string
		+headingLevelTitle? 1 2 3 4 5 6
	}
	class SkipLink {
		«Navigation»
		+label? string
		+skipLinks? SkipLinkItem
		+target? string
		+locales?
	}
	class SocialMediaLinks {
		«Navigation»
		+links? PropType SocialMediaLink
		+headingLevel? number
		+useNativeHeading? boolean
		+dark? boolean
	}
	class SyBtnMenu {
		«Navigation»
		+modelValue? Object ou String ou null
		+menuItems? PropType Item
		+label? string
		+required? boolean
		+menuId? string
		+textKey? string
		+valueKey? string
		+iconKey? string
		+primaryInfo? string
		+secondaryInfo? string
		+hideIcon? boolean
		+hideLogoutBtn? boolean
		+isMobileView? boolean
		+iconOnly? boolean
		+showIdentityInList? boolean
		+options? object
	}
	class SyNavList {
		«Navigation»
		+items SyNavListItem
		+label? string
		+iconColor? string
		+width? number string
		+actionsVisibility? SyNavListActionsVisibility
		+flat? boolean
		+locales? Partial SyNavListLocales
	}
	HeaderNavigationBar o-- SyTabs : import + template
```

### Signatures des props

#### ContextualMenu

| Prop | Type | Requis | Défaut |
|---|---|---|---|
| v-model:modelValue | string \| null | non | pas de défaut |
| ariaLabel | string | oui | pas de défaut |
| items | MenuItem[] | oui | pas de défaut |

#### SyPagination

| Prop | Type | Requis | Défaut |
|---|---|---|---|
| modelValue | number | oui | pas de défaut |
| pages | number | non | undefined |
| visible | number | non | undefined |
| label | string | non | undefined |
| ariaControls | string | non | undefined |
| buttonMode | boolean | non | false |
| headingLevel | 1 \| 2 \| 3 \| 4 \| 5 \| 6 | non | 2 |

#### SyTabs

| Prop | Type | Requis | Défaut |
|---|---|---|---|
| items | TabItem[] | oui | pas de défaut |
| modelValue | number \| string | non | undefined |
| confirmTabChange | boolean | non | false |
| confirmationMessage | string | non | 'Voulez-vous vraiment changer d\'onglet ?' |
| lazy | boolean | non | false |
| locales | DeepPartial<typeof defaultLocales> | non | () => ({}) |
| vuetifyOptions | { sheet?: { theme?: string dense?: boolean color?: string } tabs?: { height?: string show… | non | () => ({}) |

#### ExternalLinks

| Prop | Type | Requis | Défaut |
|---|---|---|---|
| vuetifyOptions | ComponentsProps | non | pas de défaut |
| items | Array<{ text: string href: string }> | oui | pas de défaut |
| position | 'top right' \| 'top left' \| 'bottom right' \| 'bottom left' | non | 'top left' |
| btnText | string | non | locales.btnText |
| nudgeTop | number \| string | non | 0 |
| nudgeBottom | number \| string | non | 0 |
| fixed | boolean | non | false |
| ariaLabel | string | non | locales.ariaLabel |
| newWindowText | string | non | locales.newWindowText |

#### HeaderNavigationBar

| Prop | Type | Requis | Défaut |
|---|---|---|---|
| v-model:burgerMenu | boolean | non | false |
| vuetifyOptions | ComponentsProps | non | pas de défaut |
| homeAriaLabel | string | non | undefined |
| serviceTitle | string | non | undefined |
| serviceSubtitle | string | non | undefined |
| homeLink | { ariaLabel?: string to?: RouteLocationRaw href?: string } | non | undefined |
| sticky | boolean | non | true |
| hideWhenDown | boolean | non | false |
| maxHorizontalMenuItems | number | non | 6 |
| items | NavigationItem[] | non | undefined |
| confirmTabChange | boolean | non | false |
| confirmationMessage | string \| boolean | non | undefined |
| width | string | non | '1712px' |
| headingLevelTitle | 1 \| 2 \| 3 \| 4 \| 5 \| 6 | non | 1 |

#### SkipLink

| Prop | Type | Requis | Défaut |
|---|---|---|---|
| label | string | non | undefined |
| skipLinks | SkipLinkItem[] | non | () => [] |
| target | string | non | '#main' |
| locales | DeepPartial<typeof defaultLocales> | non | () => ({}) |

#### SocialMediaLinks

| Prop | Type | Requis | Défaut |
|---|---|---|---|
| links | PropType<SocialMediaLink[]> | non | null |
| headingLevel | number | non | 6 |
| useNativeHeading | boolean | non | true |
| dark | boolean | non | false |

#### SyBtnMenu

| Prop | Type | Requis | Défaut |
|---|---|---|---|
| modelValue | Object ou String ou null | non | null |
| menuItems | PropType<Item[]> | non | () => [] |
| label | string | non | 'Menu utilisateur' |
| required | boolean | non | false |
| menuId | string | non | 'custom-btn-select-menu' |
| textKey | string | non | 'text' |
| valueKey | string | non | 'value' |
| iconKey | string | non | 'icon' |
| primaryInfo | string | non | 'Information principale' |
| secondaryInfo | string | non | undefined |
| hideIcon | boolean | non | false |
| hideLogoutBtn | boolean | non | false |
| isMobileView | boolean | non | false |
| iconOnly | boolean | non | false |
| showIdentityInList | boolean | non | false |
| options | object | non | () => ({ menu: {}, btn: {}, list: {} }) |

#### SyNavList

| Prop | Type | Requis | Défaut |
|---|---|---|---|
| items | SyNavListItem[] | oui | pas de défaut |
| label | string | non | undefined |
| iconColor | string | non | 'primary' |
| width | number \| string | non | undefined |
| actionsVisibility | SyNavListActionsVisibility | non | 'hover' |
| flat | boolean | non | false |
| locales | Partial<SyNavListLocales> | non | () => ({}) |


## Boutons

```mermaid
classDiagram
	class BackBtn {
		«Boutons»
		+hideBackIcon? boolean
		+dark? boolean
		+color? string
		+backgroundColor? string
		+locales?
	}
	class BackToTopBtn {
		«Boutons»
		+threshold? number
		+nudgeRight? string number
		+nudgeBottom? string number
		+target? string
		+vuetifyOptions? ComponentsProps
	}
	class CopyBtn {
		«Boutons»
		+vuetifyOptions? ComponentsProps
		+ariaLabel? string
		+ariaOwns? string
		+textToCopy? string string
		+hideTooltip? boolean
		+tooltipDuration? number
		+separatorsToRemove? string string
	}
	class DownloadBtn {
		«Boutons»
		+filePromise Promise AxiosResponse Blob
		+fallbackFilename? string
		+backgroundColor? string
		+dark? boolean
		+locales?
		+vuetifyOptions? ComponentsProps
	}
	class FranceConnectBtn {
		«Boutons»
		+href string
		+isConnectPlus? boolean
		+dark? boolean
	}
	class LangBtn {
		«Boutons»
		+vuetifyOptions? ComponentsProps
		+modelValue? string
		+hideDownArrow? boolean
		+ariaLabel? string
		+availableLanguages? string AllLanguagesChar
	}
	class UserMenuBtn {
		«Boutons»
		+modelValue~model~ MenuItem null
		+vuetifyOptions? ComponentsProps
		+menuItems? MenuItem
		+additionalInformation? string
		+fullName? string
		+hideLogoutBtn? boolean
		+isMobileView? boolean
		+hideUserIcon? boolean
		+logoutText? string
	}
```

### Signatures des props

#### BackBtn

| Prop | Type | Requis | Défaut |
|---|---|---|---|
| hideBackIcon | boolean | non | pas de défaut |
| dark | boolean | non | pas de défaut |
| color | string | non | undefined |
| backgroundColor | string | non | 'white' |
| locales | DeepPartial<typeof defaultLocales> | non | () => ({}) |

#### BackToTopBtn

| Prop | Type | Requis | Défaut |
|---|---|---|---|
| threshold | number | non | 120 |
| nudgeRight | string \| number | non | '16px' |
| nudgeBottom | string \| number | non | '16px' |
| target | string | non | undefined |
| vuetifyOptions | ComponentsProps | non | pas de défaut |

#### CopyBtn

| Prop | Type | Requis | Défaut |
|---|---|---|---|
| vuetifyOptions | ComponentsProps | non | pas de défaut |
| ariaLabel | string | non | 'bouton de copie' |
| ariaOwns | string | non | 'copy-btn' |
| textToCopy | (() => string) \| string | non | '' |
| hideTooltip | boolean | non | false |
| tooltipDuration | number | non | 5000 |
| separatorsToRemove | string \| string[] | non | undefined |

#### DownloadBtn

| Prop | Type | Requis | Défaut |
|---|---|---|---|
| filePromise | () => Promise<AxiosResponse<Blob>> | oui | pas de défaut |
| fallbackFilename | string | non | undefined |
| backgroundColor | string | non | 'white' |
| dark | boolean | non | false |
| locales | DeepPartial<typeof defaultLocales> | non | () => ({}) |
| vuetifyOptions | ComponentsProps | non | pas de défaut |

#### FranceConnectBtn

| Prop | Type | Requis | Défaut |
|---|---|---|---|
| href | string | oui | pas de défaut |
| isConnectPlus | boolean | non | false |
| dark | boolean | non | false |

#### LangBtn

| Prop | Type | Requis | Défaut |
|---|---|---|---|
| vuetifyOptions | ComponentsProps | non | pas de défaut |
| modelValue | string | non | 'fr' |
| hideDownArrow | boolean | non | false |
| ariaLabel | string | non | locales.label |
| availableLanguages | string[] \| AllLanguagesChar | non | () => ['fr', 'en'] |

#### UserMenuBtn

| Prop | Type | Requis | Défaut |
|---|---|---|---|
| v-model:modelValue | MenuItem \| null | non | null |
| vuetifyOptions | ComponentsProps | non | pas de défaut |
| menuItems | MenuItem[] | non | () => [] |
| additionalInformation | string | non | 'Information supplémentaire' |
| fullName | string | non | 'Prénom Nom' |
| hideLogoutBtn | boolean | non | false |
| isMobileView | boolean | non | false |
| hideUserIcon | boolean | non | false |
| logoutText | string | non | 'Se déconnecter' |


## Formulaires

```mermaid
classDiagram
	class DatePicker {
		«Formulaires»
		+useCombinedMode? boolean
		+autoClamp? boolean
		+bgColor? string
		+birthDate? boolean
		+clearable? boolean
		+customRules? DatePickerRule
		+customSuccessRules? DatePickerRule
		+customWarningRules? DatePickerRule
		+dateFormatReturn? string
		+density? default comfortable compact
		+disableErrorHandling? boolean
		+disabled? boolean
		+errorMessages? string null
		+hasError? boolean
		+hasSuccess? boolean
		+hasWarning? boolean
		+displayAppendIcon? boolean
		+displayAsterisk? boolean
		+displayHolidayDays? boolean
		+displayIcon? boolean
		+displayPrependIcon? boolean
		+displayRange? boolean
		+displayTodayButton? boolean
		+displayWeekendDays? boolean
		+format? string
		+headingLevel? 1 2 3 4 5 6
		+helpText? string
		+hideDetails? boolean auto
		+hint? string
		+isBirthDate? boolean
		+isOutlined? boolean
		+isValidateOnBlur? boolean
		+label? string
		+maxErrors? number
		+modelValue? DateInput
		+noCalendar? boolean
		+noIcon? boolean
		+period? max? string min? string
		+persistentHint? boolean
		+placeholder? string
		+readonly? boolean
		+required? boolean
		+rules? VuetifyValidationRule
		+showSuccessMessages? boolean
		+successMessages? string null
		+showWeekNumber? boolean
		+textFieldActivator? boolean
		+title? string false
		+useVuetifyValidation? boolean
		+validateWithReturnFormat? boolean
		+warningMessages? string null
		+width? string
	}
	class Captcha {
		«Formulaires (déprécié)»
		+customRules? SyValidationRule
		+customSuccessRules? SyValidationRule
		+customWarningRules? SyValidationRule
		+disableErrorHandling? boolean
		+disabled? boolean
		+errorMessages? string null
		+hasError? boolean
		+hasSuccess? boolean
		+hasWarning? boolean
		+isValidateOnBlur? boolean
		+label? string
		+maxErrors? number
		+modelValue?
		+readonly? boolean
		+required? boolean
		+rules? VuetifyValidationRule
		+showSuccessMessages? boolean
		+successMessages? string null
		+useVuetifyValidation? boolean
		+validateOn? ValidateOn
		+warningMessages? string null
		+urlCreate string
		+urlGetImage string
		+urlGetAudio string
		+type? CaptchaType
		+tagTitle? string
		+helpDesk? string false
		+isClearable? boolean
		+locale? string
		+locales?
	}
	class SelectBtnField {
		«Formulaires»
		+modelValue? SelectBtnValue
		+items? SelectBtnItem
		+label? string
		+ariaLabelledby? string undefined
		+multiple? boolean
		+inline? boolean
		+helpText? string
		+hideDetails? boolean
		+locales?
		+customRules? SyValidationRule
		+customSuccessRules? SyValidationRule
		+customWarningRules? SyValidationRule
		+disableErrorHandling? boolean
		+disabled? boolean
		+errorMessages? string null
		+hasError? boolean
		+hasSuccess? boolean
		+hasWarning? boolean
		+isValidateOnBlur? boolean
		+maxErrors? number
		+readonly? boolean
		+required? boolean
		+rules? VuetifyValidationRule
		+showSuccessMessages? boolean
		+successMessages? string null
		+useVuetifyValidation? boolean
		+validateOn? ValidateOn
		+warningMessages? string null
	}
	class SyInputSelect {
		«Formulaires (déprécié)»
		+vuetifyOptions? ComponentsProps
		+modelValue?
		+items? Record string unknown string
		+textKey? string
		+valueKey? string
		+label? string
		+outlined? boolean
		+required? boolean
		+errorMessages? string string
		+isHeaderToolbar? boolean
		+displayAsterisk? boolean
		+readonly? boolean
		+disabled? boolean
		+clearable? boolean
		+customRules? ValidationRule
		+disableErrorHandling? boolean
		+bgColor? string
		+locales?
	}
	class SySelect {
		«Formulaires»
		+modelValue?
		+items?
		+label? string
		+menuId? string
		+outlined? boolean
		+variantStyle? VariantStyle
		+color? ColorType
		+textKey? string
		+plainTextKey? string
		+valueKey? string
		+displayAsterisk? boolean
		+returnObject? boolean
		+density? default comfortable compact
		+bgColor? string
		+clearable? boolean
		+hideDetails? boolean
		+width? string
		+multiple? boolean
		+defaultOptionValue? string number boolean null
		+chips? boolean
		+helpText? string
		+allowHtml? boolean
		+autocomplete? on off string
		+prependIcon? IconType
		+appendIcon? IconType
		+prependTooltip? string
		+appendTooltip? string
		+tooltipLocation? top bottom start end
		+noIcon? boolean
		+disableClickButton? boolean
		+locales?
		+customRules? SyValidationRule
		+customSuccessRules? SyValidationRule
		+customWarningRules? SyValidationRule
		+disableErrorHandling? boolean
		+disabled? boolean
		+errorMessages? string null
		+hasError? boolean
		+hasSuccess? boolean
		+hasWarning? boolean
		+isValidateOnBlur? boolean
		+maxErrors? number
		+readonly? boolean
		+required? boolean
		+rules? VuetifyValidationRule
		+showSuccessMessages? boolean
		+successMessages? string null
		+useVuetifyValidation? boolean
		+validateOn? ValidateOn
		+warningMessages? string null
	}
	class SyAutocomplete {
		«Formulaires»
		+bgColor? string
		+chips? boolean
		+clearable? boolean
		+debounce? number
		+density?
		+displayAsterisk? boolean
		+filter? boolean
		+hideDetails? boolean
		+hideNoData? boolean
		+items? ItemType
		+label? string
		+loading? boolean
		+menuId? string
		+modelValue? SelectValue SelectArray
		+multiple? boolean
		+noDataText? string
		+placeholder? string
		+plainTextKey? string
		+helpText? string
		+returnObject? boolean
		+selectionText? selected SelectArray string
		+textKey? string
		+valueKey? string
		+locales?
		+customRules? SyValidationRule
		+customSuccessRules? SyValidationRule
		+customWarningRules? SyValidationRule
		+disableErrorHandling? boolean
		+disabled? boolean
		+errorMessages? string null
		+hasError? boolean
		+hasSuccess? boolean
		+hasWarning? boolean
		+isValidateOnBlur? boolean
		+maxErrors? number
		+readonly? boolean
		+required? boolean
		+rules? VuetifyValidationRule
		+showSuccessMessages? boolean
		+successMessages? string null
		+useVuetifyValidation? boolean
		+validateOn? ValidateOn
		+warningMessages? string null
	}
	class SyCheckbox {
		«Formulaires»
		+modelValue? boolean unknown null
		+indeterminate? boolean
		+label? string
		+helpText? string
		+ariaLabel? string
		+ariaLabelledby? string
		+ariaDescribedby? string
		+title? string
		+color? string
		+hideDetails? boolean auto
		+density? default comfortable compact
		+id? string
		+name? string
		+value?
		+trueValue?
		+falseValue?
		+multiple? boolean
		+controlsIds? never
		+cycleIndeterminate? boolean
		+displayAsterisk? boolean
		+decorative? boolean
		+locales? DeepPartial typeof locales
		+customRules? SyValidationRule
		+customSuccessRules? SyValidationRule
		+customWarningRules? SyValidationRule
		+disableErrorHandling? boolean
		+disabled? boolean
		+errorMessages? string null
		+hasError? boolean
		+hasSuccess? boolean
		+hasWarning? boolean
		+isValidateOnBlur? boolean
		+maxErrors? number
		+readonly? boolean
		+required? boolean
		+rules? VuetifyValidationRule
		+showSuccessMessages? boolean
		+successMessages? string null
		+useVuetifyValidation? boolean
		+validateOn? ValidateOn
		+warningMessages? string null
	}
	class SyCheckBoxGroup {
		«Formulaires»
		+ariaLabel? string
		+ariaLabelledby? string
		+color? string
		+density? default comfortable compact
		+displayAsterisk? boolean
		+helpText? string
		+hideDetails? boolean auto
		+id? string
		+label? string
		+modelValue?
		+multiple? boolean
		+name? string
		+options? Option
		+title? string
		+locales? DeepPartial typeof locales
		+customRules? SyValidationRule
		+customSuccessRules? SyValidationRule
		+customWarningRules? SyValidationRule
		+disableErrorHandling? boolean
		+disabled? boolean
		+errorMessages? string null
		+hasError? boolean
		+hasSuccess? boolean
		+hasWarning? boolean
		+isValidateOnBlur? boolean
		+maxErrors? number
		+readonly? boolean
		+required? boolean
		+rules? VuetifyValidationRule
		+showSuccessMessages? boolean
		+successMessages? string null
		+useVuetifyValidation? boolean
		+validateOn? ValidateOn
		+warningMessages? string null
	}
	class SyForm {
		«Formulaires»
		+modelValue~model~ boolean null
		+validateOnSubmit? boolean
	}
	class SyRadioGroup {
		«Formulaires»
		+ariaLabel? string
		+ariaLabelledby? string
		+color? string
		+density? default comfortable compact
		+displayAsterisk? boolean
		+helpText? string
		+hideDetails? boolean auto
		+id? string
		+label? string
		+modelValue?
		+name? string
		+options?
		+title? string
		+locales?
		+customRules? SyValidationRule
		+customSuccessRules? SyValidationRule
		+customWarningRules? SyValidationRule
		+disableErrorHandling? boolean
		+disabled? boolean
		+errorMessages? string null
		+hasError? boolean
		+hasSuccess? boolean
		+hasWarning? boolean
		+isValidateOnBlur? boolean
		+maxErrors? number
		+readonly? boolean
		+required? boolean
		+rules? VuetifyValidationRule
		+showSuccessMessages? boolean
		+successMessages? string null
		+useVuetifyValidation? boolean
		+validateOn? ValidateOn
		+warningMessages? string null
	}
	class SyTextField {
		«Formulaires»
		+modelValue?
		+prependIcon? IconType
		+appendIcon? IconType
		+prependInnerIcon? IconType
		+appendInnerIcon? IconType
		+prependTooltip? string
		+appendTooltip? string
		+tooltipLocation? top bottom start end
		+variantStyle? VariantStyle
		+color? ColorType
		+isClearable? boolean
		+showDivider? boolean
		+label? string
		+readonly? boolean
		+isActive? boolean
		+baseColor? string
		+bgColor? string
		+centerAffix? boolean
		+counter? string number boolean
		+counterValue?
		+density? default comfortable compact
		+isDirty? boolean
		+disabled? boolean
		+isFlat? boolean
		+isFocused? boolean
		+areSpinButtonsHidden? boolean
		+hint? string
		+id? string
		+loading? string boolean
		+maxWidth? string number
		+messages? string string
		+minWidth? string number
		+name? string
		+displayPersistentClear? boolean
		+displayPersistentCounter? boolean
		+displayPersistentHint? boolean
		+displayPersistentPlaceholder? boolean
		+placeholder? string
		+prefix? string
		+isReversed? boolean
		+role? string
		+rounded? string number boolean
		+isOnSingleLine? boolean
		+suffix? string
		+theme? string
		+isTiled? boolean
		+type? string
		+width? string number
		+displayAsterisk? boolean
		+noIcon? boolean
		+disableClickButton? boolean
		+allowIconButtonWhenReadonly? boolean
		+autocomplete? string
		+helpText? string
		+maxlength? string number
		+title? string false
		+hideDetails? boolean auto
		+locales? DeepPartial SyTextFieldLocales
		+customRules? SyValidationRule
		+customSuccessRules? SyValidationRule
		+customWarningRules? SyValidationRule
		+disableErrorHandling? boolean
		+errorMessages? string null
		+hasError? boolean
		+hasSuccess? boolean
		+hasWarning? boolean
		+isValidateOnBlur? boolean
		+maxErrors? number
		+required? boolean
		+rules? VuetifyValidationRule
		+showSuccessMessages? boolean
		+successMessages? string null
		+useVuetifyValidation? boolean
		+validateOn? ValidateOn
		+warningMessages? string null
	}
	class DiacriticPicker {
		«Formulaires»
		+modelValue? string
		+btnTitle? string
		+diacritics? string
		+inputAriaLabel? string
		+vuetifyOptions? ComponentsProps
	}
	class FileUpload {
		«Formulaires»
		+modelValue File
		+disabled? boolean
		+multiple? boolean
		+fileSizeMax? number
		+fileSizeUnits? Array string
		+allowedExtensions? Array string
		+locales?
		+maxWidth? NumberOrNumberString
		+minWidth? NumberOrNumberString
		+width? NumberOrNumberString
	}
	class LunarCalendar {
		«Formulaires»
		+modelValue~model~ string
		+label? string
		+placeholder? string
		+isClearable? boolean
		+displayPrependIcon? boolean
		+displayAppendIcon? boolean
		+minYear? number
		+maxYear? number
		+helpText? string
		+noIcon? boolean
		+displayAsterisk? boolean
		+prependTooltip? string
		+appendTooltip? string
		+tooltipLocation? top bottom start end
		+variantStyle? VariantStyle
		+color? ColorType
		+density? DensityType
		+loading? boolean string
		+hint? string
		+bgColor? string
		+baseColor? string
		+counter? string number boolean
		+id? string
		+name? string
		+autocomplete? string
		+disabled? boolean
		+readonly? boolean
		+required? boolean
		+hideDetails? boolean auto
		+locales? DeepPartial typeof locales
		+customRules? SyValidationRule
		+customSuccessRules? SyValidationRule
		+customWarningRules? SyValidationRule
		+disableErrorHandling? boolean
		+errorMessages? string null
		+hasError? boolean
		+hasSuccess? boolean
		+hasWarning? boolean
		+isValidateOnBlur? boolean
		+maxErrors? number
		+rules? VuetifyValidationRule
		+showSuccessMessages? boolean
		+successMessages? string null
		+useVuetifyValidation? boolean
		+validateOn? ValidateOn
		+warningMessages? string null
	}
	class MonthPicker {
		«Formulaires»
		+label string
		+density? default comfortable compact
		+hint? string false
		+helpText? string
		+placeholder? string
		+disabled? boolean
		+readonly? boolean
		+clearable? boolean
		+customRules? SyValidationRule
		+customSuccessRules? SyValidationRule
		+customWarningRules? SyValidationRule
		+disableErrorHandling? boolean
		+errorMessages? string null
		+hasError? boolean
		+hasSuccess? boolean
		+hasWarning? boolean
		+isValidateOnBlur? boolean
		+maxErrors? number
		+modelValue?
		+required? boolean
		+rules? VuetifyValidationRule
		+showSuccessMessages? boolean
		+successMessages? string null
		+useVuetifyValidation? boolean
		+validateOn? ValidateOn
		+warningMessages? string null
		+minYear? number
		+maxYear? number
		+yearsOrder? asc desc
		+initialView? months years
		+locales?
		+displayAsterisk? boolean
	}
	class NirField {
		«Formulaires»
		+modelValue? string undefined null
		+label? string
		+numberLabel? string
		+keyLabel? string
		+displayKey? boolean
		+helpText? string
		+nirTooltip? string
		+keyTooltip? string
		+nirTooltipPosition? prepend append
		+keyTooltipPosition? prepend append
		+displayAsterisk? boolean
		+width? string
		+bgColor? string
		+density? default comfortable compact
		+hideDetails? boolean auto
		+hideSpinButtons? boolean
		+placeholder? string
		+variant?
		+clearable? boolean
		+counter? boolean number string
		+numberHint? string
		+keyHint? string
		+persistentHint? boolean
		+persistentPlaceholder? boolean
		+disableErrorHandling? boolean
		+nirType? simple complexe
		+withoutFieldset? boolean
		+customLocale?
		+customKeyRules? SyValidationRule
		+customKeyWarningRules? SyValidationRule
		+customNumberRules? SyValidationRule
		+customNumberWarningRules? SyValidationRule
		+customRulesPrecedence? boolean
		+disabled? boolean
		+errorMessages? string null
		+hasError? boolean
		+hasSuccess? boolean
		+hasWarning? boolean
		+isValidateOnBlur? boolean
		+keyRules? VuetifyValidationRule
		+maxErrors? number
		+numberRules? VuetifyValidationRule
		+readonly? boolean
		+required? boolean
		+showSuccessMessages? boolean
		+successMessages? string null
		+useVuetifyValidation? boolean
		+warningMessages? string null
		+validateOn? ValidateOn undefined
	}
	class PasswordField {
		«Formulaires»
		+modelValue? string null
		+variantStyle? outlined underlined
		+color? ColorType
		+label string
		+clearable? boolean
		+placeholder? string
		+displayAsterisk? boolean
		+bgColor? string
		+autocompleteType? current password new password
		+helpText? string
		+hideDetails? boolean
		+locales? DeepPartial typeof locales
		+vuetifyOptions? ComponentsProps
		+customRules? SyValidationRule
		+customSuccessRules? SyValidationRule
		+customWarningRules? SyValidationRule
		+disableErrorHandling? boolean
		+disabled? boolean
		+errorMessages? string null
		+hasError? boolean
		+hasSuccess? boolean
		+hasWarning? boolean
		+isValidateOnBlur? boolean
		+maxErrors? number
		+readonly? boolean
		+required? boolean
		+rules? VuetifyValidationRule
		+showSuccessMessages? boolean
		+successMessages? string null
		+useVuetifyValidation? boolean
		+validateOn? ValidateOn
		+warningMessages? string null
	}
	class PeriodField {
		«Formulaires»
		+bgColor? string
		+customFromRules? ValidationRule
		+customFromWarningRules? ValidationRule
		+customRules? ValidationRule
		+customToRules? ValidationRule
		+customToWarningRules? ValidationRule
		+customWarningRules? ValidationRule
		+dateFormatReturn? string
		+density? default comfortable compact
		+disableErrorHandling? boolean
		+disabled? boolean
		+displayAppendIcon? boolean
		+displayIcon? boolean
		+format? string
		+headingLevel? 1 2 3 4 5 6
		+hideDetails? boolean auto
		+isOutlined? boolean
		+modelValue? PeriodValue
		+noCalendar? boolean
		+noIcon? boolean
		+placeholderFrom? string
		+placeholderTo? string
		+readonly? boolean
		+required? boolean
		+showSuccessMessages? boolean
		+showWeekNumber? boolean
		+locales?
	}
	class PhoneField {
		«Formulaires»
		+customRules? SyValidationRule
		+customSuccessRules? SyValidationRule
		+customWarningRules? SyValidationRule
		+disableErrorHandling? boolean
		+disabled? boolean
		+errorMessages? string null
		+hasError? boolean
		+hasSuccess? boolean
		+hasWarning? boolean
		+isValidateOnBlur? boolean
		+label? string
		+maxErrors? number
		+modelValue?
		+readonly? boolean
		+required? boolean
		+rules? VuetifyValidationRule
		+showSuccessMessages? boolean
		+successMessages? string null
		+useVuetifyValidation? boolean
		+validateOn? ValidateOn
		+warningMessages? string null
		+isClearable? boolean
		+dialCodeModel? string Indicatif
		+outlined? boolean
		+withCountryCode? boolean
		+displayFormat? DisplayFormat
		+customIndicatifs? Indicatif
		+useCustomIndicatifsOnly? boolean
		+displayAsterisk? boolean
		+bgColor? string
		+helpText? string
		+hideDetails? boolean
		+autocompleteCountryCode? string
		+autocompletePhone? string
		+withoutFieldset? boolean
		+locales?
	}
	class RangeField {
		«Formulaires»
		+modelValue~model~ number number
		+vuetifyOptions? ComponentsProps
		+min? number
		+max? number
		+step? number
		+bgColor? string
		+fieldsetLabel? string false
		+thumbMinLabel? string
		+thumbMaxLabel? string
		+textFieldMinLabel? string
		+textFieldMaxLabel? string
	}
	class SearchListField {
		«Formulaires»
		+modelValue?
		+items? PropType SearchListItem
		+outlined? boolean
		+bgColor? string
		+returnObject? boolean
		+label string
		+listLabel? string
		+locales?
	}
	class SyTextArea {
		«Formulaires»
		+uniqueId? string
		+counter? boolean number string
		+modelValue? string
		+trim? boolean
		+replaceTabs? number
		+maxLines? number
		+autoWrap? number
		+normalize? boolean
		+variant? VTextarea variant
		+color? string
		+label string
		+bgColor? string
		+clearable? boolean
		+helpText? string
		+hideDetails? boolean
		+displayAsterisk? boolean
		+locales?
		+customRules? SyValidationRule
		+customSuccessRules? SyValidationRule
		+customWarningRules? SyValidationRule
		+disableErrorHandling? boolean
		+disabled? boolean
		+errorMessages? string null
		+hasError? boolean
		+hasSuccess? boolean
		+hasWarning? boolean
		+isValidateOnBlur? boolean
		+maxErrors? number
		+readonly? boolean
		+required? boolean
		+rules? VuetifyValidationRule
		+showSuccessMessages? boolean
		+successMessages? string null
		+useVuetifyValidation? boolean
		+validateOn? ValidateOn
		+warningMessages? string null
	}
	class UploadWorkflow {
		«Formulaires»
		+modelValue~model~ SelectedFile
		+maxWidth? NumberOrNumberString
		+minWidth? NumberOrNumberString
		+width? NumberOrNumberString
		+vuetifyOptions? ComponentsProps
		+uploadList? UploadItem
		+sectionTitle? string
		+showFilePreview? boolean
		+readonlyPreview? boolean
		+infoText? string
		+headingLevel? 1 2 3 4 5 6
		+locales?
	}
	class DateTextInput {
		«Formulaires»
		+calendarActivator? boolean
		+disableClickButton? boolean
		+externalErrorMessages? string
		+validateOnModelChange? boolean
		+modelValue? DateInput
		+customRules? DatePickerRule
		+customSuccessRules? DatePickerRule
		+customWarningRules? DatePickerRule
		+disableErrorHandling? boolean
		+disabled? boolean
		+errorMessages? string null
		+hasError? boolean
		+hasSuccess? boolean
		+hasWarning? boolean
		+isValidateOnBlur? boolean
		+label? string
		+maxErrors? number
		+readonly? boolean
		+required? boolean
		+rules? VuetifyValidationRule
		+showSuccessMessages? boolean
		+successMessages? string null
		+useVuetifyValidation? boolean
		+warningMessages? string null
		+density? default comfortable compact
		+persistentHint? boolean
		+hideDetails? boolean auto
		+hint? string
		+clearable? boolean
		+bgColor? string
		+placeholder? string
		+title? string false
		+autoClamp? boolean
		+birthDate? boolean
		+dateFormatReturn? string
		+displayAppendIcon? boolean
		+displayIcon? boolean
		+displayPrependIcon? boolean
		+displayRange? boolean
		+format? string
		+helpText? string
		+isBirthDate? boolean
		+isOutlined? boolean
		+noIcon? boolean
		+validateWithReturnFormat? boolean
	}
	class ComplexDatePicker {
		«Formulaires»
		+autoClamp? boolean
		+bgColor? string
		+birthDate? boolean
		+clearable? boolean
		+customRules? DatePickerRule
		+customSuccessRules? DatePickerRule
		+customWarningRules? DatePickerRule
		+dateFormatReturn? string
		+density? default comfortable compact
		+disableErrorHandling? boolean
		+disabled? boolean
		+errorMessages? string null
		+hasError? boolean
		+hasSuccess? boolean
		+hasWarning? boolean
		+displayAppendIcon? boolean
		+displayAsterisk? boolean
		+displayHolidayDays? boolean
		+displayIcon? boolean
		+displayPrependIcon? boolean
		+displayRange? boolean
		+displayTodayButton? boolean
		+displayWeekendDays? boolean
		+format? string
		+headingLevel? 1 2 3 4 5 6
		+helpText? string
		+hideDetails? boolean auto
		+hint? string
		+isBirthDate? boolean
		+isOutlined? boolean
		+isValidateOnBlur? boolean
		+label? string
		+maxErrors? number
		+modelValue? DateInput
		+noCalendar? boolean
		+noIcon? boolean
		+period? max? string min? string
		+persistentHint? boolean
		+placeholder? string
		+readonly? boolean
		+required? boolean
		+rules? VuetifyValidationRule
		+showSuccessMessages? boolean
		+successMessages? string null
		+showWeekNumber? boolean
		+textFieldActivator? boolean
		+title? string false
		+useVuetifyValidation? boolean
		+validateWithReturnFormat? boolean
		+warningMessages? string null
		+width? string
	}
	DatePicker o-- SyTextField : import seul
	DatePicker o-- ComplexDatePicker : import seul
	DatePicker o-- DateTextInput : import + template
	DatePicker o-- SyForm : import + template
	Captcha o-- SyTextField : import + template
	SySelect o-- SyCheckbox : import seul
	SyAutocomplete o-- SyCheckbox : import seul
	SyAutocomplete o-- SyTextField : import + template
	SyCheckBoxGroup o-- SyCheckbox : import + template
	SyForm o-- SyCheckbox : import + template
	SyForm o-- SyTextField : import + template
	SyForm o-- SyTextArea : import + template
	SyForm o-- SyCheckBoxGroup : import + template
	SyForm o-- SyRadioGroup : import + template
	SyForm o-- SySelect : import + template
	SyForm o-- SyAutocomplete : import + template
	SyForm o-- SelectBtnField : import + template
	SyForm o-- NirField : import + template
	SyForm o-- PasswordField : import + template
	SyForm o-- PhoneField : import + template
	SyForm o-- MonthPicker : import + template
	SyForm o-- LunarCalendar : import + template
	LunarCalendar o-- SyTextField : import + template
	MonthPicker o-- SyTextField : import + template
	NirField o-- SyTextField : import + template
	PasswordField o-- SyTextField : import + template
	PeriodField o-- DatePicker : import + template
	PhoneField o-- SySelect : import + template
	PhoneField o-- SyTextField : import + template
	PhoneField o-- SyForm : import + template
	RangeField o-- SyTextField : import + template
	SearchListField o-- SyTextField : template seul
	UploadWorkflow o-- SySelect : import seul
	UploadWorkflow o-- FileUpload : import + template
	DateTextInput o-- SyTextField : import + template
	DateTextInput o-- DatePicker : import seul
	ComplexDatePicker o-- DateTextInput : import + template
	ComplexDatePicker o-- DatePicker : import seul
```

### Signatures des props

#### DatePicker

| Prop | Type | Requis | Défaut |
|---|---|---|---|
| useCombinedMode | boolean | non | false |
| autoClamp | boolean | non | pas de défaut |
| bgColor | string | non | pas de défaut |
| birthDate | boolean | non | pas de défaut |
| clearable | boolean | non | pas de défaut |
| customRules | DatePickerRule[] | non | pas de défaut |
| customSuccessRules | DatePickerRule[] | non | pas de défaut |
| customWarningRules | DatePickerRule[] | non | pas de défaut |
| dateFormatReturn | string | non | pas de défaut |
| density | 'default' \| 'comfortable' \| 'compact' | non | pas de défaut |
| disableErrorHandling | boolean | non | pas de défaut |
| disabled | boolean | non | pas de défaut |
| errorMessages | string[] \| null | non | pas de défaut |
| hasError | boolean | non | pas de défaut |
| hasSuccess | boolean | non | pas de défaut |
| hasWarning | boolean | non | pas de défaut |
| displayAppendIcon | boolean | non | pas de défaut |
| displayAsterisk | boolean | non | pas de défaut |
| displayHolidayDays | boolean | non | pas de défaut |
| displayIcon | boolean | non | pas de défaut |
| displayPrependIcon | boolean | non | pas de défaut |
| displayRange | boolean | non | pas de défaut |
| displayTodayButton | boolean | non | pas de défaut |
| displayWeekendDays | boolean | non | pas de défaut |
| format | string | non | pas de défaut |
| headingLevel | 1 \| 2 \| 3 \| 4 \| 5 \| 6 | non | pas de défaut |
| helpText | string | non | pas de défaut |
| hideDetails | boolean \| 'auto' | non | pas de défaut |
| hint | string | non | pas de défaut |
| isBirthDate | boolean | non | pas de défaut |
| isOutlined | boolean | non | pas de défaut |
| isValidateOnBlur | boolean | non | pas de défaut |
| label | string | non | pas de défaut |
| maxErrors | number | non | pas de défaut |
| modelValue | DateInput | non | pas de défaut |
| noCalendar | boolean | non | pas de défaut |
| noIcon | boolean | non | pas de défaut |
| period | { max?: string min?: string } | non | pas de défaut |
| persistentHint | boolean | non | pas de défaut |
| placeholder | string | non | pas de défaut |
| readonly | boolean | non | pas de défaut |
| required | boolean | non | pas de défaut |
| rules | VuetifyValidationRule[] | non | pas de défaut |
| showSuccessMessages | boolean | non | pas de défaut |
| successMessages | string[] \| null | non | pas de défaut |
| showWeekNumber | boolean | non | pas de défaut |
| textFieldActivator | boolean | non | pas de défaut |
| title | string \| false | non | pas de défaut |
| useVuetifyValidation | boolean | non | pas de défaut |
| validateWithReturnFormat | boolean | non | pas de défaut |
| warningMessages | string[] \| null | non | pas de défaut |
| width | string | non | pas de défaut |

#### Captcha *(déprécié)*

| Prop | Type | Requis | Défaut |
|---|---|---|---|
| customRules | SyValidationRule[] | non | pas de défaut |
| customSuccessRules | SyValidationRule[] | non | pas de défaut |
| customWarningRules | SyValidationRule[] | non | pas de défaut |
| disableErrorHandling | boolean | non | pas de défaut |
| disabled | boolean | non | pas de défaut |
| errorMessages | string[] \| null | non | pas de défaut |
| hasError | boolean | non | pas de défaut |
| hasSuccess | boolean | non | pas de défaut |
| hasWarning | boolean | non | pas de défaut |
| isValidateOnBlur | boolean | non | pas de défaut |
| label | string | non | pas de défaut |
| maxErrors | number | non | pas de défaut |
| modelValue | - | non | undefined |
| readonly | boolean | non | pas de défaut |
| required | boolean | non | true |
| rules | VuetifyValidationRule[] | non | pas de défaut |
| showSuccessMessages | boolean | non | pas de défaut |
| successMessages | string[] \| null | non | pas de défaut |
| useVuetifyValidation | boolean | non | pas de défaut |
| validateOn | ValidateOn ⚠ | non | pas de défaut |
| warningMessages | string[] \| null | non | pas de défaut |
| urlCreate | string | oui | pas de défaut |
| urlGetImage | string | oui | pas de défaut |
| urlGetAudio | string | oui | pas de défaut |
| type | CaptchaType | non | 'image' |
| tagTitle | string | non | 'h3' |
| helpDesk | string \| false | non | '3648' |
| isClearable | boolean | non | false |
| locale | string | non | () => (typeof navigator !== 'undefined' ? navigator.languag… |
| locales | DeepPartial<typeof defaultLocales> | non | () => ({}) |

#### SelectBtnField

| Prop | Type | Requis | Défaut |
|---|---|---|---|
| modelValue | SelectBtnValue | non | null |
| items | SelectBtnItem[] | non | () => [] |
| label | string | non | undefined |
| ariaLabelledby | string \| undefined | non | undefined |
| multiple | boolean | non | false |
| inline | boolean | non | false |
| helpText | string | non | undefined |
| hideDetails | boolean | non | false |
| locales | DeepPartial<typeof defaultLocales> | non | () => ({}) |
| customRules | SyValidationRule[] | non | pas de défaut |
| customSuccessRules | SyValidationRule[] | non | pas de défaut |
| customWarningRules | SyValidationRule[] | non | pas de défaut |
| disableErrorHandling | boolean | non | pas de défaut |
| disabled | boolean | non | pas de défaut |
| errorMessages | string[] \| null | non | pas de défaut |
| hasError | boolean | non | pas de défaut |
| hasSuccess | boolean | non | pas de défaut |
| hasWarning | boolean | non | pas de défaut |
| isValidateOnBlur | boolean | non | false |
| maxErrors | number | non | pas de défaut |
| readonly | boolean | non | pas de défaut |
| required | boolean | non | pas de défaut |
| rules | VuetifyValidationRule[] | non | pas de défaut |
| showSuccessMessages | boolean | non | pas de défaut |
| successMessages | string[] \| null | non | pas de défaut |
| useVuetifyValidation | boolean | non | pas de défaut |
| validateOn | ValidateOn ⚠ | non | pas de défaut |
| warningMessages | string[] \| null | non | pas de défaut |

#### SyInputSelect *(déprécié → SySelect)*

| Prop | Type | Requis | Défaut |
|---|---|---|---|
| vuetifyOptions | ComponentsProps | non | pas de défaut |
| modelValue | Record<string, unknown> \| string \| null | non | null |
| items | Record<string, unknown>[] \| string[] | non | () => [] |
| textKey | string | non | 'text' |
| valueKey | string | non | 'value' |
| label | string | non | 'Sélectionnez une option' |
| outlined | boolean | non | true |
| required | boolean | non | false |
| errorMessages | string \| string[] | non | () => [] |
| isHeaderToolbar | boolean | non | false |
| displayAsterisk | boolean | non | false |
| readonly | boolean | non | false |
| disabled | boolean | non | false |
| clearable | boolean | non | false |
| customRules | ValidationRule[] ⚠ | non | () => [] |
| disableErrorHandling | boolean | non | false |
| bgColor | string | non | 'white' |
| locales | DeepPartial<typeof defaultLocales> | non | () => ({}) |

#### SySelect

| Prop | Type | Requis | Défaut |
|---|---|---|---|
| modelValue | Record<string, unknown> \| string \| number \| boolean \| null \| SelectItemArrayType | non | null |
| items | Array<ItemType \| string \| number \| boolean> | non | () => [] |
| label | string | non | 'Sélectionnez une option' |
| menuId | string | non | 'sy-select-menu' |
| outlined | boolean | non | true |
| variantStyle | VariantStyle | non | undefined |
| color | ColorType | non | 'primary' |
| textKey | string | non | 'text' |
| plainTextKey | string | non | '' |
| valueKey | string | non | 'value' |
| displayAsterisk | boolean | non | false |
| returnObject | boolean | non | false |
| density | 'default' \| 'comfortable' \| 'compact' | non | 'default' |
| bgColor | string | non | 'white' |
| clearable | boolean | non | false |
| hideDetails | boolean | non | false |
| width | string | non | 'undefined' |
| multiple | boolean | non | false |
| defaultOptionValue | string \| number \| boolean \| null | non | undefined |
| chips | boolean | non | false |
| helpText | string | non | '' |
| allowHtml | boolean | non | false |
| autocomplete | 'on' \| 'off' \| string | non | 'on' |
| prependIcon | IconType | non | undefined |
| appendIcon | IconType | non | undefined |
| prependTooltip | string | non | undefined |
| appendTooltip | string | non | undefined |
| tooltipLocation | 'top' \| 'bottom' \| 'start' \| 'end' | non | 'top' |
| noIcon | boolean | non | false |
| disableClickButton | boolean | non | true |
| locales | DeepPartial<typeof defaultLocales> | non | () => ({}) |
| customRules | SyValidationRule[] | non | pas de défaut |
| customSuccessRules | SyValidationRule[] | non | pas de défaut |
| customWarningRules | SyValidationRule[] | non | pas de défaut |
| disableErrorHandling | boolean | non | pas de défaut |
| disabled | boolean | non | pas de défaut |
| errorMessages | string[] \| null | non | pas de défaut |
| hasError | boolean | non | pas de défaut |
| hasSuccess | boolean | non | pas de défaut |
| hasWarning | boolean | non | pas de défaut |
| isValidateOnBlur | boolean | non | pas de défaut |
| maxErrors | number | non | pas de défaut |
| readonly | boolean | non | pas de défaut |
| required | boolean | non | pas de défaut |
| rules | VuetifyValidationRule[] | non | pas de défaut |
| showSuccessMessages | boolean | non | pas de défaut |
| successMessages | string[] \| null | non | pas de défaut |
| useVuetifyValidation | boolean | non | pas de défaut |
| validateOn | ValidateOn ⚠ | non | pas de défaut |
| warningMessages | string[] \| null | non | pas de défaut |

#### SyAutocomplete

| Prop | Type | Requis | Défaut |
|---|---|---|---|
| bgColor | string | non | 'white' |
| chips | boolean | non | false |
| clearable | boolean | non | false |
| debounce | number | non | 200 |
| density | 'default' \| 'comfortable' \| 'compact' \| undefined | non | 'default' |
| displayAsterisk | boolean | non | false |
| filter | boolean | non | true |
| hideDetails | boolean | non | false |
| hideNoData | boolean | non | false |
| items | ItemType[] | non | () => [] |
| label | string | non | 'Rechercher' |
| loading | boolean | non | false |
| menuId | string | non | 'sy-autocomplete-menu' |
| modelValue | SelectValue \| SelectArray | non | null |
| multiple | boolean | non | false |
| noDataText | string | non | undefined |
| placeholder | string | non | '' |
| plainTextKey | string | non | '' |
| helpText | string | non | '' |
| returnObject | boolean | non | false |
| selectionText | (selected: SelectArray) => string | non | undefined |
| textKey | string | non | 'text' |
| valueKey | string | non | 'value' |
| locales | DeepPartial<typeof defaultLocales> | non | () => ({}) |
| customRules | SyValidationRule[] | non | pas de défaut |
| customSuccessRules | SyValidationRule[] | non | pas de défaut |
| customWarningRules | SyValidationRule[] | non | pas de défaut |
| disableErrorHandling | boolean | non | pas de défaut |
| disabled | boolean | non | pas de défaut |
| errorMessages | string[] \| null | non | pas de défaut |
| hasError | boolean | non | pas de défaut |
| hasSuccess | boolean | non | pas de défaut |
| hasWarning | boolean | non | pas de défaut |
| isValidateOnBlur | boolean | non | false |
| maxErrors | number | non | pas de défaut |
| readonly | boolean | non | pas de défaut |
| required | boolean | non | pas de défaut |
| rules | VuetifyValidationRule[] | non | pas de défaut |
| showSuccessMessages | boolean | non | pas de défaut |
| successMessages | string[] \| null | non | pas de défaut |
| useVuetifyValidation | boolean | non | pas de défaut |
| validateOn | ValidateOn ⚠ | non | pas de défaut |
| warningMessages | string[] \| null | non | pas de défaut |

#### SyCheckbox

| Prop | Type | Requis | Défaut |
|---|---|---|---|
| modelValue | boolean \| unknown[] \| null | non | false |
| indeterminate | boolean | non | false |
| label | string | non | undefined |
| helpText | string | non | '' |
| ariaLabel | string | non | undefined |
| ariaLabelledby | string | non | undefined |
| ariaDescribedby | string | non | undefined |
| title | string | non | undefined |
| color | string | non | 'primary' |
| hideDetails | boolean \| 'auto' | non | 'auto' |
| density | 'default' \| 'comfortable' \| 'compact' | non | 'default' |
| id | string | non | undefined |
| name | string | non | undefined |
| value | - | non | undefined |
| trueValue | - | non | undefined |
| falseValue | - | non | undefined |
| multiple | boolean | non | undefined |
| controlsIds | never | non | pas de défaut |
| cycleIndeterminate | boolean | non | false |
| displayAsterisk | boolean | non | false |
| decorative | boolean | non | false |
| locales | DeepPartial<typeof locales> | non | () => ({}) |
| customRules | SyValidationRule[] | non | pas de défaut |
| customSuccessRules | SyValidationRule[] | non | pas de défaut |
| customWarningRules | SyValidationRule[] | non | pas de défaut |
| disableErrorHandling | boolean | non | pas de défaut |
| disabled | boolean | non | pas de défaut |
| errorMessages | string[] \| null | non | pas de défaut |
| hasError | boolean | non | pas de défaut |
| hasSuccess | boolean | non | pas de défaut |
| hasWarning | boolean | non | pas de défaut |
| isValidateOnBlur | boolean | non | false |
| maxErrors | number | non | pas de défaut |
| readonly | boolean | non | pas de défaut |
| required | boolean | non | pas de défaut |
| rules | VuetifyValidationRule[] | non | pas de défaut |
| showSuccessMessages | boolean | non | pas de défaut |
| successMessages | string[] \| null | non | pas de défaut |
| useVuetifyValidation | boolean | non | pas de défaut |
| validateOn | ValidateOn ⚠ | non | pas de défaut |
| warningMessages | string[] \| null | non | pas de défaut |

#### SyCheckBoxGroup

| Prop | Type | Requis | Défaut |
|---|---|---|---|
| ariaLabel | string | non | undefined |
| ariaLabelledby | string | non | undefined |
| color | string | non | 'primary' |
| density | 'default' \| 'comfortable' \| 'compact' | non | 'default' |
| displayAsterisk | boolean | non | false |
| helpText | string | non | '' |
| hideDetails | boolean \| 'auto' | non | 'auto' |
| id | string | non | undefined |
| label | string | non | undefined |
| modelValue | (string \| number \| boolean) \| (string \| number \| boolean)[] \| null | non | null |
| multiple | boolean | non | false |
| name | string | non | undefined |
| options | Option[] | non | () => [] |
| title | string | non | undefined |
| locales | DeepPartial<typeof locales> | non | () => ({}) |
| customRules | SyValidationRule[] | non | pas de défaut |
| customSuccessRules | SyValidationRule[] | non | pas de défaut |
| customWarningRules | SyValidationRule[] | non | pas de défaut |
| disableErrorHandling | boolean | non | pas de défaut |
| disabled | boolean | non | pas de défaut |
| errorMessages | string[] \| null | non | pas de défaut |
| hasError | boolean | non | pas de défaut |
| hasSuccess | boolean | non | pas de défaut |
| hasWarning | boolean | non | pas de défaut |
| isValidateOnBlur | boolean | non | false |
| maxErrors | number | non | pas de défaut |
| readonly | boolean | non | pas de défaut |
| required | boolean | non | pas de défaut |
| rules | VuetifyValidationRule[] | non | pas de défaut |
| showSuccessMessages | boolean | non | pas de défaut |
| successMessages | string[] \| null | non | pas de défaut |
| useVuetifyValidation | boolean | non | pas de défaut |
| validateOn | ValidateOn ⚠ | non | pas de défaut |
| warningMessages | string[] \| null | non | pas de défaut |

#### SyForm

| Prop | Type | Requis | Défaut |
|---|---|---|---|
| v-model:modelValue | boolean \| null | non | null |
| validateOnSubmit | boolean | non | true |

#### SyRadioGroup

| Prop | Type | Requis | Défaut |
|---|---|---|---|
| ariaLabel | string | non | undefined |
| ariaLabelledby | string | non | undefined |
| color | string | non | 'primary' |
| density | 'default' \| 'comfortable' \| 'compact' | non | 'default' |
| displayAsterisk | boolean | non | false |
| helpText | string | non | '' |
| hideDetails | boolean \| 'auto' | non | 'auto' |
| id | string | non | undefined |
| label | string | non | undefined |
| modelValue | string \| number \| symbol \| boolean \| null | non | null |
| name | string | non | undefined |
| options | Array<{ label: string, value: string \| number \| symbol \| boolean }> | non | () => [] |
| title | string | non | undefined |
| locales | DeepPartial<typeof defaultLocales> | non | () => ({}) |
| customRules | SyValidationRule[] | non | pas de défaut |
| customSuccessRules | SyValidationRule[] | non | pas de défaut |
| customWarningRules | SyValidationRule[] | non | pas de défaut |
| disableErrorHandling | boolean | non | pas de défaut |
| disabled | boolean | non | pas de défaut |
| errorMessages | string[] \| null | non | pas de défaut |
| hasError | boolean | non | pas de défaut |
| hasSuccess | boolean | non | pas de défaut |
| hasWarning | boolean | non | pas de défaut |
| isValidateOnBlur | boolean | non | false |
| maxErrors | number | non | pas de défaut |
| readonly | boolean | non | pas de défaut |
| required | boolean | non | pas de défaut |
| rules | VuetifyValidationRule[] | non | pas de défaut |
| showSuccessMessages | boolean | non | pas de défaut |
| successMessages | string[] \| null | non | pas de défaut |
| useVuetifyValidation | boolean | non | pas de défaut |
| validateOn | ValidateOn ⚠ | non | pas de défaut |
| warningMessages | string[] \| null | non | pas de défaut |

#### SyTextField

| Prop | Type | Requis | Défaut |
|---|---|---|---|
| modelValue | string \| number \| null \| undefined \| string[] | non | undefined |
| prependIcon | IconType | non | undefined |
| appendIcon | IconType | non | undefined |
| prependInnerIcon | IconType | non | undefined |
| appendInnerIcon | IconType | non | undefined |
| prependTooltip | string | non | undefined |
| appendTooltip | string | non | undefined |
| tooltipLocation | 'top' \| 'bottom' \| 'start' \| 'end' | non | 'top' |
| variantStyle | VariantStyle | non | 'outlined' |
| color | ColorType | non | 'primary' |
| isClearable | boolean | non | false |
| showDivider | boolean | non | pas de défaut |
| label | string | non | '' |
| readonly | boolean | non | pas de défaut |
| isActive | boolean | non | false |
| baseColor | string | non | undefined |
| bgColor | string | non | 'white' |
| centerAffix | boolean | non | undefined |
| counter | string \| number \| boolean | non | false |
| counterValue | number \| ((value: string \| number \| null \| undefined \| string[]) => number) | non | undefined |
| density | 'default' \| 'comfortable' \| 'compact' | non | 'default' |
| isDirty | boolean | non | false |
| disabled | boolean | non | pas de défaut |
| isFlat | boolean | non | false |
| isFocused | boolean | non | false |
| areSpinButtonsHidden | boolean | non | false |
| hint | string | non | undefined |
| id | string | non | undefined |
| loading | string \| boolean | non | false |
| maxWidth | string \| number | non | undefined |
| messages | string \| string[] | non | undefined |
| minWidth | string \| number | non | undefined |
| name | string | non | undefined |
| displayPersistentClear | boolean | non | false |
| displayPersistentCounter | boolean | non | false |
| displayPersistentHint | boolean | non | false |
| displayPersistentPlaceholder | boolean | non | false |
| placeholder | string | non | undefined |
| prefix | string | non | undefined |
| isReversed | boolean | non | false |
| role | string | non | undefined |
| rounded | string \| number \| boolean | non | undefined |
| isOnSingleLine | boolean | non | false |
| suffix | string | non | undefined |
| theme | string | non | undefined |
| isTiled | boolean | non | false |
| type | string | non | 'text' |
| width | string \| number | non | undefined |
| displayAsterisk | boolean | non | false |
| noIcon | boolean | non | false |
| disableClickButton | boolean | non | true |
| allowIconButtonWhenReadonly | boolean | non | false |
| autocomplete | string | non | 'off' |
| helpText | string | non | '' |
| maxlength | string \| number | non | undefined |
| title | string \| false | non | undefined |
| hideDetails | boolean \| 'auto' | non | false |
| locales | DeepPartial<SyTextFieldLocales> | non | () => ({}) |
| customRules | SyValidationRule[] | non | pas de défaut |
| customSuccessRules | SyValidationRule[] | non | pas de défaut |
| customWarningRules | SyValidationRule[] | non | pas de défaut |
| disableErrorHandling | boolean | non | pas de défaut |
| errorMessages | string[] \| null | non | pas de défaut |
| hasError | boolean | non | pas de défaut |
| hasSuccess | boolean | non | pas de défaut |
| hasWarning | boolean | non | pas de défaut |
| isValidateOnBlur | boolean | non | pas de défaut |
| maxErrors | number | non | pas de défaut |
| required | boolean | non | pas de défaut |
| rules | VuetifyValidationRule[] | non | pas de défaut |
| showSuccessMessages | boolean | non | pas de défaut |
| successMessages | string[] \| null | non | pas de défaut |
| useVuetifyValidation | boolean | non | pas de défaut |
| validateOn | ValidateOn ⚠ | non | pas de défaut |
| warningMessages | string[] \| null | non | pas de défaut |

#### DiacriticPicker

| Prop | Type | Requis | Défaut |
|---|---|---|---|
| modelValue | string | non | '' |
| btnTitle | string | non | 'éÉ' |
| diacritics | string[] | non | () => [ 'é', 'è', 'ê', 'ë', 'à', 'â', 'ä', 'æ', 'î', 'ï', '… |
| inputAriaLabel | string | non | locales.inputAriaLabel |
| vuetifyOptions | ComponentsProps | non | pas de défaut |

#### FileUpload

| Prop | Type | Requis | Défaut |
|---|---|---|---|
| modelValue | File[] | oui | pas de défaut |
| disabled | boolean | non | false |
| multiple | boolean | non | false |
| fileSizeMax | number | non | 10_485_760 |
| fileSizeUnits | Array<string> | non | undefined |
| allowedExtensions | Array<string> | non | () => ['pdf', 'jpg', 'jpeg', 'png'] |
| locales | DeepPartial<typeof defaultLocales> | non | () => ({}) |
| maxWidth | NumberOrNumberString | non | pas de défaut |
| minWidth | NumberOrNumberString | non | pas de défaut |
| width | NumberOrNumberString | non | pas de défaut |

#### LunarCalendar

| Prop | Type | Requis | Défaut |
|---|---|---|---|
| v-model:modelValue | string | non | pas de défaut |
| label | string | non | '' |
| placeholder | string | non | undefined |
| isClearable | boolean | non | false |
| displayPrependIcon | boolean | non | true |
| displayAppendIcon | boolean | non | false |
| minYear | number | non | undefined |
| maxYear | number | non | undefined |
| helpText | string | non | '' |
| noIcon | boolean | non | false |
| displayAsterisk | boolean | non | false |
| prependTooltip | string | non | undefined |
| appendTooltip | string | non | undefined |
| tooltipLocation | 'top' \| 'bottom' \| 'start' \| 'end' | non | 'top' |
| variantStyle | VariantStyle | non | 'outlined' |
| color | ColorType | non | 'primary' |
| density | DensityType | non | 'default' |
| loading | boolean \| string | non | false |
| hint | string | non | undefined |
| bgColor | string | non | 'white' |
| baseColor | string | non | undefined |
| counter | string \| number \| boolean | non | false |
| id | string | non | undefined |
| name | string | non | undefined |
| autocomplete | string | non | 'off' |
| disabled | boolean | non | pas de défaut |
| readonly | boolean | non | pas de défaut |
| required | boolean | non | pas de défaut |
| hideDetails | boolean \| 'auto' | non | false |
| locales | DeepPartial<typeof locales> | non | () => ({}) |
| customRules | SyValidationRule[] | non | pas de défaut |
| customSuccessRules | SyValidationRule[] | non | pas de défaut |
| customWarningRules | SyValidationRule[] | non | pas de défaut |
| disableErrorHandling | boolean | non | pas de défaut |
| errorMessages | string[] \| null | non | pas de défaut |
| hasError | boolean | non | pas de défaut |
| hasSuccess | boolean | non | pas de défaut |
| hasWarning | boolean | non | pas de défaut |
| isValidateOnBlur | boolean | non | pas de défaut |
| maxErrors | number | non | pas de défaut |
| rules | VuetifyValidationRule[] | non | pas de défaut |
| showSuccessMessages | boolean | non | pas de défaut |
| successMessages | string[] \| null | non | pas de défaut |
| useVuetifyValidation | boolean | non | pas de défaut |
| validateOn | ValidateOn ⚠ | non | pas de défaut |
| warningMessages | string[] \| null | non | pas de défaut |

#### MonthPicker

| Prop | Type | Requis | Défaut |
|---|---|---|---|
| label | string | oui | pas de défaut |
| density | 'default' \| 'comfortable' \| 'compact' | non | pas de défaut |
| hint | string \| false | non | pas de défaut |
| helpText | string | non | 'Format MM/AAAA' |
| placeholder | string | non | pas de défaut |
| disabled | boolean | non | false |
| readonly | boolean | non | false |
| clearable | boolean | non | pas de défaut |
| customRules | SyValidationRule[] | non | pas de défaut |
| customSuccessRules | SyValidationRule[] | non | pas de défaut |
| customWarningRules | SyValidationRule[] | non | pas de défaut |
| disableErrorHandling | boolean | non | pas de défaut |
| errorMessages | string[] \| null | non | pas de défaut |
| hasError | boolean | non | pas de défaut |
| hasSuccess | boolean | non | pas de défaut |
| hasWarning | boolean | non | pas de défaut |
| isValidateOnBlur | boolean | non | pas de défaut |
| maxErrors | number | non | pas de défaut |
| modelValue | - | non | undefined |
| required | boolean | non | pas de défaut |
| rules | VuetifyValidationRule[] | non | pas de défaut |
| showSuccessMessages | boolean | non | pas de défaut |
| successMessages | string[] \| null | non | pas de défaut |
| useVuetifyValidation | boolean | non | pas de défaut |
| validateOn | ValidateOn ⚠ | non | pas de défaut |
| warningMessages | string[] \| null | non | pas de défaut |
| minYear | number | non | pas de défaut |
| maxYear | number | non | pas de défaut |
| yearsOrder | 'asc' \| 'desc' | non | pas de défaut |
| initialView | 'months' \| 'years' | non | pas de défaut |
| locales | DeepPartial<typeof defaultLocales> | non | () => ({}) |
| displayAsterisk | boolean | non | false |

#### NirField

| Prop | Type | Requis | Défaut |
|---|---|---|---|
| modelValue | string \| undefined \| null | non | undefined |
| label | string | non | 'Identifiant d\'assuré' |
| numberLabel | string | non | 'Numéro de sécurité sociale' |
| keyLabel | string | non | 'Clé de validation' |
| displayKey | boolean | non | true |
| helpText | string | non | '' |
| nirTooltip | string | non | undefined |
| keyTooltip | string | non | undefined |
| nirTooltipPosition | 'prepend' \| 'append' | non | 'append' |
| keyTooltipPosition | 'prepend' \| 'append' | non | 'append' |
| displayAsterisk | boolean | non | false |
| width | string | non | '100%' |
| bgColor | string | non | 'white' |
| density | 'default' \| 'comfortable' \| 'compact' | non | 'default' |
| hideDetails | boolean \| 'auto' | non | false |
| hideSpinButtons | boolean | non | false |
| placeholder | string | non | undefined |
| variant | 'filled' \| 'outlined' \| 'plain' \| 'underlined' \| 'solo' | non | 'outlined' |
| clearable | boolean | non | false |
| counter | boolean \| number \| string | non | false |
| numberHint | string | non | undefined |
| keyHint | string | non | undefined |
| persistentHint | boolean | non | false |
| persistentPlaceholder | boolean | non | false |
| disableErrorHandling | boolean | non | false |
| nirType | 'simple' \| 'complexe' | non | 'simple' |
| withoutFieldset | boolean | non | false |
| customLocale | Record<keyof typeof locales, string> | non | () => locales |
| customKeyRules | SyValidationRule[] | non | () => [] |
| customKeyWarningRules | SyValidationRule[] | non | () => [] |
| customNumberRules | SyValidationRule[] | non | () => [] |
| customNumberWarningRules | SyValidationRule[] | non | () => [] |
| customRulesPrecedence | boolean | non | false |
| disabled | boolean | non | false |
| errorMessages | string[] \| null | non | null |
| hasError | boolean | non | false |
| hasSuccess | boolean | non | false |
| hasWarning | boolean | non | false |
| isValidateOnBlur | boolean | non | true |
| keyRules | VuetifyValidationRule[] | non | () => [] |
| maxErrors | number | non | 1 |
| numberRules | VuetifyValidationRule[] | non | () => [] |
| readonly | boolean | non | false |
| required | boolean | non | false |
| showSuccessMessages | boolean | non | false |
| successMessages | string[] \| null | non | null |
| useVuetifyValidation | boolean | non | false |
| warningMessages | string[] \| null | non | null |
| validateOn | ValidateOn \| undefined ⚠ | non | undefined |

#### PasswordField

| Prop | Type | Requis | Défaut |
|---|---|---|---|
| modelValue | string \| null | non | null |
| variantStyle | 'outlined' \| 'underlined' | non | 'outlined' |
| color | ColorType | non | 'primary' |
| label | string | oui | pas de défaut |
| clearable | boolean | non | false |
| placeholder | string | non | undefined |
| displayAsterisk | boolean | non | false |
| bgColor | string | non | 'white' |
| autocompleteType | 'current-password' \| 'new-password' | non | 'current-password' |
| helpText | string | non | undefined |
| hideDetails | boolean | non | false |
| locales | DeepPartial<typeof locales> | non | () => ({}) |
| vuetifyOptions | ComponentsProps | non | pas de défaut |
| customRules | SyValidationRule[] | non | pas de défaut |
| customSuccessRules | SyValidationRule[] | non | pas de défaut |
| customWarningRules | SyValidationRule[] | non | pas de défaut |
| disableErrorHandling | boolean | non | pas de défaut |
| disabled | boolean | non | pas de défaut |
| errorMessages | string[] \| null | non | pas de défaut |
| hasError | boolean | non | pas de défaut |
| hasSuccess | boolean | non | pas de défaut |
| hasWarning | boolean | non | pas de défaut |
| isValidateOnBlur | boolean | non | pas de défaut |
| maxErrors | number | non | pas de défaut |
| readonly | boolean | non | pas de défaut |
| required | boolean | non | pas de défaut |
| rules | VuetifyValidationRule[] | non | pas de défaut |
| showSuccessMessages | boolean | non | pas de défaut |
| successMessages | string[] \| null | non | pas de défaut |
| useVuetifyValidation | boolean | non | pas de défaut |
| validateOn | ValidateOn ⚠ | non | pas de défaut |
| warningMessages | string[] \| null | non | pas de défaut |

#### PeriodField

| Prop | Type | Requis | Défaut |
|---|---|---|---|
| bgColor | string | non | 'white' |
| customFromRules | ValidationRule[] ⚠ | non | () => [] |
| customFromWarningRules | ValidationRule[] ⚠ | non | () => [] |
| customRules | ValidationRule[] ⚠ | non | () => [] |
| customToRules | ValidationRule[] ⚠ | non | () => [] |
| customToWarningRules | ValidationRule[] ⚠ | non | () => [] |
| customWarningRules | ValidationRule[] ⚠ | non | () => [] |
| dateFormatReturn | string | non | '' |
| density | 'default' \| 'comfortable' \| 'compact' | non | 'default' |
| disableErrorHandling | boolean | non | false |
| disabled | boolean | non | false |
| displayAppendIcon | boolean | non | false |
| displayIcon | boolean | non | true |
| format | string | non | 'DD/MM/YYYY' |
| headingLevel | 1 \| 2 \| 3 \| 4 \| 5 \| 6 | non | 2 |
| hideDetails | boolean \| 'auto' | non | false |
| isOutlined | boolean | non | true |
| modelValue | PeriodValue | non | () => ({ from: null, to: null }) |
| noCalendar | boolean | non | false |
| noIcon | boolean | non | false |
| placeholderFrom | string | non | 'Début' |
| placeholderTo | string | non | 'Fin' |
| readonly | boolean | non | false |
| required | boolean | non | false |
| showSuccessMessages | boolean | non | false |
| showWeekNumber | boolean | non | false |
| locales | DeepPartial<typeof defaultLocales> | non | () => ({}) |

#### PhoneField

| Prop | Type | Requis | Défaut |
|---|---|---|---|
| customRules | SyValidationRule[] | non | pas de défaut |
| customSuccessRules | SyValidationRule[] | non | pas de défaut |
| customWarningRules | SyValidationRule[] | non | pas de défaut |
| disableErrorHandling | boolean | non | pas de défaut |
| disabled | boolean | non | pas de défaut |
| errorMessages | string[] \| null | non | pas de défaut |
| hasError | boolean | non | pas de défaut |
| hasSuccess | boolean | non | pas de défaut |
| hasWarning | boolean | non | pas de défaut |
| isValidateOnBlur | boolean | non | pas de défaut |
| label | string | non | pas de défaut |
| maxErrors | number | non | pas de défaut |
| modelValue | - | non | '' |
| readonly | boolean | non | pas de défaut |
| required | boolean | non | pas de défaut |
| rules | VuetifyValidationRule[] | non | pas de défaut |
| showSuccessMessages | boolean | non | pas de défaut |
| successMessages | string[] \| null | non | pas de défaut |
| useVuetifyValidation | boolean | non | pas de défaut |
| validateOn | ValidateOn ⚠ | non | pas de défaut |
| warningMessages | string[] \| null | non | pas de défaut |
| isClearable | boolean | non | false |
| dialCodeModel | string \| Indicatif | non | '' |
| outlined | boolean | non | true |
| withCountryCode | boolean | non | false |
| displayFormat | DisplayFormat | non | 'code' |
| customIndicatifs | Indicatif[] | non | () => [] |
| useCustomIndicatifsOnly | boolean | non | false |
| displayAsterisk | boolean | non | true |
| bgColor | string | non | 'white' |
| helpText | string | non | '' |
| hideDetails | boolean | non | pas de défaut |
| autocompleteCountryCode | string | non | 'tel-country-code' |
| autocompletePhone | string | non | 'tel-national' |
| withoutFieldset | boolean | non | false |
| locales | DeepPartial<typeof defaultLocales> | non | () => ({}) |

#### RangeField

| Prop | Type | Requis | Défaut |
|---|---|---|---|
| v-model:modelValue | [number, number] | non | pas de défaut |
| vuetifyOptions | ComponentsProps | non | pas de défaut |
| min | number | non | 0 |
| max | number | non | 100 |
| step | number | non | 1 |
| bgColor | string | non | 'white' |
| fieldsetLabel | string \| false | non | false |
| thumbMinLabel | string | non | locales.minLabel |
| thumbMaxLabel | string | non | locales.maxLabel |
| textFieldMinLabel | string | non | locales.minLabel |
| textFieldMaxLabel | string | non | locales.maxLabel |

#### SearchListField

| Prop | Type | Requis | Défaut |
|---|---|---|---|
| modelValue | PropType<unknown[] \| undefined \| null> | non | () => [] |
| items | PropType<SearchListItem[]> | non | () => [] |
| outlined | boolean | non | true |
| bgColor | string | non | 'white' |
| returnObject | boolean | non | false |
| label | string | oui | pas de défaut |
| listLabel | string | non | undefined |
| locales | PropType<DeepPartial<typeof defaultLocales>> | non | () => ({}) |

#### SyTextArea

| Prop | Type | Requis | Défaut |
|---|---|---|---|
| uniqueId | string | non | undefined |
| counter | boolean \| number \| string | non | false |
| modelValue | string | non | '' |
| trim | boolean | non | false |
| replaceTabs | number | non | undefined |
| maxLines | number | non | undefined |
| autoWrap | number | non | undefined |
| normalize | boolean | non | false |
| variant | VTextarea['variant'] ⚠ | non | 'outlined' |
| color | string | non | 'primary' |
| label | string | oui | pas de défaut |
| bgColor | string | non | 'white' |
| clearable | boolean | non | false |
| helpText | string | non | '' |
| hideDetails | boolean | non | false |
| displayAsterisk | boolean | non | false |
| locales | DeepPartial<typeof defaultLocales> | non | () => ({}) |
| customRules | SyValidationRule[] | non | pas de défaut |
| customSuccessRules | SyValidationRule[] | non | pas de défaut |
| customWarningRules | SyValidationRule[] | non | pas de défaut |
| disableErrorHandling | boolean | non | pas de défaut |
| disabled | boolean | non | pas de défaut |
| errorMessages | string[] \| null | non | pas de défaut |
| hasError | boolean | non | pas de défaut |
| hasSuccess | boolean | non | pas de défaut |
| hasWarning | boolean | non | pas de défaut |
| isValidateOnBlur | boolean | non | pas de défaut |
| maxErrors | number | non | pas de défaut |
| readonly | boolean | non | pas de défaut |
| required | boolean | non | pas de défaut |
| rules | VuetifyValidationRule[] | non | pas de défaut |
| showSuccessMessages | boolean | non | pas de défaut |
| successMessages | string[] \| null | non | pas de défaut |
| useVuetifyValidation | boolean | non | pas de défaut |
| validateOn | ValidateOn ⚠ | non | pas de défaut |
| warningMessages | string[] \| null | non | pas de défaut |

#### UploadWorkflow

| Prop | Type | Requis | Défaut |
|---|---|---|---|
| v-model:modelValue | SelectedFile[] | non | () => [] |
| maxWidth | NumberOrNumberString | non | pas de défaut |
| minWidth | NumberOrNumberString | non | pas de défaut |
| width | NumberOrNumberString | non | pas de défaut |
| vuetifyOptions | ComponentsProps | non | pas de défaut |
| uploadList | UploadItem[] | non | () => [] |
| sectionTitle | string | non | undefined |
| showFilePreview | boolean | non | false |
| readonlyPreview | boolean | non | false |
| infoText | string | non | '' |
| headingLevel | 1 \| 2 \| 3 \| 4 \| 5 \| 6 | non | 4 |
| locales | DeepPartial<typeof defaultLocales> | non | () => ({}) |

#### DateTextInput

| Prop | Type | Requis | Défaut |
|---|---|---|---|
| calendarActivator | boolean | non | false |
| disableClickButton | boolean | non | false |
| externalErrorMessages | string[] | non | () => [] |
| validateOnModelChange | boolean | non | true |
| modelValue | DateInput | non | undefined |
| customRules | DatePickerRule[] | non | () => [] |
| customSuccessRules | DatePickerRule[] | non | () => [] |
| customWarningRules | DatePickerRule[] | non | () => [] |
| disableErrorHandling | boolean | non | false |
| disabled | boolean | non | false |
| errorMessages | string[] \| null | non | null |
| hasError | boolean | non | false |
| hasSuccess | boolean | non | false |
| hasWarning | boolean | non | false |
| isValidateOnBlur | boolean | non | true |
| label | string | non | pas de défaut |
| maxErrors | number | non | 1 |
| readonly | boolean | non | false |
| required | boolean | non | false |
| rules | VuetifyValidationRule[] | non | pas de défaut |
| showSuccessMessages | boolean | non | false |
| successMessages | string[] \| null | non | null |
| useVuetifyValidation | boolean | non | pas de défaut |
| warningMessages | string[] \| null | non | null |
| density | 'default' \| 'comfortable' \| 'compact' | non | 'default' |
| persistentHint | boolean | non | false |
| hideDetails | boolean \| 'auto' | non | false |
| hint | string | non | undefined |
| clearable | boolean | non | true |
| bgColor | string | non | 'white' |
| placeholder | string | non | undefined |
| title | string \| false | non | false |
| autoClamp | boolean | non | false |
| birthDate | boolean | non | pas de défaut |
| dateFormatReturn | string | non | undefined |
| displayAppendIcon | boolean | non | false |
| displayIcon | boolean | non | true |
| displayPrependIcon | boolean | non | true |
| displayRange | boolean | non | false |
| format | string | non | locales.formatDefault |
| helpText | string | non | pas de défaut |
| isBirthDate | boolean | non | pas de défaut |
| isOutlined | boolean | non | true |
| noIcon | boolean | non | false |
| validateWithReturnFormat | boolean | non | false |

#### ComplexDatePicker

| Prop | Type | Requis | Défaut |
|---|---|---|---|
| autoClamp | boolean | non | pas de défaut |
| bgColor | string | non | pas de défaut |
| birthDate | boolean | non | pas de défaut |
| clearable | boolean | non | pas de défaut |
| customRules | DatePickerRule[] | non | pas de défaut |
| customSuccessRules | DatePickerRule[] | non | pas de défaut |
| customWarningRules | DatePickerRule[] | non | pas de défaut |
| dateFormatReturn | string | non | pas de défaut |
| density | 'default' \| 'comfortable' \| 'compact' | non | pas de défaut |
| disableErrorHandling | boolean | non | pas de défaut |
| disabled | boolean | non | pas de défaut |
| errorMessages | string[] \| null | non | pas de défaut |
| hasError | boolean | non | pas de défaut |
| hasSuccess | boolean | non | pas de défaut |
| hasWarning | boolean | non | pas de défaut |
| displayAppendIcon | boolean | non | pas de défaut |
| displayAsterisk | boolean | non | pas de défaut |
| displayHolidayDays | boolean | non | pas de défaut |
| displayIcon | boolean | non | pas de défaut |
| displayPrependIcon | boolean | non | pas de défaut |
| displayRange | boolean | non | pas de défaut |
| displayTodayButton | boolean | non | pas de défaut |
| displayWeekendDays | boolean | non | pas de défaut |
| format | string | non | pas de défaut |
| headingLevel | 1 \| 2 \| 3 \| 4 \| 5 \| 6 | non | pas de défaut |
| helpText | string | non | pas de défaut |
| hideDetails | boolean \| 'auto' | non | pas de défaut |
| hint | string | non | pas de défaut |
| isBirthDate | boolean | non | pas de défaut |
| isOutlined | boolean | non | pas de défaut |
| isValidateOnBlur | boolean | non | pas de défaut |
| label | string | non | pas de défaut |
| maxErrors | number | non | pas de défaut |
| modelValue | DateInput | non | pas de défaut |
| noCalendar | boolean | non | pas de défaut |
| noIcon | boolean | non | pas de défaut |
| period | { max?: string min?: string } | non | pas de défaut |
| persistentHint | boolean | non | pas de défaut |
| placeholder | string | non | pas de défaut |
| readonly | boolean | non | pas de défaut |
| required | boolean | non | pas de défaut |
| rules | VuetifyValidationRule[] | non | pas de défaut |
| showSuccessMessages | boolean | non | pas de défaut |
| successMessages | string[] \| null | non | pas de défaut |
| showWeekNumber | boolean | non | pas de défaut |
| textFieldActivator | boolean | non | pas de défaut |
| title | string \| false | non | pas de défaut |
| useVuetifyValidation | boolean | non | pas de défaut |
| validateWithReturnFormat | boolean | non | pas de défaut |
| warningMessages | string[] \| null | non | pas de défaut |
| width | string | non | pas de défaut |


## Tableaux

```mermaid
classDiagram
	class PaginatedTable {
		«Tableaux (déprécié)»
		+options~model~ Partial DataOptions
		+serverItemsLength? number
		+suffix? string
		+itemsPerPage? number
		+caption? string
		+multiSort? boolean
		+mustSort? boolean
		+locales?
	}
	class SyServerTable {
		«Tableaux»
		+options~model~ Partial DataOptions
		+modelValue~model~ unknown
		+serverItemsLength? number
		+items? Items
		+suffix string
		+saveState? boolean
		+caption? string
		+hideCaption? boolean
		+showFilters? boolean
		+resizableColumns? boolean
		+filterInputConfig?
		+density? TableDensityType
		+striped? boolean
		+enableColumnControls? boolean
		+headers? DataTableHeaders
		+showSelect? boolean
		+showSelectSingle? boolean
		+stickySelect? boolean
		+showExpand? boolean
		+selectionKey? string
		+multiSort? boolean
		+mustSort? boolean
		+itemsPerPageOptions? number
		+headingLevel? 1 2 3 4 5 6
		+pinnedColumns?
		+pinnedColumnKey? string
		+clickableRow? boolean
		+pageInput? boolean
		+hideDefaultFooter? boolean
		+stickyBulkActions? boolean
		+editable? boolean
	}
	class SyTable {
		«Tableaux»
		+options~model~ Partial DataOptions
		+modelValue~model~ unknown
		+items? Items
		+suffix string
		+saveState? boolean
		+caption? string
		+hideCaption? boolean
		+showFilters? boolean
		+filterInputConfig?
		+density? TableDensityType
		+striped? boolean
		+resizableColumns? boolean
		+enableColumnControls? boolean
		+headers? DataTableHeaders
		+showSelect? boolean
		+showSelectSingle? boolean
		+stickySelect? boolean
		+showExpand? boolean
		+selectionKey? string
		+multiSort? boolean
		+mustSort? boolean
		+itemsPerPageOptions? number
		+headingLevel? 1 2 3 4 5 6
		+pinnedColumns?
		+pinnedColumnKey? string
		+clickableRow? boolean
		+pageInput? boolean
		+hideDefaultFooter? boolean
		+stickyBulkActions? boolean
		+editable? boolean
	}
	class TableToolbar {
		«Tableaux»
		+nbTotal? number
		+nbFiltered? number
		+search? string
		+searchLabel? string
		+showAddButton? boolean
		+addButtonLabel? string
		+loading? boolean
		+locales?
		+vuetifyOptions? ComponentsProps
	}
```

### Signatures des props

#### PaginatedTable *(déprécié → SyTable)*

| Prop | Type | Requis | Défaut |
|---|---|---|---|
| v-model:options | Partial<DataOptions> | non | () => ({}) |
| serverItemsLength | number | non | undefined |
| suffix | string | non | undefined |
| itemsPerPage | number | non | undefined |
| caption | string | non | '' |
| multiSort | boolean | non | false |
| mustSort | boolean | non | false |
| locales | () => DeepPartial<typeof defaultLocales> | non | () => ({}) |

#### SyServerTable

| Prop | Type | Requis | Défaut |
|---|---|---|---|
| v-model:options | Partial<DataOptions> | non | () => ({}) |
| v-model:modelValue | unknown[] | non | () => [] |
| serverItemsLength | number | non | 0 |
| items | Items | non | undefined |
| suffix | string | oui | pas de défaut |
| saveState | boolean | non | true |
| caption | string | non | '' |
| hideCaption | boolean | non | false |
| showFilters | boolean | non | false |
| resizableColumns | boolean | non | false |
| filterInputConfig | Record<string, TableFilterInputConfig> | non | () => ({}) |
| density | TableDensityType | non | 'default' |
| striped | boolean | non | false |
| enableColumnControls | boolean | non | pas de défaut |
| headers | DataTableHeaders[] | non | pas de défaut |
| showSelect | boolean | non | false |
| showSelectSingle | boolean | non | false |
| stickySelect | boolean | non | false |
| showExpand | boolean | non | pas de défaut |
| selectionKey | string | non | pas de défaut |
| multiSort | boolean | non | false |
| mustSort | boolean | non | false |
| itemsPerPageOptions | number[] | non | undefined |
| headingLevel | 1 \| 2 \| 3 \| 4 \| 5 \| 6 | non | 2 |
| pinnedColumns | Array<string \| { key: string, side?: 'left' \| 'right' }> | non | pas de défaut |
| pinnedColumnKey | string | non | pas de défaut |
| clickableRow | boolean | non | false |
| pageInput | boolean | non | false |
| hideDefaultFooter | boolean | non | false |
| stickyBulkActions | boolean | non | true |
| editable | boolean | non | false |

#### SyTable

| Prop | Type | Requis | Défaut |
|---|---|---|---|
| v-model:options | Partial<DataOptions> | non | () => ({}) |
| v-model:modelValue | unknown[] | non | () => [] |
| items | Items | non | () => [] |
| suffix | string | oui | pas de défaut |
| saveState | boolean | non | true |
| caption | string | non | '' |
| hideCaption | boolean | non | false |
| showFilters | boolean | non | false |
| filterInputConfig | Record<string, TableFilterInputConfig> | non | () => ({}) |
| density | TableDensityType | non | 'default' |
| striped | boolean | non | false |
| resizableColumns | boolean | non | false |
| enableColumnControls | boolean | non | pas de défaut |
| headers | DataTableHeaders[] | non | pas de défaut |
| showSelect | boolean | non | false |
| showSelectSingle | boolean | non | false |
| stickySelect | boolean | non | false |
| showExpand | boolean | non | pas de défaut |
| selectionKey | string | non | pas de défaut |
| multiSort | boolean | non | false |
| mustSort | boolean | non | false |
| itemsPerPageOptions | number[] | non | undefined |
| headingLevel | 1 \| 2 \| 3 \| 4 \| 5 \| 6 | non | 2 |
| pinnedColumns | Array<string \| { key: string, side?: 'left' \| 'right' }> | non | pas de défaut |
| pinnedColumnKey | string | non | pas de défaut |
| clickableRow | boolean | non | false |
| pageInput | boolean | non | false |
| hideDefaultFooter | boolean | non | false |
| stickyBulkActions | boolean | non | true |
| editable | boolean | non | false |

#### TableToolbar

| Prop | Type | Requis | Défaut |
|---|---|---|---|
| nbTotal | number | non | 0 |
| nbFiltered | number | non | undefined |
| search | string | non | undefined |
| searchLabel | string | non | undefined |
| showAddButton | boolean | non | false |
| addButtonLabel | string | non | undefined |
| loading | boolean | non | false |
| locales | DeepPartial<typeof defaultLocales> | non | () => ({}) |
| vuetifyOptions | ComponentsProps | non | pas de défaut |


## Filtres

```mermaid
classDiagram
	class FilterInline {
		«Filtres»
		+modelValue? FilterProp
		+locales?
	}
	class FilterSideBar {
		«Filtres»
		+modelValue? FilterProp
		+modale? boolean
		+locales?
		+zIndex? number
		+title? string
		+headingLevel? 1 2 3 4 5 6
	}
```

### Signatures des props

#### FilterInline

| Prop | Type | Requis | Défaut |
|---|---|---|---|
| modelValue | FilterProp | non | () => [] |
| locales | DeepPartial<typeof defaultLocales> | non | () => ({}) |

#### FilterSideBar

| Prop | Type | Requis | Défaut |
|---|---|---|---|
| modelValue | FilterProp | non | () => [] |
| modale | boolean | non | false |
| locales | DeepPartial<typeof defaultLocales> | non | () => ({}) |
| zIndex | number | non | undefined |
| title | string | non | undefined |
| headingLevel | 1 \| 2 \| 3 \| 4 \| 5 \| 6 | non | 2 |


## Données

```mermaid
classDiagram
	class Accordion {
		«Données»
		+modelValue~model~ string
		+items AccordionItem
		+headingLevel? number
		+groupId? string
		+iconPosition? left right
		+compact? boolean
		+density? default comfortable compact
		+vuetifyOptions?
	}
	class ChipList {
		«Données»
		+items? ChipItem
		+overflowLimit? number
		+readonly? boolean
		+resetText? string
		+displayPrependStateIcon? boolean
		+displayAppendStateIcon? boolean
		+customIcon? string
		+listAriaLabel? string
		+listAriaLabelledby? string
		+vuetifyOptions?
	}
	class CollapsibleList {
		«Données»
		+listTitle string null
		+items ListItem
		+headingLevel? 1 2 3 4 5 6
	}
	class SyIcon {
		«Données»
		+icon IconValue
		+label? string
		+decorative? boolean
		+role? img button presentation
		+autoDetectButton? boolean
		+color? string
		+size? string
		+width? string
	}
	class SyIconButton {
		«Données»
		+icon IconValue
		+label string
		+color? Color
		+size? Size
		+disabled? boolean
		+variant? Variant
	}
	class DataList {
		«Données»
		+items PropType DataListItemInterface
		+icons?
		+listTitle? string
		+titleClass? string
		+titleTag? string
		+row? boolean
		+placeholder? string
		+loading? boolean
		+itemsNumberLoading? number
		+headingLoading? boolean
		+renderHtmlValue? boolean
		+maxWidth? string
		+minWidth? string
		+width? string
	}
	class DataListGroup {
		«Données»
		+items PropType DataListGroupItems
		+icons?
		+itemWidth? string
		+titlesTag? string
		+loading? boolean
		+renderHtmlValue? boolean
	}
	class DataListItem {
		«Données»
		+vuetifyOptions? ComponentsProps
		+label? string
		+value? string number
		+action? string
		+placeholder? string
		+chip? boolean
		+icon? string
		+row? boolean
		+renderHtmlValue? boolean
	}
	class FileList {
		«Données»
		+uploadList Item
		+locales?
		+seeLabel? string
		+importLabel? string
		+deleteLabel? string
		+maxWidth? NumberOrNumberString
		+minWidth? NumberOrNumberString
		+width? NumberOrNumberString
	}
	class FilePreview {
		«Données»
		+complete~model~ boolean
		+file? File Blob
		+options?
		+locales?
		+trackConsultation? boolean
		+readonly? boolean
		+pdfWorkerSrc? string
	}
	class Logo {
		«Données»
		+hideSignature? boolean
		+hideOrganism? boolean
		+risquePro? boolean
		+ariaLabel? string
		+avatar? boolean
		+dark? boolean
		+size?
	}
	class LogoBrandSection {
		«Données»
		+theme? Theme
		+serviceTitle? string
		+serviceSubTitle? string
		+mobileVersion? boolean
		+reduceLogo? boolean
		+homeLink?
		+headingLevelTitle? 1 2 3 4 5 6
		+headingLevelSubtitle? 1 2 3 4
		+locales?
	}
	Accordion o-- SyIcon : import + template
	ChipList o-- SyIcon : import + template
	SyIconButton o-- SyIcon : import + template
	DataList o-- DataListItem : import + template
	DataListGroup o-- DataList : import + template
	DataListItem o-- SyIcon : import + template
	FileList o-- SyIcon : import + template
	LogoBrandSection o-- Logo : import + template
```

### Signatures des props

#### Accordion

| Prop | Type | Requis | Défaut |
|---|---|---|---|
| v-model:modelValue | string[] | non | () => [] |
| items | AccordionItem[] | oui | pas de défaut |
| headingLevel | number | non | 3 |
| groupId | string | non | 'default' |
| iconPosition | 'left' \| 'right' | non | 'left' |
| compact | boolean | non | false |
| density | 'default' \| 'comfortable' \| 'compact' | non | 'default' |
| vuetifyOptions | { accordion?: { backgroundColor?: string titleColor?: string hoverColor?: string focusCol… | non | () => ({}) |

#### ChipList

| Prop | Type | Requis | Défaut |
|---|---|---|---|
| items | ChipItem[] | non | () => [] |
| overflowLimit | number | non | 4 |
| readonly | boolean | non | false |
| resetText | string | non | undefined |
| displayPrependStateIcon | boolean | non | false |
| displayAppendStateIcon | boolean | non | false |
| customIcon | string | non | undefined |
| listAriaLabel | string | non | undefined |
| listAriaLabelledby | string | non | undefined |
| vuetifyOptions | { chip?: { color?: string size?: string variant?: VuetifyVariant } } | non | () => ({}) |

#### CollapsibleList

| Prop | Type | Requis | Défaut |
|---|---|---|---|
| listTitle | string \| null | oui | pas de défaut |
| items | ListItem[] | oui | pas de défaut |
| headingLevel | 1 \| 2 \| 3 \| 4 \| 5 \| 6 | non | 4 |

#### SyIcon

| Prop | Type | Requis | Défaut |
|---|---|---|---|
| icon | IconValue ⚠ | oui | pas de défaut |
| label | string | non | pas de défaut |
| decorative | boolean | non | pas de défaut |
| role | 'img' \| 'button' \| 'presentation' | non | pas de défaut |
| autoDetectButton | boolean | non | pas de défaut |
| color | string | non | pas de défaut |
| size | string | non | pas de défaut |
| width | string | non | pas de défaut |

#### SyIconButton

| Prop | Type | Requis | Défaut |
|---|---|---|---|
| icon | IconValue ⚠ | oui | pas de défaut |
| label | string | oui | pas de défaut |
| color | Color | non | pas de défaut |
| size | Size | non | pas de défaut |
| disabled | boolean | non | pas de défaut |
| variant | Variant | non | pas de défaut |

#### DataList

| Prop | Type | Requis | Défaut |
|---|---|---|---|
| items | PropType<DataListItemInterface[]> | oui | pas de défaut |
| icons | PropType<DataListIcons \| undefined> | non | undefined |
| listTitle | string | non | undefined |
| titleClass | string | non | 'text-subtitle-1 font-weight-bold mb-3' |
| titleTag | string | non | 'h4' |
| row | boolean | non | false |
| placeholder | string | non | undefined |
| loading | boolean | non | false |
| itemsNumberLoading | number | non | 1 |
| headingLoading | boolean | non | false |
| renderHtmlValue | boolean | non | false |
| maxWidth | string | non | undefined |
| minWidth | string | non | undefined |
| width | string | non | undefined |

#### DataListGroup

| Prop | Type | Requis | Défaut |
|---|---|---|---|
| items | PropType<DataListGroupItems> | oui | pas de défaut |
| icons | PropType<DataListIcons \| undefined> | non | undefined |
| itemWidth | string | non | '200px' |
| titlesTag | string | non | 'h4' |
| loading | boolean | non | false |
| renderHtmlValue | boolean | non | false |

#### DataListItem

| Prop | Type | Requis | Défaut |
|---|---|---|---|
| vuetifyOptions | ComponentsProps | non | pas de défaut |
| label | string | non | '' |
| value | string \| number | non | undefined |
| action | string | non | undefined |
| placeholder | string | non | locales.placeholder |
| chip | boolean | non | false |
| icon | string | non | undefined |
| row | boolean | non | false |
| renderHtmlValue | boolean | non | false |

#### FileList

| Prop | Type | Requis | Défaut |
|---|---|---|---|
| uploadList | Item[] | oui | pas de défaut |
| locales | DeepPartial<typeof defaultLocales> | non | () => ({}) |
| seeLabel | string | non | undefined |
| importLabel | string | non | undefined |
| deleteLabel | string | non | undefined |
| maxWidth | NumberOrNumberString | non | pas de défaut |
| minWidth | NumberOrNumberString | non | pas de défaut |
| width | NumberOrNumberString | non | pas de défaut |

#### FilePreview

| Prop | Type | Requis | Défaut |
|---|---|---|---|
| v-model:complete | boolean | non | false |
| file | File \| Blob | non | undefined |
| options | { pdf?: Record<string, string> image?: Record<string, string> /\*\* Délais de la sonde de r… | non | undefined |
| locales | DeepPartial<typeof defaultLocales> | non | () => ({}) |
| trackConsultation | boolean | non | false |
| readonly | boolean | non | false |
| pdfWorkerSrc | string | non | undefined |

#### Logo

| Prop | Type | Requis | Défaut |
|---|---|---|---|
| hideSignature | boolean | non | false |
| hideOrganism | boolean | non | false |
| risquePro | boolean | non | false |
| ariaLabel | string | non | undefined |
| avatar | boolean | non | false |
| dark | boolean | non | false |
| size | PropType<typeof LogoSize[keyof typeof LogoSize]> | non | LogoSize.NORMAL |

#### LogoBrandSection

| Prop | Type | Requis | Défaut |
|---|---|---|---|
| theme | Theme | non | 'default' |
| serviceTitle | string | non | undefined |
| serviceSubTitle | string | non | undefined |
| mobileVersion | boolean | non | false |
| reduceLogo | boolean | non | false |
| homeLink | { ariaLabel?: string to?: RouteLocationRaw href?: string } | non | () => ({ href: '/', }) |
| headingLevelTitle | 1 \| 2 \| 3 \| 4 \| 5 \| 6 | non | 1 |
| headingLevelSubtitle | 1 \| 2 \| 3 \| 4 | non | 2 |
| locales | DeepPartial<typeof defaultLocales> | non | () => ({}) |


## Feedback

```mermaid
classDiagram
	class CookieBanner {
		«Feedback»
		+modelValue~model~
		+vuetifyOptions? ComponentsProps
		+items? CookiesItems
		+headingLevel? 1 2 3 4 5 6
		+headingLevelInformation? 1 2 3 4 5 6
		+locales?
	}
	class CookiesInformation {
		«Feedback»
		+modelValue~model~ boolean undefined
		+type CookieTypes
		+tableItems Cookie
		+headingLevel? 1 2 3 4 5 6
		+headingLevelRadioGroup? 1 2 3 4 5 6
	}
	class CookiesSelection {
		«Feedback»
		+items CookiesItems
		+headingLevel? 1 2 3 4 5 6
	}
	class CookiesTable {
		«Feedback»
		+items Cookie
	}
	class DialogBox {
		«Feedback»
		+modelValue~model~ boolean
		+title? string
		+width? VDialog $props width
		+cancelBtnText? string
		+confirmBtnText? string
		+hideActions? boolean
		+persistent? boolean
		+autofocusValidateBtn? boolean
		+draggable? boolean
		+headingLevel? 1 2 3 4 5 6
		+scrollable? boolean
		+scrim? VDialog $props scrim
		+vuetifyOptions? ComponentsProps
	}
	class NotificationBar {
		«Feedback»
		+vuetifyOptions? ComponentsProps
		+closeBtnText? string
		+rounded?
		+bottom? true false
		+showAll? boolean
	}
	class RatingPicker {
		«Feedback»
		+type string
		+label? PropType string null
		+readonly? boolean
		+itemLabels? PropType string
		+twoEmotions? boolean
		+hideAlert? boolean
		+modelValue? number
		+center? boolean
		+freeTextLabel? string
		+lockAfterSelection? boolean
		+locales?
	}
	class SyAlert {
		«Feedback»
		+modelValue~model~ boolean
		+type? success info warning error
		+closable? boolean
		+density? default comfortable compact
		+variant? tonal outlined
		+role? string
		+ariaLive? off polite assertive
	}
	CookieBanner o-- CookiesSelection : import + template
	CookiesInformation o-- CookiesTable : import + template
	CookiesSelection o-- CookiesInformation : import + template
	RatingPicker o-- SyAlert : import seul
```

### Signatures des props

#### CookieBanner

| Prop | Type | Requis | Défaut |
|---|---|---|---|
| v-model:modelValue | - | non | true |
| vuetifyOptions | ComponentsProps | non | pas de défaut |
| items | CookiesItems | non | undefined |
| headingLevel | 1 \| 2 \| 3 \| 4 \| 5 \| 6 | non | 2 |
| headingLevelInformation | 1 \| 2 \| 3 \| 4 \| 5 \| 6 | non | 3 |
| locales | DeepPartial<CookieBannerLocales> | non | () => ({}) |

#### CookiesInformation

| Prop | Type | Requis | Défaut |
|---|---|---|---|
| v-model:modelValue | boolean \| undefined | non | pas de défaut |
| type | CookieTypes | oui | pas de défaut |
| tableItems | Cookie[] | oui | pas de défaut |
| headingLevel | 1 \| 2 \| 3 \| 4 \| 5 \| 6 | non | 2 |
| headingLevelRadioGroup | 1 \| 2 \| 3 \| 4 \| 5 \| 6 | non | 3 |

#### CookiesSelection

| Prop | Type | Requis | Défaut |
|---|---|---|---|
| items | CookiesItems | oui | pas de défaut |
| headingLevel | 1 \| 2 \| 3 \| 4 \| 5 \| 6 | non | 2 |

#### CookiesTable

| Prop | Type | Requis | Défaut |
|---|---|---|---|
| items | Cookie[] | oui | pas de défaut |

#### DialogBox

| Prop | Type | Requis | Défaut |
|---|---|---|---|
| v-model:modelValue | boolean | non | false |
| title | string | non | undefined |
| width | VDialog['$props']['width'] ⚠ | non | '800px' |
| cancelBtnText | string | non | locales.cancelBtn |
| confirmBtnText | string | non | locales.confirmBtn |
| hideActions | boolean | non | false |
| persistent | boolean | non | false |
| autofocusValidateBtn | boolean | non | false |
| draggable | boolean | non | pas de défaut |
| headingLevel | 1 \| 2 \| 3 \| 4 \| 5 \| 6 | non | 2 |
| scrollable | boolean | non | false |
| scrim | VDialog['$props']['scrim'] ⚠ | non | undefined |
| vuetifyOptions | ComponentsProps | non | pas de défaut |

#### NotificationBar

| Prop | Type | Requis | Défaut |
|---|---|---|---|
| vuetifyOptions | ComponentsProps | non | pas de défaut |
| closeBtnText | string | non | 'Fermer' |
| rounded | 0 \| 1 \| 2 \| 3 \| 4 \| 'xs' \| 'sm' \| true \| 'lg' \| 'xl' \| 'pill' \| 'circle' \| 'shaped' | non | 4 |
| bottom | true \| false | non | false |
| showAll | boolean | non | false |

#### RatingPicker

| Prop | Type | Requis | Défaut |
|---|---|---|---|
| type | string | oui | pas de défaut |
| label | PropType<string \| null> | non | null |
| readonly | boolean | non | false |
| itemLabels | PropType<string[]> | non | null |
| twoEmotions | boolean | non | false |
| hideAlert | boolean | non | false |
| modelValue | number | non | -1 |
| center | boolean | non | false |
| freeTextLabel | string | non | 'Pouvez-vous nous en dire plus ?' |
| lockAfterSelection | boolean | non | true |
| locales | PropType<DeepPartial<typeof defaultLocales>> | non | () => ({}) |

#### SyAlert

| Prop | Type | Requis | Défaut |
|---|---|---|---|
| v-model:modelValue | boolean | non | true |
| type | 'success' \| 'info' \| 'warning' \| 'error' | non | 'info' |
| closable | boolean | non | false |
| density | 'default' \| 'comfortable' \| 'compact' | non | 'default' |
| variant | 'tonal' \| 'outlined' | non | 'tonal' |
| role | string | non | 'alert' |
| ariaLive | 'off' \| 'polite' \| 'assertive' | non | undefined |


## Templates

```mermaid
classDiagram
	class ErrorPage {
		«Templates»
		+pageTitle? string
		+message? string
		+code? string
		+codeErrorText? string
		+btnText? string
		+btnHref? string
		+btnLink? RouteRecordRaw string
		+hideBtn? boolean
		+headingLevel? 1 2 3 4 5 6
		+uniqueId? string
		+role? PageAriaRole
	}
	class MaintenancePage {
		«Templates»
		+pageTitle? string
		+message? string
		+code? string
		+src? string
		+uniqueId? string
		+headingLevel? 1 2 3 4 5 6
	}
	class NotFoundPage {
		«Templates»
		+btnText? string
		+btnHref? string
		+btnLink? RouteRecordRaw string
		+hideBtn? boolean
		+headingLevel? 1 2 3 4 5 6
		+src? string
		+uniqueId? string
	}
	class StatusPage {
		«Templates»
		+pageTitle? string
		+message? string
		+code? string
		+codeErrorText? string
		+btnText? string
		+btnHref? string
		+btnLink? RouteRecordRaw string
		+hideBtn? boolean
		+uniqueId? string
		+role? PageAriaRole
		+headingLevel? 1 2 3 4 5 6
	}
	class DeclarationAccessibilityPage {
		«Templates»
		+entityName string
		+schemaUrl? string
		+schemaUrlLabel? string
		+actionsRealisedUrl? string
		+actionsRealisedUrlLabel? string
		+planActionsUrl? string
		+planActionsUrlLabel? string
		+siteName string
		+siteUrl string
		+rgaaVersion? string
		+auditEntity? string
		+auditDate? string
		+evaluationMethod? EvaluationMethod
		+overallComplianceRate? number null
		+averageComplianceRate? number null
		+auditGridUrl? string
		+contactEmail string
		+contactPhone? string
		+nonConformities? string
		+exemptions? string
		+nonObligatoryContents? string
		+declarationDate? string
		+updateDate? string
		+technologies? string
		+testEnvironments? string
		+accessibilityTools? string
		+verifiedPages? VerifiedPage
	}
	ErrorPage o-- StatusPage : import + template
	MaintenancePage o-- StatusPage : import + template
	NotFoundPage o-- StatusPage : import + template
```

### Signatures des props

#### ErrorPage

| Prop | Type | Requis | Défaut |
|---|---|---|---|
| pageTitle | string | non | pas de défaut |
| message | string | non | pas de défaut |
| code | string | non | pas de défaut |
| codeErrorText | string | non | pas de défaut |
| btnText | string | non | pas de défaut |
| btnHref | string | non | pas de défaut |
| btnLink | RouteRecordRaw \| string | non | pas de défaut |
| hideBtn | boolean | non | pas de défaut |
| headingLevel | 1 \| 2 \| 3 \| 4 \| 5 \| 6 | non | pas de défaut |
| uniqueId | string | non | pas de défaut |
| role | PageAriaRole | non | pas de défaut |

#### MaintenancePage

| Prop | Type | Requis | Défaut |
|---|---|---|---|
| pageTitle | string | non | undefined |
| message | string | non | undefined |
| code | string | non | undefined |
| src | string | non | undefined |
| uniqueId | string | non | undefined |
| headingLevel | 1 \| 2 \| 3 \| 4 \| 5 \| 6 | non | 1 |

#### NotFoundPage

| Prop | Type | Requis | Défaut |
|---|---|---|---|
| btnText | string | non | undefined |
| btnHref | string | non | undefined |
| btnLink | RouteRecordRaw \| string | non | '/' |
| hideBtn | boolean | non | false |
| headingLevel | 1 \| 2 \| 3 \| 4 \| 5 \| 6 | non | 1 |
| src | string | non | undefined |
| uniqueId | string | non | undefined |

#### StatusPage

| Prop | Type | Requis | Défaut |
|---|---|---|---|
| pageTitle | string | non | undefined |
| message | string | non | undefined |
| code | string | non | undefined |
| codeErrorText | string | non | 'Code d\'erreur\xa0: ' |
| btnText | string | non | undefined |
| btnHref | string | non | undefined |
| btnLink | RouteRecordRaw \| string | non | '/' |
| hideBtn | boolean | non | false |
| uniqueId | string | non | undefined |
| role | PageAriaRole | non | undefined |
| headingLevel | 1 \| 2 \| 3 \| 4 \| 5 \| 6 | non | 1 |

#### DeclarationAccessibilityPage

| Prop | Type | Requis | Défaut |
|---|---|---|---|
| entityName | string | oui | pas de défaut |
| schemaUrl | string | non | undefined |
| schemaUrlLabel | string | non | undefined |
| actionsRealisedUrl | string | non | undefined |
| actionsRealisedUrlLabel | string | non | undefined |
| planActionsUrl | string | non | undefined |
| planActionsUrlLabel | string | non | undefined |
| siteName | string | oui | pas de défaut |
| siteUrl | string | oui | pas de défaut |
| rgaaVersion | string | non | '4' |
| auditEntity | string | non | undefined |
| auditDate | string | non | undefined |
| evaluationMethod | EvaluationMethod | non | 'auto-evaluation' |
| overallComplianceRate | number \| null | non | null |
| averageComplianceRate | number \| null | non | null |
| auditGridUrl | string | non | undefined |
| contactEmail | string | oui | pas de défaut |
| contactPhone | string | non | undefined |
| nonConformities | string[] | non | () => [] |
| exemptions | string[] | non | () => [] |
| nonObligatoryContents | string[] | non | () => [] |
| declarationDate | string | non | undefined |
| updateDate | string | non | undefined |
| technologies | string[] | non | () => [] |
| testEnvironments | string[] | non | () => [] |
| accessibilityTools | string[] | non | () => [] |
| verifiedPages | VerifiedPage[] | non | () => [] |


## Dépendants directs (composants les plus réutilisés)

Nombre de composants publics qui utilisent chaque composant (import ou template).

| Composant | Dépendants directs | Nb |
|---|---|---|
| SyIcon | FooterBar, HeaderSubMenu, HeaderMenuBtn, HeaderToolbar, SubHeader, ExternalLinks, SocialMediaLinks, SyBtnMenu, SyNavList, BackBtn, BackToTopBtn, CopyBtn, DownloadBtn, FranceConnectBtn, LangBtn, UserMenuBtn, DatePicker, Captcha, SelectBtnField, SyInputSelect, SySelect, SyAutocomplete, SyCheckbox, SyTextField, FileUpload, MonthPicker, PasswordField, PhoneField, SearchListField, SyTextArea, TableToolbar, FilterInline, FilterSideBar, Accordion, ChipList, SyIconButton, DataListItem, FileList, CookieBanner, CookiesInformation, NotificationBar, RatingPicker, SyAlert, ComplexDatePicker | 44 |
| SyHeading | HeaderLogo, SubHeader, PageLayout, SyPagination, DatePicker, UploadWorkflow, FilterSideBar, CollapsibleList, LogoBrandSection, CookieBanner, CookiesInformation, DialogBox, StatusPage, ComplexDatePicker | 14 |
| SyTextField | DatePicker, Captcha, SyAutocomplete, SyForm, LunarCalendar, MonthPicker, NirField, PasswordField, PhoneField, RangeField, SearchListField, SyServerTable, SyTable, DateTextInput | 14 |
| SySelect | SyForm, PhoneField, UploadWorkflow, PaginatedTable, SyIcon, RatingPicker | 6 |
| SyCheckbox | SySelect, SyAutocomplete, SyCheckBoxGroup, SyForm, SyServerTable, SyTable | 6 |
| DatePicker | PeriodField, DateTextInput, ComplexDatePicker | 3 |
| SyIconButton | SyNavList, CookieBanner, DialogBox | 3 |
| StatusPage | ErrorPage, MaintenancePage, NotFoundPage | 3 |
| HeaderBar | PageLayout, HeaderNavigationBar | 2 |
| HeaderLoading | SubHeader, DataList | 2 |
| SyForm | DatePicker, PhoneField | 2 |
| SyRadioGroup | SyForm, SyIcon | 2 |
| ChipList | FilterInline, FilterSideBar | 2 |
| DateTextInput | DatePicker, ComplexDatePicker | 2 |
| FooterBar | PageLayout | 1 |
| HeaderBurgerMenu | HeaderNavigationBar | 1 |
| HeaderMenuItem | HeaderNavigationBar | 1 |
| HeaderLogo | HeaderBar | 1 |
| HeaderMenuBtn | HeaderBurgerMenu | 1 |
| PageContainer | StatusPage | 1 |
| SyTabs | HeaderNavigationBar | 1 |
| SkipLink | PageLayout | 1 |
| SocialMediaLinks | FooterBar | 1 |
| SyBtnMenu | UserMenuBtn | 1 |
| UserMenuBtn | PageLayout | 1 |
| SelectBtnField | SyForm | 1 |
| SyAutocomplete | SyForm | 1 |
| SyCheckBoxGroup | SyForm | 1 |
| FileUpload | UploadWorkflow | 1 |
| LunarCalendar | SyForm | 1 |
| MonthPicker | SyForm | 1 |
| NirField | SyForm | 1 |
| PasswordField | SyForm | 1 |
| PhoneField | SyForm | 1 |
| SyTextArea | SyForm | 1 |
| DataList | DataListGroup | 1 |
| DataListGroup | SubHeader | 1 |
| DataListItem | DataList | 1 |
| FileList | UploadWorkflow | 1 |
| FilePreview | UploadWorkflow | 1 |
| Logo | LogoBrandSection | 1 |
| CookiesInformation | CookiesSelection | 1 |
| CookiesSelection | CookieBanner | 1 |
| CookiesTable | CookiesInformation | 1 |
| DialogBox | UploadWorkflow | 1 |
| SyAlert | RatingPicker | 1 |
| ComplexDatePicker | DatePicker | 1 |

## Composants Vuetify utilisés

Imports relevés sur le sous-arbre de fichiers de chaque composant (possédés, partagés, .ts inclus).

Code couleur de la colonne « API Vuetify » :

- <span style="color:#2e7d32;font-weight:600">vert</span> : importé par son sous-chemin dédié `vuetify/components/X` (forme recommandée).
- <span style="color:#b00020;font-weight:600">rouge</span> : importé via le barrel `vuetify/components`, le point d'entrée qui expose tous les composants d'un coup : déconseillé (pèse sur le bundle), à remplacer par le sous-chemin.
- <span style="color:#1565c0;font-weight:600">bleu</span> : n'est pas un composant Vue mais une API Vuetify : composable (`useDisplay`, `useTheme`), type, directive ou chemin interne (`vuetify/lib/…`, surface non publique, plus à risque lors d'un upgrade).
- <span style="color:#e65100;font-weight:600">orange</span> : composant Vuetify utilisé en template sans import local (enregistrement global) : couplage implicite, invisible pour un audit d'imports et pour le tree-shaking.

| Composant | API Vuetify |
|---|---|
| FooterBar | <span style="color:#1565c0;font-weight:600">useDisplay</span>, <span style="color:#1565c0;font-weight:600">useTheme</span>, <span style="color:#e65100;font-weight:600">VBtn</span>, <span style="color:#e65100;font-weight:600">VDivider</span>, <span style="color:#e65100;font-weight:600">VFooter</span>, <span style="color:#e65100;font-weight:600">VSpacer</span> |
| HeaderLogo | <span style="color:#1565c0;font-weight:600">useTheme</span> |
| HeaderLoading | <span style="color:#2e7d32;font-weight:600">VSkeletonLoader</span> |
| HeaderToolbar | <span style="color:#1565c0;font-weight:600">useDisplay</span>, <span style="color:#1565c0;font-weight:600">useTheme</span>, <span style="color:#b00020;font-weight:600">VList</span>, <span style="color:#b00020;font-weight:600">VListItem</span>, <span style="color:#e65100;font-weight:600">VListItemTitle</span>, <span style="color:#b00020;font-weight:600">VMenu</span> |
| SubHeader | <span style="color:#e65100;font-weight:600">VBtn</span>, <span style="color:#e65100;font-weight:600">VFadeTransition</span>, <span style="color:#e65100;font-weight:600">VSheet</span>, <span style="color:#e65100;font-weight:600">VSkeletonLoader</span>, <span style="color:#b00020;font-weight:600">VThemeProvider</span> |
| PageContainer | <span style="color:#1565c0;font-weight:600">useDisplay</span>, <span style="color:#e65100;font-weight:600">VSheet</span> |
| SyTabs | <span style="color:#e65100;font-weight:600">VSheet</span> |
| ExternalLinks | <span style="color:#e65100;font-weight:600">VBtn</span>, <span style="color:#e65100;font-weight:600">VMenu</span> |
| HeaderNavigationBar | <span style="color:#b00020;font-weight:600">VSheet</span> |
| SocialMediaLinks | <span style="color:#e65100;font-weight:600">VBtn</span> |
| SyBtnMenu | <span style="color:#1565c0;font-weight:600">useDisplay</span>, <span style="color:#e65100;font-weight:600">VBtn</span>, <span style="color:#e65100;font-weight:600">VMenu</span> |
| SyNavList | <span style="color:#1565c0;font-weight:600">IconValue</span>, <span style="color:#b00020;font-weight:600">VList</span>, <span style="color:#b00020;font-weight:600">VListItem</span> |
| BackBtn | <span style="color:#e65100;font-weight:600">VBtn</span> |
| BackToTopBtn | <span style="color:#1565c0;font-weight:600">useDisplay</span>, <span style="color:#b00020;font-weight:600">VBtn</span>, <span style="color:#e65100;font-weight:600">VFadeTransition</span> |
| CopyBtn | <span style="color:#e65100;font-weight:600">VBtn</span>, <span style="color:#e65100;font-weight:600">VTooltip</span> |
| DownloadBtn | <span style="color:#e65100;font-weight:600">VBtn</span>, <span style="color:#e65100;font-weight:600">VProgressCircular</span> |
| FranceConnectBtn | <span style="color:#1565c0;font-weight:600">useTheme</span> |
| LangBtn | <span style="color:#2e7d32;font-weight:600">VBtn</span>, <span style="color:#2e7d32;font-weight:600">VListItem</span>, <span style="color:#e65100;font-weight:600">VMenu</span> |
| UserMenuBtn | <span style="color:#1565c0;font-weight:600">useDisplay</span> |
| DatePicker | <span style="color:#b00020;font-weight:600">VBtn</span>, <span style="color:#b00020;font-weight:600">VDatePicker</span>, <span style="color:#b00020;font-weight:600">VIcon</span>, <span style="color:#b00020;font-weight:600">VSpacer</span> |
| Captcha | <span style="color:#e65100;font-weight:600">VAlert</span>, <span style="color:#e65100;font-weight:600">VSheet</span>, <span style="color:#e65100;font-weight:600">VSkeletonLoader</span> |
| SyInputSelect | <span style="color:#e65100;font-weight:600">VInput</span>, <span style="color:#e65100;font-weight:600">VList</span>, <span style="color:#e65100;font-weight:600">VListItem</span>, <span style="color:#e65100;font-weight:600">VListItemTitle</span> |
| SySelect | <span style="color:#b00020;font-weight:600">VChip</span>, <span style="color:#b00020;font-weight:600">VList</span>, <span style="color:#e65100;font-weight:600">VMenu</span>, <span style="color:#b00020;font-weight:600">VTextField</span>, <span style="color:#b00020;font-weight:600">VTooltip</span> |
| SyAutocomplete | <span style="color:#1565c0;font-weight:600">ValidationRule</span>, <span style="color:#e65100;font-weight:600">VMenu</span> |
| SyCheckbox | <span style="color:#2e7d32;font-weight:600">VCheckbox</span> |
| SyCheckBoxGroup | <span style="color:#b00020;font-weight:600">VMessages</span> |
| SyForm | <span style="color:#2e7d32;font-weight:600">VForm</span> |
| SyRadioGroup | <span style="color:#2e7d32;font-weight:600">VMessages</span>, <span style="color:#2e7d32;font-weight:600">VRadio</span>, <span style="color:#2e7d32;font-weight:600">VRadioGroup</span> |
| SyTextField | <span style="color:#e65100;font-weight:600">VTextField</span>, <span style="color:#e65100;font-weight:600">VTooltip</span> |
| DiacriticPicker | <span style="color:#b00020;font-weight:600">VBtn</span>, <span style="color:#b00020;font-weight:600">VCard</span>, <span style="color:#b00020;font-weight:600">VCardText</span>, <span style="color:#b00020;font-weight:600">VCardTitle</span>, <span style="color:#b00020;font-weight:600">VDialog</span> |
| FileUpload | <span style="color:#1565c0;font-weight:600">useTheme</span> |
| MonthPicker | <span style="color:#1565c0;font-weight:600">ValidationRule</span>, <span style="color:#e65100;font-weight:600">VMenu</span> |
| NirField | <span style="color:#1565c0;font-weight:600">ValidationRule</span>, <span style="color:#e65100;font-weight:600">VMessages</span> |
| PasswordField | <span style="color:#1565c0;font-weight:600">ValidationRule</span>, <span style="color:#e65100;font-weight:600">VBtn</span> |
| RangeField | <span style="color:#1565c0;font-weight:600">useDisplay</span> |
| SyTextArea | <span style="color:#b00020;font-weight:600">VTextarea</span> |
| PaginatedTable | <span style="color:#1565c0;font-weight:600">useLocale</span>, <span style="color:#1565c0;font-weight:600">usePagination</span>, <span style="color:#2e7d32;font-weight:600">VDataTable</span>, <span style="color:#e65100;font-weight:600">VPagination</span> |
| SyServerTable | <span style="color:#e65100;font-weight:600">VBtn</span>, <span style="color:#b00020;font-weight:600">VDataTable</span>, <span style="color:#b00020;font-weight:600">VDataTableServer</span>, <span style="color:#2e7d32;font-weight:600">VListItem</span>, <span style="color:#e65100;font-weight:600">VMenu</span>, <span style="color:#2e7d32;font-weight:600">VRadio</span>, <span style="color:#e65100;font-weight:600">VSpacer</span> |
| SyTable | <span style="color:#2e7d32;font-weight:600">VBtn</span>, <span style="color:#b00020;font-weight:600">VDataTable</span>, <span style="color:#b00020;font-weight:600">VDataTableServer</span>, <span style="color:#2e7d32;font-weight:600">VListItem</span>, <span style="color:#e65100;font-weight:600">VMenu</span>, <span style="color:#2e7d32;font-weight:600">VRadio</span>, <span style="color:#e65100;font-weight:600">VSpacer</span> |
| TableToolbar | <span style="color:#1565c0;font-weight:600">useDisplay</span>, <span style="color:#1565c0;font-weight:600">useTheme</span>, <span style="color:#e65100;font-weight:600">VBtn</span>, <span style="color:#e65100;font-weight:600">VTextField</span>, <span style="color:#e65100;font-weight:600">VToolbar</span> |
| FilterInline | <span style="color:#e65100;font-weight:600">VBadge</span>, <span style="color:#e65100;font-weight:600">VBtn</span>, <span style="color:#e65100;font-weight:600">VMenu</span> |
| FilterSideBar | <span style="color:#e65100;font-weight:600">VBadge</span>, <span style="color:#2e7d32;font-weight:600">VBtn</span>, <span style="color:#e65100;font-weight:600">VExpansionPanel</span>, <span style="color:#e65100;font-weight:600">VExpansionPanels</span>, <span style="color:#e65100;font-weight:600">VExpansionPanelText</span>, <span style="color:#e65100;font-weight:600">VExpansionPanelTitle</span>, <span style="color:#2e7d32;font-weight:600">VNavigationDrawer</span>, <span style="color:#e65100;font-weight:600">VSpacer</span> |
| ChipList | <span style="color:#e65100;font-weight:600">VChip</span> |
| CollapsibleList | <span style="color:#1565c0;font-weight:600">useDisplay</span>, <span style="color:#e65100;font-weight:600">VExpansionPanel</span>, <span style="color:#e65100;font-weight:600">VExpansionPanels</span>, <span style="color:#e65100;font-weight:600">VExpansionPanelText</span>, <span style="color:#e65100;font-weight:600">VExpansionPanelTitle</span> |
| SyIcon | <span style="color:#1565c0;font-weight:600">IconValue</span>, <span style="color:#e65100;font-weight:600">VIcon</span> |
| SyIconButton | <span style="color:#1565c0;font-weight:600">IconValue</span>, <span style="color:#e65100;font-weight:600">VBtn</span> |
| DataList | <span style="color:#e65100;font-weight:600">VFadeTransition</span> |
| DataListItem | <span style="color:#1565c0;font-weight:600">useTheme</span>, <span style="color:#e65100;font-weight:600">VBtn</span>, <span style="color:#e65100;font-weight:600">VChip</span> |
| FileList | <span style="color:#e65100;font-weight:600">VBtn</span> |
| CookieBanner | <span style="color:#1565c0;font-weight:600">useDisplay</span>, <span style="color:#e65100;font-weight:600">VBtn</span>, <span style="color:#e65100;font-weight:600">VSheet</span>, <span style="color:#e65100;font-weight:600">VSpacer</span> |
| CookiesInformation | <span style="color:#2e7d32;font-weight:600">VRadio</span>, <span style="color:#2e7d32;font-weight:600">VRadioGroup</span> |
| CookiesSelection | <span style="color:#2e7d32;font-weight:600">VBtn</span>, <span style="color:#e65100;font-weight:600">VCard</span>, <span style="color:#2e7d32;font-weight:600">VForm</span> |
| CookiesTable | <span style="color:#e65100;font-weight:600">VTable</span> |
| DialogBox | <span style="color:#1565c0;font-weight:600">useDisplay</span>, <span style="color:#b00020;font-weight:600">VBtn</span>, <span style="color:#e65100;font-weight:600">VCard</span>, <span style="color:#e65100;font-weight:600">VCardTitle</span>, <span style="color:#b00020;font-weight:600">VDialog</span>, <span style="color:#e65100;font-weight:600">VSpacer</span> |
| NotificationBar | <span style="color:#1565c0;font-weight:600">useDisplay</span>, <span style="color:#e65100;font-weight:600">VBtn</span> |
| RatingPicker | <span style="color:#1565c0;font-weight:600">useDisplay</span> |
| SyAlert | <span style="color:#e65100;font-weight:600">VAlert</span>, <span style="color:#b00020;font-weight:600">VIcon</span> |
| StatusPage | <span style="color:#e65100;font-weight:600">VCard</span>, <span style="color:#e65100;font-weight:600">VCol</span>, <span style="color:#e65100;font-weight:600">VRow</span> |
| ComplexDatePicker | <span style="color:#b00020;font-weight:600">VDatePicker</span> |

| API Vuetify | Utilisée par |
|---|---|
| <span style="color:#b00020;font-weight:600">VBtn</span> | BackBtn, BackToTopBtn, CookieBanner, CookiesSelection, CopyBtn, DataListItem, DatePicker, DiacriticPicker, DialogBox, DownloadBtn, ExternalLinks, FileList, FilterInline, FilterSideBar, FooterBar, LangBtn, NotificationBar, PasswordField, SocialMediaLinks, SubHeader, SyBtnMenu, SyIconButton, SyServerTable, SyTable, TableToolbar |
| <span style="color:#1565c0;font-weight:600">useDisplay</span> | BackToTopBtn, CollapsibleList, CookieBanner, DialogBox, FooterBar, HeaderToolbar, NotificationBar, PageContainer, RangeField, RatingPicker, SyBtnMenu, TableToolbar, UserMenuBtn |
| <span style="color:#b00020;font-weight:600">VMenu</span> | ExternalLinks, FilterInline, HeaderToolbar, LangBtn, MonthPicker, SyAutocomplete, SyBtnMenu, SySelect, SyServerTable, SyTable |
| <span style="color:#1565c0;font-weight:600">useTheme</span> | DataListItem, FileUpload, FooterBar, FranceConnectBtn, HeaderLogo, HeaderToolbar, TableToolbar |
| <span style="color:#b00020;font-weight:600">VSpacer</span> | CookieBanner, DatePicker, DialogBox, FilterSideBar, FooterBar, SyServerTable, SyTable |
| <span style="color:#b00020;font-weight:600">VListItem</span> | HeaderToolbar, LangBtn, SyInputSelect, SyNavList, SyServerTable, SyTable |
| <span style="color:#b00020;font-weight:600">VSheet</span> | Captcha, CookieBanner, HeaderNavigationBar, PageContainer, SubHeader, SyTabs |
| <span style="color:#1565c0;font-weight:600">ValidationRule</span> | MonthPicker, NirField, PasswordField, SyAutocomplete |
| <span style="color:#b00020;font-weight:600">VCard</span> | CookiesSelection, DiacriticPicker, DialogBox, StatusPage |
| <span style="color:#b00020;font-weight:600">VList</span> | HeaderToolbar, SyInputSelect, SyNavList, SySelect |
| <span style="color:#2e7d32;font-weight:600">VRadio</span> | CookiesInformation, SyRadioGroup, SyServerTable, SyTable |
| <span style="color:#1565c0;font-weight:600">IconValue</span> | SyIcon, SyIconButton, SyNavList |
| <span style="color:#b00020;font-weight:600">VChip</span> | ChipList, DataListItem, SySelect |
| <span style="color:#b00020;font-weight:600">VDataTable</span> | PaginatedTable, SyServerTable, SyTable |
| <span style="color:#e65100;font-weight:600">VFadeTransition</span> | BackToTopBtn, DataList, SubHeader |
| <span style="color:#b00020;font-weight:600">VIcon</span> | DatePicker, SyAlert, SyIcon |
| <span style="color:#b00020;font-weight:600">VMessages</span> | NirField, SyCheckBoxGroup, SyRadioGroup |
| <span style="color:#2e7d32;font-weight:600">VSkeletonLoader</span> | Captcha, HeaderLoading, SubHeader |
| <span style="color:#b00020;font-weight:600">VTextField</span> | SySelect, SyTextField, TableToolbar |
| <span style="color:#b00020;font-weight:600">VTooltip</span> | CopyBtn, SySelect, SyTextField |
| <span style="color:#e65100;font-weight:600">VAlert</span> | Captcha, SyAlert |
| <span style="color:#e65100;font-weight:600">VBadge</span> | FilterInline, FilterSideBar |
| <span style="color:#b00020;font-weight:600">VCardTitle</span> | DiacriticPicker, DialogBox |
| <span style="color:#b00020;font-weight:600">VDataTableServer</span> | SyServerTable, SyTable |
| <span style="color:#b00020;font-weight:600">VDatePicker</span> | ComplexDatePicker, DatePicker |
| <span style="color:#b00020;font-weight:600">VDialog</span> | DiacriticPicker, DialogBox |
| <span style="color:#e65100;font-weight:600">VExpansionPanel</span> | CollapsibleList, FilterSideBar |
| <span style="color:#e65100;font-weight:600">VExpansionPanels</span> | CollapsibleList, FilterSideBar |
| <span style="color:#e65100;font-weight:600">VExpansionPanelText</span> | CollapsibleList, FilterSideBar |
| <span style="color:#e65100;font-weight:600">VExpansionPanelTitle</span> | CollapsibleList, FilterSideBar |
| <span style="color:#2e7d32;font-weight:600">VForm</span> | CookiesSelection, SyForm |
| <span style="color:#e65100;font-weight:600">VListItemTitle</span> | HeaderToolbar, SyInputSelect |
| <span style="color:#2e7d32;font-weight:600">VRadioGroup</span> | CookiesInformation, SyRadioGroup |
| <span style="color:#1565c0;font-weight:600">useLocale</span> | PaginatedTable |
| <span style="color:#1565c0;font-weight:600">usePagination</span> | PaginatedTable |
| <span style="color:#b00020;font-weight:600">VCardText</span> | DiacriticPicker |
| <span style="color:#2e7d32;font-weight:600">VCheckbox</span> | SyCheckbox |
| <span style="color:#e65100;font-weight:600">VCol</span> | StatusPage |
| <span style="color:#e65100;font-weight:600">VDivider</span> | FooterBar |
| <span style="color:#e65100;font-weight:600">VFooter</span> | FooterBar |
| <span style="color:#e65100;font-weight:600">VInput</span> | SyInputSelect |
| <span style="color:#2e7d32;font-weight:600">VNavigationDrawer</span> | FilterSideBar |
| <span style="color:#e65100;font-weight:600">VPagination</span> | PaginatedTable |
| <span style="color:#e65100;font-weight:600">VProgressCircular</span> | DownloadBtn |
| <span style="color:#e65100;font-weight:600">VRow</span> | StatusPage |
| <span style="color:#e65100;font-weight:600">VTable</span> | CookiesTable |
| <span style="color:#b00020;font-weight:600">VTextarea</span> | SyTextArea |
| <span style="color:#b00020;font-weight:600">VThemeProvider</span> | SubHeader |
| <span style="color:#e65100;font-weight:600">VToolbar</span> | TableToolbar |

## Sous-composants internes (non exportés)

Fichiers .vue rattachés à un composant public mais non exportés eux-mêmes.

| Composant | Sous-composants internes |
|---|---|
| ContextualMenu | DeepMenu |
| HeaderNavigationBar | HorizontalNavbar |
| SyNavList | SyNavListPanel |
| DatePicker | BidirectionalComplexValidation, DatePickerBidirectionalValidation, DatePickerControls, DatePickerDay, DatePickerLiveRegion, DatePickerMonthOption, DatePickerSyFormValidity, DatePickerValidationExamples, DatePickerYearOption |
| Captcha | CaptchaAlert, CaptchaBase, CaptchaBtn, CaptchaForm, CaptchaHelpdesk, CaptchaImg, CaptchaInformation, VolumeUp |
| SySelect | IconSlot* |
| SyForm | IntegrationMixedForm, IntegrationTestForm |
| SyTextField | FieldState |
| FileUpload | FileUploadContent |
| MonthPicker | MonthPickerInput, MonthPickerVisual, MonthSelector, VisualPickerFooter, VisualPickerHeader, YearSelector |
| PhoneField | PhoneField.reset.fixture |
| RangeField | RangeSlider, Tooltip |
| PaginatedTable | Pagination |
| SyServerTable | AutocompleteFilter*, DateFilter*, NumberFilter*, OrganizeColumns*, PeriodFilter*, SelectFilter*, SyTableFilter*, SyTablePagination*, TableBulkActions*, TableHeader*, TextFilter* |
| SyTable | AutocompleteFilter*, DateFilter*, NumberFilter*, OrganizeColumns*, PeriodFilter*, SelectFilter*, SyTableFilter*, SyTablePagination*, TableBulkActions*, TableHeader*, TextFilter* |
| SyIcon | SyIconAccessibility |
| DataList | DataListLoading |
| FileList | UploadItem |
| NotificationBar | Notification |
| RatingPicker | EmotionPicker, NumberPicker, StarsPicker |

\* = fichier partagé, hors arborescence propre du composant (rattaché par import).
