import { fileURLToPath } from 'node:url'
import { resolve, join } from 'node:path'
import { collect, loadGraph, readJson, tinyfetch } from './engine.mjs'
import { createReviewServer } from './server.mjs'
import { collectPresentation, withPresentationSources } from './presentation.mjs'
import { collectReleases } from './releases.mjs'
import { assessUpgrade } from './upgrade.mjs'

const root = fileURLToPath(new URL('../../', import.meta.url))
const base = fileURLToPath(new URL('./', import.meta.url))
const [command, mode = 'demo', target] = process.argv.slice(2)

async function main() {
	try {
		process.loadEnvFile(join(base, 'tinyfish.env'))
	}
	catch (error) {
		if (error.code !== 'ENOENT') throw new Error('Impossible de charger le fichier local tinyfish.env')
	}
	if (command === 'serve') {
		if (!['live', 'demo'].includes(mode)) throw new Error('Mode attendu : demo ou live')
		const port = Number(process.env.VEILLE_PORT ?? 4178)
		const config = await readJson(resolve(process.env.VEILLE_CONFIG ?? join(base, 'sources.json')))
		const graph = loadGraph(config, root)
		const pkg = await readJson(join(root, 'package.json'))
		const server = createReviewServer(join(base, '.data', mode), { demo: mode === 'demo', graph, versions: pkg.peerDependencies })
		server.on('error', (error) => {
			process.stderr.write(`${error.message}\n`)
			process.exitCode = 1
		})
		server.listen(port, '127.0.0.1', () => process.stdout.write(`Veille ${mode} : http://127.0.0.1:${port}\n`))
		return
	}
	if (!['demo', 'collect', 'upgrade'].includes(command)) throw new Error('Usage : pnpm veille:demo | pnpm veille:collect | pnpm veille:serve [demo|live] | pnpm veille:upgrade départ cible')
	const config = withPresentationSources(await readJson(resolve(process.env.VEILLE_CONFIG ?? join(base, 'sources.json'))))
	if (command === 'collect' && process.argv[3]) {
		config.sources = config.sources.filter(source => source.id === mode || source.id === `${mode}-styles`)
	}
	if (!Array.isArray(config.sources) || !config.sources.length || new Set(config.sources.map(source => source.id)).size !== config.sources.length) throw new Error('Sources absentes ou identifiants dupliqués')
	for (const source of config.sources) {
		if (!/^[a-z0-9-]+$/.test(source.id) || !/^https:\/\//.test(source.url) || !source.symbols?.length || !source.checks?.length) throw new Error('Configuration de source invalide')
	}
	const graph = loadGraph(config, root)
	const pkg = await readJson(join(root, 'package.json'))
	const versions = { vue: pkg.peerDependencies.vue, vuetify: pkg.peerDependencies.vuetify }
	const directory = join(base, '.data', command === 'demo' ? 'demo' : 'live')
	const renderedPages = new Map()
	const options = { directory, config, graph, versions, collector: async (source) => {
		if (source.kind === 'presentation') return collectPresentation(source, { renderedHtml: renderedPages.get(source.url) })
		if (source.kind === 'releases') return collectReleases(source)
		const result = await tinyfetch(source)
		renderedPages.set(source.url, result.raw)
		return result
	} }
	if (command === 'upgrade') {
		const assessment = await assessUpgrade({ directory, from: mode, to: target ?? '', graph, versions })
		process.stdout.write(`${JSON.stringify(assessment, null, 2)}\nOuvrir avec pnpm veille:serve live\n`)
		return
	}
	if (command === 'demo') {
		const existing = await readJson(join(directory, 'state.json'), null)
		if (existing && config.sources.every(source => existing.references[source.id])) {
			process.stdout.write('Démonstration existante conservée. pnpm veille:serve pour consulter les décisions.\n')
			return
		}
		// Fixtures inventées pour tester le parcours, jamais présentées comme des releases réelles.
		for (let step = 0; step < 3; step++) {
			const { run } = await collect({ ...options, collector: async (source) => {
				if (source.kind === 'releases') {
					const releases = [
						{ version: '3.12.2', title: 'Release fictive 3.12.2', body: 'Fiction : documentation VDialog.', url: 'https://github.com/vuetifyjs/vuetify/releases', prerelease: false },
						...(step === 2 ? [{ version: '3.12.3', title: 'Release fictive 3.12.3', body: 'Fiction : VDialog focus restoration updated.', url: 'https://github.com/vuetifyjs/vuetify/releases', prerelease: false }] : []),
					]
					return { raw: JSON.stringify(releases), releases, finalUrl: source.url, provider: 'fixture-fiction' }
				}
				const changed = (existing || step === 2) && ['vuetify-dialog', 'vuetify-menu'].includes(source.id)
				if (source.kind === 'presentation') return {
					raw: `/* CSS fictif — ${source.symbols[0]} */\n.component { padding: ${step === 2 ? '24px' : '16px'}; }\n.component:focus-visible { outline-width: ${step === 2 ? '1px' : '3px'}; }`,
					finalUrl: source.url, provider: 'fixture-fiction',
				}
				return {
					raw: `<nav>Menu ${step}</nav><main class="version-${step}"><h1>${source.label}</h1><p>${changed ? 'Fiction : la fermeture doit restituer le focus au déclencheur après Échap.' : 'Fiction : le composant propose des interactions au clavier.'}</p><p>Exemple de documentation pour ${source.symbols[0]}.</p></main><footer>Copyright ${step}</footer>`,
					finalUrl: source.url, provider: 'fixture-fiction',
				}
			} })
			process.stdout.write(`Étape ${step + 1} : ${run.sources.map(source => `${source.id} ${source.status}`).join(', ')}\n`)
		}
	}
	else {
		if (!process.env.TINYFISH_API_KEY) throw new Error('Définir TINYFISH_API_KEY dans l’environnement pour collecter.')
		const { run } = await collect(options)
		process.stdout.write(`${JSON.stringify(run, null, 2)}\n`)
		if (run.sources.some(source => source.status === 'erreur')) process.exitCode = 1
	}
	process.stdout.write(`Données : ${directory}\nCartographie : ${graph.ref} @ ${graph.commit}\n`)
}

main().catch((error) => {
	process.stderr.write(`${error.message}\n`)
	process.exitCode = 1
})
