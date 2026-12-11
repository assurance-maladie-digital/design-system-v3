import { afterEach, expect, it } from 'vitest'
import { mkdtemp, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { assessUpgrade, compareVersions, fetchUpgradeReleases } from '../upgrade.mjs'
import { releaseChanges } from '../releases.mjs'
import { impacts, mentionedSymbols, readJson } from '../engine.mjs'
import { collectPresentation } from '../presentation.mjs'
import { renderReport } from '../report.mjs'

const directories = []
afterEach(async () => {
	await Promise.all(directories.splice(0).map(directory => rm(directory, { recursive: true, force: true })))
})
const release = (version, body = 'VDialog: focus changed') => ({ tag_name: `v${version}`, name: version, body, html_url: `https://github.com/vuetifyjs/vuetify/releases/tag/v${version}`, published_at: '2026-12-11T09:00:00Z' })

it('ne transforme pas un composant Vuetify absent du catalogue en impact sur tous les composants', () => {
	const symbols = mentionedSymbols('Revert perf(VTreeview): avoid re-renders')
	expect(symbols).toEqual(['VTreeview'])
	expect(impacts({ components: [{ name: 'DialogBox', vuetify: [{ name: 'VDialog' }], deps: [] }] }, symbols)).toEqual([])
})

it('reconnaît les variantes kebab-case sans élargir un symbole inconnu', () => {
	expect(mentionedSymbols('v-dialog, VDialog, v-data-table et v-treeview')).toEqual(['VDialog', 'VDataTable', 'VTreeview'])
})

it.each([
	['VDialog: fix focus.\nGlobal theme tokens changed for all components.', 'global', ['DialogBox', 'TextField']],
	['- VDialog: fix focus\n- Fix shared rendering behaviour', 'uncertain', ['DialogBox', 'TextField']],
	['### Bug Fixes\n- **v-dialog:** fix focus', 'targeted', ['DialogBox']],
	['VTreeview: fix selection', 'targeted', []],
])('qualifie le périmètre de la release : %s', async (body, scope, components) => {
	const directory = await mkdtemp(join(tmpdir(), 'synapse-scope-'))
	directories.push(directory)
	await assessUpgrade({ directory, from: '3.12.2', to: '3.12.3', versions: {},
		graph: { commit: 'abc', ref: 'test', components: [
			{ name: 'DialogBox', vuetify: [{ name: 'VDialog' }], deps: [] },
			{ name: 'TextField', vuetify: [{ name: 'VTextField' }], deps: [] },
		] },
		fetcher: async () => new Response(JSON.stringify([release('3.12.3', body)])),
	})
	const state = await readJson(join(directory, 'state.json'))
	expect(state.alerts[0].source.scope).toBe(scope)
	expect(state.alerts[0].impacts.map(impact => impact.component)).toEqual(components)
	expect(renderReport(state)).toContain(scope === 'targeted' ? 'Périmètre ciblé' : 'Périmètre élargi')
})

it('conserve les causes multiples, y compris pour un composant directement concerné et un cycle', () => {
	const graph = { components: [
		{ name: 'DialogBox', vuetify: [{ name: 'VDialog' }], deps: [{ target: 'Page' }] },
		{ name: 'TextField', vuetify: [{ name: 'VTextField' }], deps: [] },
		{ name: 'Page', vuetify: [], deps: [{ target: 'DialogBox' }, { target: 'TextField' }] },
		{ name: 'App', vuetify: [], deps: [{ target: 'Page' }] },
	] }
	const result = impacts(graph, ['VDialog', 'VTextField'])
	for (const name of ['DialogBox', 'Page', 'App']) {
		const impact = result.find(item => item.component === name)
		expect(impact.symbols).toEqual(['VDialog', 'VTextField'])
		expect(impact.causes).toHaveLength(2)
		expect(impact.causes.every(cause => new Set(cause.path).size === cause.path.length)).toBe(true)
	}
	expect(result.find(item => item.component === 'Page').causes).toEqual([
		{ path: ['Page', 'DialogBox'], symbols: ['VDialog'], direct: false },
		{ path: ['Page', 'TextField'], symbols: ['VTextField'], direct: false },
	])
})

it('sélectionne toutes les versions intermédiaires paginées, exclut départ, versions supérieures et préversions', async () => {
	const pages = [
		[release('3.13.0'), release('3.12.3'), { ...release('3.12.4'), prerelease: true }],
		[release('3.12.1'), release('3.12.0'), release('3.12.2')],
	]
	let page = 0
	const result = await fetchUpgradeReleases('3.12.0', '3.12.3', { fetcher: async () => {
		const current = page++
		return new Response(JSON.stringify(pages[current]), { headers: current === 0 ? { link: '<next>; rel="next"' } : {} })
	} })
	// La cible n’est pas la dernière version de la première page.
	expect(result.map(item => item.version)).toEqual(['3.12.1', '3.12.2', '3.12.3'])
	expect(page).toBe(2)
	expect(compareVersions('3.9.9', '3.10.0')).toBeLessThan(0)
})

it('refuse cible inexistante, intervalle inversé, version imprécise et historique incomplet', async () => {
	await expect(fetchUpgradeReleases('3.12.2', '3.12.1')).rejects.toThrow('supérieure')
	await expect(fetchUpgradeReleases('^3.12.2', '3.12.3')).rejects.toThrow('exacte')
	await expect(fetchUpgradeReleases('3.12.2', '3.12.3', { fetcher: async () => new Response('[]') })).rejects.toThrow('absente')
	await expect(fetchUpgradeReleases('3.12.2', '3.12.3', { fetcher: async () => new Response('[]', { headers: { link: '<next>; rel="next"' } }) })).rejects.toThrow('historique incomplet')
	await expect(fetchUpgradeReleases('3.12.2', '3.12.3', { fetcher: async () => new Response('', { status: 429 }) })).rejects.toThrow('429')
})

it('enregistre immédiatement une évaluation, les preuves et les composants concernés sans attendre un changement futur', async () => {
	const directory = await mkdtemp(join(tmpdir(), 'synapse-upgrade-'))
	directories.push(directory)
	const assessment = await assessUpgrade({ directory, from: '3.12.0', to: '3.12.2', versions: { vuetify: '3.12.0' },
		graph: { commit: 'abc', ref: 'carto', generatedAt: '2026-12-11T09:00:00Z', components: [{ name: 'DialogBox', vuetify: [{ name: 'VDialog' }], deps: [] }] },
		fetcher: async () => new Response(JSON.stringify([release('3.12.1'), release('3.12.2'), release('3.13.0')])),
	})
	const state = await readJson(join(directory, 'state.json'))
	expect(assessment.releaseCount).toBe(2)
	expect(state.alerts.map(item => item.vuetifyVersions)).toEqual([['3.12.1'], ['3.12.2']])
	expect(state.alerts.every(item => item.upgradeId === assessment.id && item.status === 'pending')).toBe(true)
	expect(state.alerts[0].impacts[0].component).toBe('DialogBox')
	expect((await readJson(join(directory, 'snapshots', `${state.alerts[0].after}.json`))).releases).toHaveLength(2)
	const html = renderReport(state, { version: '3.12.1', includeGeneral: false, upgrade: assessment.id })
	expect(html).toContain('1 alerte(s) affichée(s)')
	expect(html).toContain('historique GitHub entièrement parcouru')
})

it('ne transforme pas une pagination sortante en changement, détecte les notes éditées', () => {
	const old = { version: '3.12.1', title: 'Version 3.12.1', body: 'Ancien texte' }
	const current = { version: '3.12.2', title: 'Version 3.12.2', body: 'Texte stable' }
	expect(releaseChanges([old, current], [current])).toEqual([])
	expect(releaseChanges([current], [{ ...current, body: 'Correction documentée' }])[0].version).toBe('3.12.2')
})

it('surveille CSS lié, imports, styles intégrés et classes, même si le contenu ne change pas', async () => {
	let padding = 16
	const fetcher = async url => new Response(url.endsWith('/sheet.css') ? `@import "more.css"; .dialog { padding: ${padding}px; }` : url.endsWith('/more.css') ? '.dialog:focus { outline: 3px solid; }' : '<head><link rel="stylesheet" href="/sheet.css"><style>.local { margin: 4px; }</style></head><body><main class="dialog"><p style="color: red">Texte identique</p></main></body>')
	const before = await collectPresentation({ url: 'https://example.com/doc' }, { fetcher })
	padding = 24
	const after = await collectPresentation({ url: 'https://example.com/doc' }, { fetcher })
	expect(before.raw).not.toBe(after.raw)
	expect(after.stylesheets).toHaveLength(2)
	expect(after.raw).toContain('outline: 3px solid')
	expect(after.raw).toContain('class=dialog')
	expect(after.raw).toContain('style=color: red')
})

it('signale un style inaccessible ou un contenu injecté uniquement par JS sans référence silencieuse', async () => {
	await expect(collectPresentation({ url: 'https://example.com' }, { fetcher: async () => new Response('<div id="app"></div>') })).rejects.toThrow('navigateur nécessaire')
	await expect(collectPresentation({ url: 'https://example.com' }, { fetcher: async url => url.endsWith('/sheet.css') ? new Response('', { status: 404 }) : new Response('<link rel="stylesheet" href="/sheet.css"><main>Texte</main>') })).rejects.toThrow('404')
})

it('réutilise le HTML rendu TinyFetch et signale une couverture CSS seule en son absence', async () => {
	const fetcher = async url => new Response(url.endsWith('/sheet.css') ? '.dialog { padding: 16px; }' : '<link rel="stylesheet" href="/sheet.css"><div id="app"></div>')
	const partial = await collectPresentation({ url: 'https://example.com' }, { fetcher })
	expect(partial.coverage).toBe('CSS uniquement')
	expect(partial.warnings).toHaveLength(1)
	const rendered = await collectPresentation({ url: 'https://example.com' }, { fetcher, renderedHtml: '<main class="dialog"><p style="margin: 4px">Texte</p></main>' })
	expect(rendered.coverage).toBe('CSS et attributs HTML')
	expect(rendered.raw).toContain('class=dialog')
})
