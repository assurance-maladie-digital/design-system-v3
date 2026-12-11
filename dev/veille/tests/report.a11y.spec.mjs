// @vitest-environment jsdom
import { afterEach, expect, it } from 'vitest'
import { axe } from 'vitest-axe'
import { emptyState } from '../engine.mjs'
import { renderReport } from '../report.mjs'

afterEach(() => {
	document.documentElement.innerHTML = '<head></head><body></body>'
})

const alert = {
	id: 'example', at: '2026-12-11T09:00:00Z', beforeAt: '2026-12-10T09:00:00Z', afterAt: '2026-12-11T09:00:00Z',
	source: { label: '<script>danger</script>', url: 'javascript:alert(1)', symbols: ['VDialog'], checks: ['Vérifier le focus'] },
	before: 'before', after: 'after', hashes: ['abc', 'def'],
	changes: { removed: [{ line: 1, text: '<img src=x onerror=alert(1)>' }], added: [{ line: 1, text: 'Nouveau contenu' }] },
	impacts: [{ component: 'DialogBox', direct: true, path: ['DialogBox'], symbols: ['VDialog'] }],
	graph: { ref: 'test', commit: 'abc', generatedAt: '2026-12-10T09:00:00Z' }, versions: { vuetify: '3.12.2' }, status: 'pending', decisions: [],
}

for (const state of [emptyState(), { ...emptyState(), alerts: [alert] }, { ...emptyState(), alerts: [{ ...alert, status: 'accepted', decisions: [{ status: 'accepted', reviewer: 'Équipe', comment: 'Test prévu', at: alert.at }] }], runs: [{ at: alert.at, sources: [{ id: 'test', status: 'erreur', error: 'timeout' }] }] }]) {
	it(`présente une page sans violation axe — ${state.alerts[0]?.status ?? 'vide'}`, async () => {
		const html = renderReport(state, { demo: true, token: 'test' })
		document.open()
		document.write(html)
		document.close()
		expect(document.querySelector('script')).toBeNull()
		expect(document.querySelector('img')).toBeNull()
		expect(document.querySelector('a[href^="javascript:"]')).toBeNull()
		const result = await axe(document.documentElement)
		expect(result.violations).toEqual([])
	})
}
