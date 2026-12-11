import { createHash, randomUUID } from 'node:crypto'
import { execFileSync } from 'node:child_process'
import { readFile, mkdir, writeFile, rename, open, unlink } from 'node:fs/promises'
import { join } from 'node:path'
import { JSDOM } from 'jsdom'
import { releaseChanges } from './releases.mjs'
import { diff } from './diff.mjs'
export { diff } from './diff.mjs'

export const excluded = ['nav', 'footer', 'aside', 'script', 'style', 'noscript', '[role="navigation"]', '[role="contentinfo"]', '[hidden]', '[aria-hidden="true"]']
export const hash = value => createHash('sha256').update(value).digest('hex')
const normalizerVersion = 1

export async function readJson(path, fallback) {
	try {
		return JSON.parse(await readFile(path, 'utf8'))
	}
	catch (error) {
		if (error.code === 'ENOENT' && fallback !== undefined) return fallback
		throw error
	}
}

export async function atomicJson(path, value) {
	const temporary = `${path}.${randomUUID()}.tmp`
	await writeFile(temporary, JSON.stringify(value, null, 2))
	await rename(temporary, path)
}

export async function locked(directory, action) {
	await mkdir(directory, { recursive: true })
	const path = join(directory, 'write.lock')
	let lock
	try {
		lock = await open(path, 'wx')
	}
	catch (error) {
		if (error.code === 'EEXIST') throw new Error('Une écriture est déjà en cours (write.lock).')
		throw error
	}
	try {
		return await action()
	}
	finally {
		await lock.close()
		await unlink(path)
	}
}

export function loadGraph(config, root) {
	const commit = execFileSync('git', ['rev-parse', '--verify', config.graphRef], { cwd: root, encoding: 'utf8' }).trim()
	const graph = JSON.parse(execFileSync('git', ['show', `${commit}:${config.graphPath}`], { cwd: root, encoding: 'utf8', maxBuffer: 20_000_000 }))
	if (!Array.isArray(graph.components)) throw new Error('Cartographie invalide')
	return { ...graph, commit, ref: config.graphRef, path: config.graphPath }
}

export function normalize(html) {
	const dom = new JSDOM(html)
	try {
		const document = dom.window.document
		for (const node of document.querySelectorAll(excluded.join(','))) node.remove()
		const root = document.querySelector('main, [role="main"], article') ?? document.body
		// Conserve les cibles de liens : une migration de documentation est utile.
		for (const link of root.querySelectorAll('a[href]')) {
			const href = link.getAttribute('href')
			if (href && !href.startsWith('#')) link.append(document.createTextNode(` (${href})`))
		}
		const lines = []
		let buffer = ''
		const flush = () => {
			const line = buffer.normalize('NFC').replace(/\s+/gu, ' ').trim()
			if (line) lines.push(line)
			buffer = ''
		}
		const blocks = /^(H[1-6]|P|LI|DIV|SECTION|ARTICLE|MAIN|TR|UL|OL|DL|DT|DD|BLOCKQUOTE|BR)$/
		const visit = (node) => {
			if (node.nodeType === 3) {
				buffer += node.textContent
				return
			}
			if (node.tagName === 'PRE') {
				flush()
				lines.push(`code: ${node.textContent.replace(/\r\n/g, '\n').trimEnd()}`)
				return
			}
			if (blocks.test(node.tagName)) flush()
			for (const child of node.childNodes) visit(child)
			if (['TD', 'TH'].includes(node.tagName)) buffer += ' | '
			if (blocks.test(node.tagName)) flush()
		}
		visit(root)
		flush()
		const text = lines.join('\n')
		if (text.length < 20) throw new Error('Contenu vide ou trop court : référence conservée')
		return text
	}
	finally { dom.window.close() }
}

export function impacts(graph, symbols) {
	const found = new Map()
	const parents = new Map()
	const queue = []
	for (const component of graph.components) {
		for (const edge of component.deps) {
			if (!parents.has(edge.target)) parents.set(edge.target, new Set())
			parents.get(edge.target).add(component.name)
		}
		const matches = component.vuetify.filter(api => symbols.includes('*') || symbols.includes(api.name)).map(api => api.name)
		if (matches.length) {
			const cause = { path: [component.name], symbols: matches, direct: true }
			found.set(component.name, { component: component.name, ...cause, causes: [cause] })
			queue.push({ component: component.name, origin: component.name, cause })
		}
	}
	for (let i = 0; i < queue.length; i++) {
		const child = queue[i]
		for (const parent of parents.get(child.component) ?? []) {
			let impact = found.get(parent)
			if (impact?.causes.some(cause => cause.path.at(-1) === child.origin)) continue
			const cause = { path: [parent, ...child.cause.path], symbols: child.cause.symbols, direct: false }
			if (!impact) {
				impact = { component: parent, ...cause, causes: [] }
				found.set(parent, impact)
			}
			impact.causes.push(cause)
			impact.symbols = [...new Set([...impact.symbols, ...cause.symbols])]
			queue.push({ component: parent, origin: child.origin, cause })
		}
	}
	return [...found.values()]
}

export async function tinyfetch(source, { apiKey = process.env.TINYFISH_API_KEY, fetcher = fetch } = {}) {
	if (!apiKey) throw new Error('TINYFISH_API_KEY manquante ; utiliser la démonstration sans clé.')
	const response = await fetcher('https://api.fetch.tinyfish.ai', {
		method: 'POST',
		headers: { 'Content-Type': 'application/json', 'X-API-Key': apiKey },
		body: JSON.stringify({ urls: [source.url], format: 'html', ttl: 0, include_selectors: source.selectors ?? ['main'], exclude_selectors: excluded, per_url_timeout_ms: 45000 }),
		signal: AbortSignal.timeout(150000),
	})
	if (!response.ok) throw new Error(`TinyFetch HTTP ${response.status}`)
	const payload = await response.json()
	const failure = payload.errors?.find(item => item.url === source.url)
	if (failure) throw new Error(`TinyFetch : ${failure.error}`)
	const result = payload.results?.find(item => item.url === source.url)
	if (typeof result?.text !== 'string' || result.format !== 'html') throw new Error('Réponse TinyFetch HTML attendue')
	return { raw: result.text, finalUrl: result.final_url ?? source.url, provider: 'tinyfetch', requestId: payload.request_id ?? null }
}

export const emptyState = () => ({ schemaVersion: 1, references: {}, alerts: [], runs: [] })

export function mentionedSymbols(text) {
	const matches = text.match(/\b(?:V[A-Z][A-Za-z0-9]+|v-[a-z][a-z0-9]*(?:-[a-z0-9]+)*)\b/g) ?? []
	return [...new Set(matches.map(symbol => symbol.startsWith('v-')
		? `V${symbol.slice(2).split('-').map(part => part[0].toUpperCase() + part.slice(1)).join('')}`
		: symbol))]
}

export function releaseScope(text) {
	const detectedSymbols = mentionedSymbols(text)
	const entries = text.split(/\r?\n|(?<=[.!?])\s+(?=[A-Z])/u).map(line => line.trim()).filter(line => line && !/^#{1,6}\s|^\*\*Full Changelog\*\*:/i.test(line))
	const global = entries.some(line => /\b(global(?:ly)?|all components|across (?:all |the )?components|tous les composants)\b/i.test(line))
	const uncertain = !detectedSymbols.length || entries.some(line => !mentionedSymbols(line).length)
	const scope = global ? 'global' : uncertain ? 'uncertain' : 'targeted'
	return {
		scope, detectedSymbols, symbols: scope === 'targeted' ? detectedSymbols : ['*'],
		scopeReason: global
			? 'Un changement global est mentionné ; les usages Vuetify du catalogue sont inclus par précaution.'
			: uncertain
				? 'Au moins une entrée ne peut pas être rattachée à un composant ; les usages Vuetify du catalogue sont inclus par précaution.'
				: 'Les entrées sont rattachées aux symboles détectés ; ce rapprochement reste à confirmer.',
	}
}

export function classify(source, changes) {
	const changed = [...changes.added, ...changes.removed].map(block => block.text).join(' ')
	if (/focus|keyboard|aria-|tabindex|contrast|clavier|accessib|échap/i.test(changed)) return { category: 'Clavier / accessibilité à vérifier', priority: 'Prioritaire' }
	if (source.kind === 'presentation') return { category: 'Style / présentation', priority: 'Vérification visuelle' }
	if (/deprecat|breaking|removed|renamed|migration/i.test(changed)) return { category: 'API / migration', priority: 'Prioritaire' }
	return { category: 'Documentation / comportement', priority: 'À qualifier' }
}

export async function collect({ directory, config, graph, versions, collector = tinyfetch, now = () => new Date().toISOString() }) {
	return locked(directory, async () => {
		const state = await readJson(join(directory, 'state.json'), emptyState())
		const run = { id: randomUUID(), at: now(), sources: [] }
		await mkdir(join(directory, 'snapshots'), { recursive: true })
		for (const source of config.sources) {
			try {
				const collected = await collector(source)
				const text = ['presentation', 'releases'].includes(source.kind) ? collected.raw.replace(/\r\n/g, '\n') : normalize(collected.raw)
				if (!text.trim()) throw new Error('Contenu vide : référence conservée')
				const fingerprint = hash(JSON.stringify({ url: source.url, kind: source.kind, provider: collected.provider, coverage: collected.coverage, selectors: source.selectors ?? ['main'], excluded, normalizerVersion }))
				const previousId = state.references[source.id]
				const previous = previousId ? await readJson(join(directory, 'snapshots', `${previousId}.json`)) : null
				const compatible = previous?.fingerprint === fingerprint
				const changes = compatible && source.kind !== 'releases' ? diff(previous.text, text) : null
				const snapshot = {
					id: randomUUID(), sourceId: source.id, at: now(), url: source.url, ...collected,
					text, hash: hash(text), rawHash: hash(collected.raw), fingerprint,
					graph: { commit: graph.commit, ref: graph.ref, generatedAt: graph.generatedAt }, versions,
				}
				await atomicJson(join(directory, 'snapshots', `${snapshot.id}.json`), snapshot)
				let status = compatible ? 'inchangé' : 'référence initialisée'
				const groups = !compatible
					? []
					: source.kind === 'releases'
						? releaseChanges(previous.releases, collected.releases)
						: changes && (changes.added.length || changes.removed.length) ? [{ changes }] : []
				for (const group of groups) {
					status = 'changement détecté'
					const changedText = [...group.changes.added, ...group.changes.removed].map(block => block.text).join(' ')
					const scope = source.kind === 'releases' ? releaseScope(group.text ?? changedText) : {}
					const alertSource = { ...source, url: group.url ?? source.url, ...scope }
					state.alerts.push({
						id: randomUUID(), at: snapshot.at, source: alertSource, before: previous.id, after: snapshot.id,
						beforeAt: previous.at, afterAt: snapshot.at, hashes: [previous.hash, snapshot.hash],
						changes: group.changes, vuetifyVersions: group.version ? [group.version] : [],
						classification: classify(source, group.changes), impacts: impacts(graph, alertSource.symbols), graph: snapshot.graph, versions,
						status: 'pending', decisions: [],
					})
				}
				state.references[source.id] = snapshot.id
				run.sources.push({ id: source.id, status, snapshot: snapshot.id, coverage: collected.coverage, warnings: collected.warnings })
			}
			catch (error) { run.sources.push({ id: source.id, status: 'erreur', error: error.message }) }
		}
		state.runs.push(run)
		await atomicJson(join(directory, 'state.json'), state)
		return { state, run }
	})
}

export async function decide(directory, id, status, reviewer, comment) {
	if (!['accepted', 'dismissed', 'pending'].includes(status)) throw new Error('Décision invalide')
	if (!reviewer?.trim() || !comment?.trim()) throw new Error('Nom et justification obligatoires')
	if (reviewer.length > 100 || comment.length > 2000) throw new Error('Nom ou justification trop long')
	return locked(directory, async () => {
		const state = await readJson(join(directory, 'state.json'))
		const alert = state.alerts.find(item => item.id === id)
		if (!alert) throw new Error('Alerte inconnue')
		alert.status = status
		alert.decisions.push({ status, reviewer: reviewer.trim(), comment: comment.trim(), at: new Date().toISOString() })
		await atomicJson(join(directory, 'state.json'), state)
	})
}
