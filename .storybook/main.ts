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
		// Coupé sur Netlify (NETLIFY=true), dont il sature la mémoire
		experimentalDocgenServer: process.env.NETLIFY !== 'true',
	},
	// Le manager est bundlé à part : la décision lui passe par le <head>.
	managerHead: head => `${head}<meta name="synapse-conformite" content="${showConformitePanel}"><meta name="synapse-figma" content="${showFigmaPanel}"><meta name="synapse-doc-version" content="${packageJson.version}">`,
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
