import 'vuetify/styles'
import './storybook.css'
import type { Preview } from '@storybook/vue3-vite'
import { setup } from '@storybook/vue3-vite'
import { watch } from 'vue'
import { createVuetifyInstance } from '../src/vuetifyConfig'
import {
	useComponentStatus,
	type StatutResult,
} from '../src/composables/useComponentStatus'
import { controlMatchers } from './controlMatchers'
const vuetify = createVuetifyInstance()

// Une page de doc sans story (Markdown seul) ne monte aucune app Vue : Vuetify n'injecte alors jamais
// sa feuille de thème, et les variables --v-* dont dépend la typographie des titres restent indéfinies.
// On la pose donc dès le chargement de la preview ; Vuetify la reprend ensuite par son id.
if (typeof document !== 'undefined') {
	const themeStylesheetId = 'vuetify-theme-stylesheet'
	const themeStylesheet = document.getElementById(themeStylesheetId)
		?? document.head.appendChild(Object.assign(document.createElement('style'), { id: themeStylesheetId }))

	watch(vuetify.theme.styles, (styles) => {
		themeStylesheet.textContent = styles
	}, { immediate: true })
}

// Contenus internes (local, site de dev, deploy previews) : décidé dans main.ts, injecté au build.
declare const __SYNAPSE_SHOW_INTERNAL__: boolean
const showInternal = __SYNAPSE_SHOW_INTERNAL__

let currentTheme: string | null = null
let initialized = false

const applyTheme = (theme: string) => {
	if (!theme || theme === currentTheme) return
	currentTheme = theme

	vuetify.theme.change(theme)
	const rootElement = document.documentElement
	rootElement.classList.remove('theme-cnam', 'theme-pa', 'theme-ap', 'theme-ap2026')
	rootElement.classList.add(`theme-${theme}`)
	localStorage.setItem('storybook-theme', theme)
}

// Listen Storybook globals (preview iframe)
if (typeof window !== 'undefined' && !initialized) {
	initialized = true

	const channel = (window as { __STORYBOOK_ADDONS_CHANNEL__?: {
		on?: (event: string, callback: (data: { globals?: { theme?: string } }) => void) => void
	} }).__STORYBOOK_ADDONS_CHANNEL__

	channel?.on('globalsUpdated', (data) => {
		const theme = data?.globals?.theme
		if (theme) applyTheme(theme)
	})
}

setup((app, { globals }) => {
	app.use(vuetify)

	// Apply theme once
	if (typeof window !== 'undefined') {
		applyTheme(globals.theme)
	}

	app.config.idPrefix = (Math.random() + 1).toString(36).substring(7)
})

const themeItems = [
	{ value: 'cnam', title: 'Thème CNAM' },
	{ value: 'pa', title: 'Thème PA' },
	...(!showInternal
		? []
		: [{ value: 'ap2026', title: 'Thème AmeliPro 2026' }]
	),
	{ value: 'ap', title: 'Thème AmeliPro' },
]

const globalTypes = {
	theme: {
		name: 'Theme',
		description: 'Switch between CNAM, PA, AP and AP2026 themes',
		defaultValue: 'cnam',
		toolbar: {
			title: 'Thèmes',
			icon: 'paintbrush',
			items: themeItems,
			dynamicTitle: true,
		},
	},
}

// Get stored theme or default to CNAM
const storedTheme = typeof window !== 'undefined' ? localStorage.getItem('storybook-theme') : 'cnam'

const preview: Preview = {
	globalTypes,
	initialGlobals: {
		theme: storedTheme || 'cnam',

		backgrounds: {
			value: 'main',
		},
	},
	decorators: [
		(story, context) => {
			// Handle theme changes for story renders (channel event handles MDX pages)
			if (typeof window !== 'undefined' && context.globals.theme !== vuetify.theme.global.name.value) {
				applyTheme(context.globals.theme)
			}

			// Docs mode flag (no DOM manipulation anymore)
			if (typeof document !== 'undefined' && context.viewMode === 'docs') {
				document.body.classList.add('storybook-docs-mode')
			}

			// Story rendue dans sa propre iframe d'une page Docs (docs.story.inline: false) :
			// fond blanc comme les autres exemples de la page (voir storybook.css)
			if (typeof window !== 'undefined' && window.frameElement?.closest('.docs-story')) {
				document.documentElement.classList.add('sb-docs-iframe')
			}

			if (typeof window !== 'undefined') {
				try {
					const channel = (
						window as Window & {
							__STORYBOOK_ADDONS_CHANNEL__?: {
								emit: (event: string, result: StatutResult) => void
							}
						}
					).__STORYBOOK_ADDONS_CHANNEL__

					const result = useComponentStatus(context)

					channel?.emit('conformite-design-system/result', result)
				}
				catch (error) {
					// eslint-disable-next-line no-console
					console.error(
						'[ComponentStatus] Erreur pendant l’analyse :',
						context.id,
						error,
					)
				}
			}

			return story()
		},
	],
	parameters: {
		htmlLang: 'fr-FR',
		// Maquette par défaut : le fichier Figma Synapse. Chaque composant peut
		// pointer vers sa frame via `parameters.design` dans son `meta`.
		design: {
			type: 'figma',
			url: 'https://www.figma.com/design/m2tWjSODYdgi5POFx0cmJr/Synapse',
		},
		interactions: {
			disable: true,
		},
		docs: {
			controls: { sort: 'alpha' },
			argTypes: { sort: 'alpha' },
		},
		options: {
			storySort: {
				method: 'alpha',
				locales: 'fr-FR',
				order: [
					'Démarrer',
					['Accueil', 'Introduction', 'Politique de confidentialité', 'Roadmap', 'Releases', 'Process', 'Signaler une anomalie', 'Enrichir le Design System', 'Suivi des composants'],
					'Accessibilité',
					[
						'Introduction',
						'Acculturation', ['Sensibilisation à l’accessibilité numérique'],
						'Kit de pré-audit', ['Introduction', 'Échantillonnage', 'Pré-audit', 'Outils', ['Introduction', 'Tanaguru', ['Utilisation', 'Faux positifs']]],
						'Audit', ['RGAA'],
						'Design System', ['Audit du Design System', 'Avancement', 'Vuetify'],
					],
					'Éco-conception',
					[
						'Introduction',
						'Bonnes pratiques',
						'Auto-évaluation Dev Front',
						'Auto-évaluation UX',
					],
					'Design Tokens',
					['Introduction', 'Utilisation', 'Couleurs', ['*', 'Correspondances couleurs'], 'Couleurs Amelipro', 'Typographie', 'Styles typographiques', 'Conteneurs de page', 'Espacements', 'Arrondis', 'Elévations'],
					'Composants',
					// Use alphabetical order for components but keep categories grouped in this order
					[
						'Vue d\'ensemble',
						'Matrice de conformité',
						'Structure', ['FooterBar', 'FooterWrapper', 'HeaderBar', 'HeaderLoading', 'HeaderToolbar', 'SubHeader'],
						'Layout', ['PageContainer'],
						'Navigation', ['ContextualMenu', 'ExternalLinks', 'SkipLink', 'SocialMediaLinks', 'SyPagination', 'SyTabs'],
						'Boutons', ['BackBtn', 'BackToTopBtn', 'CopyBtn', 'DownloadBtn', 'FranceConnectBtn', 'LangBtn', 'UserMenuBtn'],
						'Formulaires', ['Captcha', 'DatePicker', ['Introduction', 'CalendarMode', 'CombinedMode', 'DateInput', 'Validation'], 'DiacriticPicker', 'FileUpload', 'NirField', 'PasswordField', 'PeriodField', 'PhoneField', 'RangeField', 'Selects', ['Introduction', 'SelectBtnField', 'SyInputSelect', 'SySelect'], 'SyCheckBox', 'SyCheckBoxGroup', 'SyRadioGroup', 'SyTextArea', 'SyTextField', 'UploadWorkflow'],
						'Tableaux', ['PaginatedTable', 'SyServerTable', 'SyTable', 'TableToolbar'],
						'Filtres', ['FilterInline', 'FilterSideBar', 'SearchListField'],
						'Données', ['Accordion', 'ChipList', 'CollapsibleList', 'DataList', 'DataListGroup', 'FileList', 'FilePreview', 'Logo', 'LogoBrandSection'],
						'Feedback', ['CookieBanner', 'DialogBox', 'NotificationBar', 'RatingPicker', 'SyAlert'],
						'Composants Vuetify', ['Introduction', 'VBreadcrumbs', 'VBtn', 'VCard', 'VCarousel', 'VNavigationDrawer', 'VOtpInput', 'VSkeletonLoader', 'VSlideGroup', 'VStepper', 'VSwitch', 'VTooltip'],
					],
					'Labs', ['Introduction', '*'],
					'Templates', ['Vue d\'ensemble', 'ErrorPage', 'MaintenancePage', 'NotFoundPage', 'StatusPage'],
					'Guide Du Dev', [
						'Démarrage', ['Installation', 'Configuration du thème', 'Prop vuetifyOptions'],
						'Formulaires & Validation', ['Guide des formulaires', 'Guide technique'],
						'Utilitaires', ['Vue d\'ensemble', 'Stockage', 'Formatage', 'Validation', 'DOM & Navigateur', 'Données', 'Règles de validation'],
						'Services', ['useNotificationService'],
						'Directives', ['v-rgaa-svg-fix'],
						'Migration', ['Depuis Bridge (Vue3)', 'Depuis Vue2', 'Breaking changes'],
						'Équivalence des composants', ['Portail Agent', 'Amelipro'],
					],
					// Rubrique interne, absente de la prod (voir showInternal dans main.ts) : toujours en dernier.
					'Équipe DS', ['Charte review et IA', 'Skill review', 'Skill Synapse', 'Études'],
				],
			},
		},
		controls: {
			matchers: controlMatchers,
			disableSaveFromUI: true,
			sort: 'alpha',
		},
		backgrounds: {
			options: {
				'main': {
					name: 'main',
					value: '#e7ecf5',
				},
				'surface': {
					name: 'surface',
					value: '#fff',
				},
				'raised': {
					name: 'raised',
					value: '#f8f9fc',
				},
				'accent': {
					name: 'accent',
					value: '#0c419a',
				},
				'accent-contrasted': {
					name: 'accent-contrasted',
					value: '#0a347b',
				},
				'accent-alt': {
					name: 'accent-alt',
					value: '#545859',
				},
				'info': {
					name: 'info',
					value: '#ced9eb',
				},
				'info-subdued': {
					name: 'info-subdued',
					value: '#e7ecf5',
				},
				'info-contrasted': {
					name: 'info-contrasted',
					value: '#0c419a',
				},
				'success': {
					name: 'success',
					value: '#cceee8',
				},
				'success-subdued': {
					name: 'success-subdued',
					value: '#e5f7f4',
				},
				'success-contrasted': {
					name: 'success-contrasted',
					value: '#56c271',
				},
			},
		},
		a11y: {
			config: {
				rules: [
					{
						id: 'color-contrast',
						enabled: false,
					},
				],
			},
		},
	},
}

export default preview
