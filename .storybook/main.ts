import type { StorybookConfig } from '@storybook/vue3-vite'
import { mergeConfig } from 'vite'
import remarkGfm from 'remark-gfm'
import packageJson from '../package.json' with { type: 'json' }

const isDev = process.env.NODE_ENV === 'development'
// Contenus internes de l'équipe : affichés en local et sur les environnements qui définissent
// SYNAPSE_INTERNAL=true (site de dev et deploy previews).
// Netlify lance `build-storybook` pour tous ses environnements : NODE_ENV ne les distingue pas.
// Éteint par défaut : la prod et Chromatic, qui ne définissent pas la variable, ne publient rien de tout cela.
const showInternal = isDev || process.env.SYNAPSE_INTERNAL === 'true'
// Panneau de conformité : outil de travail de l'équipe.
const showConformitePanel = showInternal
// Panneau Figma : maquettes de travail, non publiées.
const showFigmaPanel = showInternal
// Docgen server (données de @storybook/addon-mcp) : il double la mémoire du build
// (~11 Go contre ~6 Go mesurés en local), ce qui sature les builds Netlify. Coupé sur Netlify,
// qui définit NETLIFY=true ; conservé en local et sur les autres environnements.
const enableDocgenServer = process.env.NETLIFY !== 'true'
// Version affichée par le sélecteur (addons/versions). Vide sur le site de développement :
// son contenu ne correspond à aucune version publiée.
const docVersion = showInternal ? '' : packageJson.version
// Anciennes versions (site Netlify synapse-versions) : seule la dernière doit apparaître
// dans les moteurs de recherche.
const robotsMeta = process.env.SITE_NAME === 'synapse-versions' ? '<meta name="robots" content="noindex">' : ''

// Composants internes (matrice de conformité) et documentation de l'équipe (doc/).
const internalComponents = ['ComponentStatusTable']
const internalDocs = ['../doc/**/*.mdx']

const stories = [
	// Tous les dossiers de src/ sauf components/
	'../src/!(components)/**/*.mdx',
	'../src/!(components)/**/*.stories.@(js|jsx|mjs|ts|tsx)',

	// components/ sauf les composants internes
	`../src/components/!(${internalComponents.join('|')})/**/*.mdx`,
	`../src/components/!(${internalComponents.join('|')})/**/*.stories.@(js|jsx|mjs|ts|tsx)`,
]

if (showInternal) {
	stories.push(
		...internalDocs,
		...internalComponents.flatMap(name => [
			`../src/components/${name}/**/*.mdx`,
			`../src/components/${name}/**/*.stories.@(js|jsx|mjs|ts|tsx)`,
		]),
	)
}

const config: StorybookConfig = {
	stories,
	staticDirs: ['./public'],
	features: {
		// Hide the "Get started" onboarding checklist card in the sidebar.
		sidebarOnboardingChecklist: false,
		// Needed by '@storybook/addon-mcp'
		componentsManifest: true,
		docgenServer: enableDocgenServer,
	},
	// Le manager est bundlé à part : la décision lui passe par le <head>.
	managerHead: head => `${head}<meta name="synapse-conformite" content="${showConformitePanel}"><meta name="synapse-figma" content="${showFigmaPanel}"><meta name="synapse-doc-version" content="${docVersion}">${robotsMeta}`,
	addons: [
		'@storybook/addon-links',
		'@jls-digital/storybook-addon-code',
		'@storybook/addon-queryparams',
		'@storybook/addon-a11y',
		{
			name: '@storybook/addon-docs',
			options: {
				mdxPluginOptions: {
					mdxCompileOptions: {
						remarkPlugins: [remarkGfm], // doit être présent
					},
				},
			},
		},
		'@storybook/addon-mcp',
		// '@storybook/addon-designs' est enregistré via manager.ts (addons/designs) pour que son panneau soit le dernier
	],
	framework: {
		name: '@storybook/vue3-vite',
		options: {
			// tsconfig.json n'a que des références : le checker a besoin de celui qui inclut src/.
			docgen: { plugin: 'vue-component-meta', tsconfig: 'tsconfig.app.json' },
		},
	},
	async viteFinal(baseConfig) {
		return mergeConfig(baseConfig, {
			// La preview est bundlée à part : la décision lui passe par cette constante (voir preview.ts).
			define: {
				__SYNAPSE_SHOW_INTERNAL__: JSON.stringify(showInternal),
			},
			optimizeDeps: {
				exclude: [
					'@storybook/addon-docs',
					'@storybook/addon-docs/preview',
					'@storybook/addon-docs/blocks',
					'@storybook/vue3/dist/entry-preview-docs.mjs',
				],
			},
		})
	},
	storySorts: [{
		method: 'alphabetical',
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
	}],
}
export default config
