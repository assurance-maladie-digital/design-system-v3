import config from '../../eslint.config.js'

export default [...config, {
	files: ['dev/veille/**/*.mjs'],
	languageOptions: { globals: { process: 'readonly', fetch: 'readonly', URL: 'readonly', AbortSignal: 'readonly', TextDecoder: 'readonly', Response: 'readonly' } },
}]
