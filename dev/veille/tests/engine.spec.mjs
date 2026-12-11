import { afterEach, describe, expect, it } from 'vitest'
import { mkdtemp, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { collect, decide, diff, impacts, normalize, readJson, tinyfetch } from '../engine.mjs'

const source = { id: 'dialog', label: 'Dialogues', url: 'https://example.com/dialog', symbols: ['VDialog'], checks: ['Vérifier le focus'] }
const graph = { commit: 'abc', ref: 'test', generatedAt: '2026-12-11T09:00:00Z', components: [
	{ name: 'DialogBox', vuetify: [{ name: 'VDialog' }], deps: [{ target: 'Container' }] },
	{ name: 'Container', vuetify: [], deps: [{ target: 'DialogBox' }] },
	{ name: 'Unrelated', vuetify: [], deps: [] },
] }
const directories = []
const temporary = async () => {
	const directory = await mkdtemp(join(tmpdir(), 'synapse-watch-'))
	directories.push(directory)
	return directory
}
afterEach(async () => {
	await Promise.all(directories.splice(0).map(directory => rm(directory, { recursive: true, force: true })))
})

describe('comparaison documentaire', () => {
	it('ignore menus, styles et espaces mais conserve nombres, liens et code', () => {
		const html = '<nav>Menu</nav><main><p class="old">Valeur <b>10</b> secondes.</p><div>Texte utile sans paragraphe.</div><pre>  const X = 1</pre></main><footer>2025</footer>'
		expect(normalize(html)).toBe(normalize(html.replace('Menu', 'Nouveau menu').replace('old', 'new').replace('Valeur ', 'Valeur   ').replace('2025', '2026')))
		expect(normalize(html)).toContain('Texte utile sans paragraphe.')
		expect(normalize(html)).not.toBe(normalize(html.replace('10', '20')))
		expect(normalize(html)).not.toBe(normalize(html.replace('  const', ' const')))
		expect(normalize('<main><p>Documentation <a href="/v1">version stable</a></p></main>')).not.toBe(normalize('<main><p>Documentation <a href="/v2">version stable</a></p></main>'))
	})
	it('détecte suppressions, doublons et déplacements dans leur ordre', () => {
		expect(diff('a\nb\na', 'a\na\nb')).toEqual({ added: [{ line: 2, text: 'a' }], removed: [{ line: 3, text: 'a' }] })
		expect(diff('a\nb', 'a')).toEqual({ removed: [{ line: 2, text: 'b' }], added: [] })
	})
	it('propage les impacts et termine malgré un cycle', () => {
		expect(impacts(graph, ['VDialog'])).toMatchObject([
			{ component: 'DialogBox', direct: true, path: ['DialogBox'], symbols: ['VDialog'] },
			{ component: 'Container', direct: false, path: ['Container', 'DialogBox'], symbols: ['VDialog'] },
		])
		expect(impacts(graph, ['Unknown'])).toEqual([])
	})
})

describe('collecte et décisions persistantes', () => {
	it('initialise, ignore le cosmétique, alerte puis conserve une décision lors des collectes suivantes', async () => {
		const directory = await temporary()
		let content = '<main><p>La fermeture conserve le focus.</p></main>'
		const options = { directory, config: { sources: [source] }, graph, versions: { vuetify: '3.12.2' }, collector: async () => ({ raw: content, provider: 'test' }) }
		let result = await collect(options)
		expect(result.state.alerts).toHaveLength(0)
		content = '<nav>Menu modifié</nav><main class="new"><p>La fermeture conserve le focus.</p></main>'
		result = await collect(options)
		expect(result.run.sources[0].status).toBe('inchangé')
		content = '<main><p>La fermeture restitue le focus.</p></main>'
		result = await collect(options)
		expect(result.state.alerts).toHaveLength(1)
		const alert = result.state.alerts[0]
		expect(alert.impacts.map(impact => impact.component)).toEqual(['DialogBox', 'Container'])
		const evidence = await readJson(join(directory, 'snapshots', `${alert.after}.json`))
		expect(evidence.raw).toBe(content)
		expect(evidence.graph.commit).toBe('abc')
		await decide(directory, alert.id, 'accepted', 'Équipe', 'Ajouter le test de restitution du focus')
		result = await collect(options)
		expect(result.state.alerts).toHaveLength(1)
		expect(result.state.alerts[0].status).toBe('accepted')
		expect(result.state.alerts[0].decisions).toHaveLength(1)
		await expect(decide(directory, alert.id, 'accepted', ' ', 'motif')).rejects.toThrow('obligatoires')
		await decide(directory, alert.id, 'pending', 'Équipe', 'À réexaminer')
		expect((await readJson(join(directory, 'state.json'))).alerts[0].decisions).toHaveLength(2)
	})
	it('élargit aussi les impacts des notes de release modifiées lors de la veille', async () => {
		const directory = await temporary()
		let body = 'VDialog: fix focus'
		const options = { directory, config: { sources: [{ ...source, kind: 'releases', symbols: ['*'] }] }, graph, versions: {}, collector: async () => {
			const releases = [{ version: '3.12.3', title: 'Version 3.12.3', body, url: source.url }]
			return { raw: JSON.stringify(releases), releases, provider: 'test' }
		} }
		await collect(options)
		body += '\nGlobal theme tokens changed for all components.'
		const { state } = await collect(options)
		expect(state.alerts).toHaveLength(1)
		expect(state.alerts[0].source.scope).toBe('global')
		expect(state.alerts[0].source.symbols).toEqual(['*'])
	})
	it('préserve les références en échec, continue les autres sources et réinitialise si le périmètre change', async () => {
		const directory = await temporary()
		const options = { directory, config: { sources: [source, { ...source, id: 'second' }] }, graph, versions: {}, collector: async () => ({ raw: '<main><p>Texte documentaire de référence.</p></main>' }) }
		const first = await collect(options)
		const result = await collect({ ...options, collector: async (item) => {
			if (item.id === 'dialog') throw new Error('timeout')
			return { raw: '<main><p>Nouveau texte documentaire utile.</p></main>' }
		} })
		expect(result.state.references.dialog).toBe(first.state.references.dialog)
		expect(result.run.sources.map(item => item.status)).toEqual(['erreur', 'changement détecté'])
		expect(result.state.alerts).toHaveLength(1)
		const reset = await collect({ ...options, config: { sources: [{ ...source, url: 'https://example.com/new' }] } })
		expect(reset.run.sources[0].status).toBe('référence initialisée')
		expect(reset.state.alerts).toHaveLength(1)
		const blank = await collect({ ...options, collector: async () => ({ raw: '<main></main>' }) })
		expect(blank.run.sources.every(item => item.status === 'erreur')).toBe(true)
	})
})

describe('contrat TinyFetch', () => {
	it('utilise le contrat REST documenté sans stocker la clé', async () => {
		let request
		const result = await tinyfetch(source, { apiKey: 'secret', fetcher: async (url, options) => {
			request = { url, options }
			return { ok: true, json: async () => ({ results: [{ url: source.url, final_url: source.url, format: 'html', text: '<p>documentation</p>' }], errors: [] }) }
		} })
		expect(request.url).toBe('https://api.fetch.tinyfish.ai')
		expect(JSON.parse(request.options.body)).toMatchObject({ urls: [source.url], format: 'html', ttl: 0, include_selectors: ['main'] })
		expect(JSON.stringify(result)).not.toContain('secret')
	})
	it('refuse les erreurs par URL même sur HTTP 200 et les réponses invalides', async () => {
		await expect(tinyfetch(source, { apiKey: 'test', fetcher: async () => ({ ok: true, json: async () => ({ results: [], errors: [{ url: source.url, error: 'selector_not_matched' }] }) }) })).rejects.toThrow('selector_not_matched')
		await expect(tinyfetch(source, { apiKey: 'test', fetcher: async () => ({ ok: true, json: async () => ({ results: [] }) }) })).rejects.toThrow('HTML attendue')
		await expect(tinyfetch(source, { apiKey: 'test', fetcher: async () => ({ ok: false, status: 429 }) })).rejects.toThrow('429')
	})
})
