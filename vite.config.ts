import libAssetsPlugin from '@laynezh/vite-plugin-lib-assets'
import vue from '@vitejs/plugin-vue'
import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import dts from 'vite-plugin-dts'
import vuetify, { transformAssetUrls } from 'vite-plugin-vuetify'
import { coverageConfigDefaults } from 'vitest/config'

// https://vitejs.dev/config/
export default defineConfig({
	plugins: [
		libAssetsPlugin({
			// Only extract the header logos as real emitted files (instead of
			// being inlined as data URIs by Vite's library mode). Other assets
			// keep their default behaviour.
			include: /[\\/]assets[\\/]logos[\\/].*\.svg$/,
			name: 'logos/[name].[contenthash:8].[ext]',
		}),
		libAssetsPlugin({
			// Library mode ignores build.assetsInlineLimit and inlines every
			// asset, which put ~1 MB of illustrations into the JS. Emit images
			// above 4 KB (Vite's default limit) as files instead.
			include: /\.(svg|png|jpe?g|gif|webp|avif)$/,
			exclude: /[\\/]assets[\\/]logos[\\/]/,
			limit: 4096,
			name: 'images/[name].[contenthash:8].[ext]',
		}),
		dts({
			exclude: ['**/*.stories.ts', '**/*.spec.ts', '**/*.cy.ts', '**/tests/**', 'src/stories/**'],
			entryRoot: 'src',
			tsconfigPath: 'tsconfig.dts.json',
			bundleTypes: false,
			insertTypesEntry: false,
			copyDtsFiles: true,
			cleanVueFileName: true,
			aliasesExclude: [/vuetify/],
		}),
		vue({
			template: {
				transformAssetUrls,
				compilerOptions: {
					comments: false,
				},
			},
		}),
		vuetify({
			autoImport: true,
			styles: { configFile: 'src/assets/settings.scss' },
		}),
	],
	resolve: {
		alias: {
			'@': fileURLToPath(new URL('./src', import.meta.url)),
			'@tests': fileURLToPath(new URL('./tests', import.meta.url)),
		},
	},
	build: {
		lib: {
			entry: {
				'design-system-v3': fileURLToPath(new URL('./src/main.ts', import.meta.url)),
				'vuetifyConfig': fileURLToPath(new URL('./src/vuetifyConfig.ts', import.meta.url)),
				'vuetifyOptions': fileURLToPath(new URL('./src/vuetifyOptions.ts', import.meta.url)),
				'lab': fileURLToPath(new URL('./src/lab/index.ts', import.meta.url)),
			},
			name: 'DesignSystemV3',
			cssFileName: 'synapse',
			formats: ['es'],
			fileName: (format, entryAlias) => `${entryAlias}.js`,
		},
		chunkSizeWarningLimit: 4000,
		rolldownOptions: {
			external: ['vue', 'vue-router', /^vuetify/, '@mdi/js'],
			output: {
				globals: {
					'vue': 'Vue',
					'vuetify': 'Vuetify',
					'@mdi/js': 'mdi',
				},
			},
		},
	},
	test: {
		include: ['**/*.{test,spec}.?(c|m)[jt]s?(x)', '**/*.a11y.spec.ts'],
		environment: 'happy-dom',
		isolate: true,
		maxConcurrency: process.env.CI ? 1 : 5,
		server: {
			deps: {
				inline: ['vuetify'],
			},
		},
		setupFiles: ['./tests/unit/setup.ts'],
		snapshotSerializers: [
			'./node_modules/vue3-snapshot-serializer/index.js',
		],
		coverage: {
			enabled: true,
			provider: 'v8',
			reportsDirectory: './tests/unit/coverage',
			include: [
				'src/components/**/*.{js,vue,ts}',
				'src/composables/**',
				'src/utils/**',
			],
			exclude: [
				'src/**/*.spec.{js,vue,ts}',
				'src/**/*.a11y.spec.ts',
				'src/**/*.cy.ts',
				'src/**/*.stories.*',
				'src/**/*.mdx',
				'src/**/*.mdx.old',
				'src/**/*.old',
				'src/**/*ExpertiseLevelEnum.ts*',
				'src/**/tests/data/*',
				'src/**/constants/*',
				'src/**/index.ts',
				'src/**/types.*',
				'src/main.ts',
				'src/components/TestA11y.vue',
				'src/components/Customs/SyIcon/SyIconAccessibility.vue',
				'src/components/Usages/Usages.vue',
				'src/components/customizableOptions.vue',
				'src/components/gridsTests.vue',
				'src/components/TestDesignTokensComponent/*',
				'src/components/DatePicker/docExamples/**',
				'src/components/DatePicker/playground/**',
				...coverageConfigDefaults.exclude,
			],
			/* thresholds: {
                branches: 80,
                functions: 80,
                lines: 80,
                statements: 80,
            }, */
		},
	},
})
