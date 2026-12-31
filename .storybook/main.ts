import type { StorybookConfig } from '@storybook/vue3-vite'
import { mergeConfig } from 'vite'
import remarkGfm from 'remark-gfm'
import packageJson from '../package.json' with { type: 'json' }

const isDev = process.env.NODE_ENV === 'development'
// Outil de travail local : aucun Storybook déployé ne doit le porter, et
// Netlify lance `build-storybook` pour tous ses environnements.
const showConformitePanel = isDev

const stories = [
	// Tous les dossiers de src/ sauf components/
	'../src/!(components)/**/*.mdx',
	'../src/!(components)/**/*.stories.@(js|jsx|mjs|ts|tsx)',

	// components/ sauf ComponentStatusTable/
	'../src/components/!(ComponentStatusTable)/**/*.mdx',
	'../src/components/!(ComponentStatusTable)/**/*.stories.@(js|jsx|mjs|ts|tsx)',
]

if (isDev) {
	stories.push(
		'../src/components/ComponentStatusTable/**/*.mdx',
		'../src/components/ComponentStatusTable/**/*.stories.@(js|jsx|mjs|ts|tsx)',
	)
}

const config: StorybookConfig = {
	stories,
	staticDirs: ['./public'],
	// Le manager est bundlé à part : la décision lui passe par le <head>.
	managerHead: head => `${head}<meta name="synapse-conformite" content="${showConformitePanel}"><meta name="synapse-doc-version" content="${packageJson.version}">`,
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
					'@storybook/addon-essentials/docs/preview',
					'@storybook/addon-essentials/docs/mdx-react-shim',
					'@storybook/addon-docs/blocks',
					'@storybook/vue3/dist/entry-preview-docs.mjs',
				],
			},
		})
	},
}
export default config
