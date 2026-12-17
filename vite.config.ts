import { fileURLToPath, URL } from 'node:url'
import { resolve } from 'node:path'
import { defineConfig } from 'vite'
import dts from 'vite-plugin-dts'
import vue from '@vitejs/plugin-vue'
import vuetify, { transformAssetUrls } from 'vite-plugin-vuetify'
import libAssetsPlugin from '@laynezh/vite-plugin-lib-assets'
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
			outDir: 'dist',
			tsconfigPath: 'tsconfig.dts.json',
			rollupTypes: false,
			insertTypesEntry: true,
			copyDtsFiles: true,
			cleanVueFileName: true,
			aliasesExclude: [/vuetify/],
		}),
		vue({
			template: {
				transformAssetUrls,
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
				'design-system-v3': resolve(__dirname, 'src/main.ts'),
				'vuetifyConfig': resolve(__dirname, 'src/vuetifyConfig.ts'),
				'vuetifyOptions': resolve(__dirname, 'src/vuetifyOptions.ts'),
				'lab': resolve(__dirname, 'src/lab/index.ts'),
			},
			name: 'DesignSystemV3',
			cssFileName: 'synapse',
			formats: ['es'],
			fileName: (format, entryAlias) => `${entryAlias}.js`,
		},
		chunkSizeWarningLimit: 4000,
		rollupOptions: {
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
	},
	css: {
		preprocessorOptions: {
			scss: {
				api: 'modern-compiler',
			},
			sass: {
				api: 'modern-compiler',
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
