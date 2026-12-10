import type { StorybookConfig } from '@storybook/vue3-vite'
import { mergeConfig } from 'vite'
import remarkGfm from 'remark-gfm'

const isDev = process.env.NODE_ENV === 'development'
// Outil de travail local : aucun Storybook déployé ne doit le porter, et
// Netlify lance `build-storybook` pour tous ses environnements.
const showConformitePanel = isDev
// Même règle pour le panneau Figma : maquettes de travail, non publiées.
const showFigmaPanel = isDev

// Outils réservés au Storybook local, non publiés.
const devOnlyComponents = ['ComponentStatusTable']
// Documentation interne de l'équipe (doc/) : affichée en local et sur les environnements
// qui définissent SYNAPSE_INTERNAL_DOCS=true (site de dev et deploy previews).
// Éteint par défaut : la prod et Chromatic, qui ne définissent pas la variable, ne la publient pas.
const showInternalDocs = isDev || process.env.SYNAPSE_INTERNAL_DOCS === 'true'
const internalDocs = ['../doc/**/*.mdx']

const stories = [
	// Tous les dossiers de src/ sauf components/
	'../src/!(components)/**/*.mdx',
	'../src/!(components)/**/*.stories.@(js|jsx|mjs|ts|tsx)',

	// components/ sauf les composants réservés au dev
	`../src/components/!(${devOnlyComponents.join('|')})/**/*.mdx`,
	`../src/components/!(${devOnlyComponents.join('|')})/**/*.stories.@(js|jsx|mjs|ts|tsx)`,
]

if (showInternalDocs) {
	stories.push(...internalDocs)
}

if (isDev) {
	stories.push(
		...devOnlyComponents.flatMap(name => [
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
		experimentalDocgenServer: true,
	},
	// Le manager est bundlé à part : la décision lui passe par le <head>.
	managerHead: head => `${head}<meta name="synapse-conformite" content="${showConformitePanel}"><meta name="synapse-figma" content="${showFigmaPanel}">`,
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
			esbuild: {
				supported: {
					destructuring: true,
				},
			},
			optimizeDeps: {
				esbuildOptions: {
					supported: {
						destructuring: true,
					},
				},
				exclude: [
					'@storybook/addon-docs',
					'@storybook/addon-docs/preview',
					'@storybook/addon-docs/blocks',
					'@storybook/vue3/dist/entry-preview-docs.mjs',
				],
			},
		})
	},
}
export default config
