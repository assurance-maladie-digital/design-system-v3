import { defineConfig } from 'vitest/config'

export default defineConfig({
	test: { include: ['dev/veille/tests/*.spec.mjs'], environment: 'node', coverage: { enabled: false } },
})
