import { randomUUID } from 'node:crypto'
import { join } from 'node:path'
import { mkdir } from 'node:fs/promises'
import { atomicJson, classify, emptyState, hash, impacts, locked, readJson, releaseScope } from './engine.mjs'

export function parseVersion(version) {
	if (!/^\d+\.\d+\.\d+$/.test(version)) throw new Error('Version stable exacte attendue, par exemple 3.12.2 (sans ^ ni ~)')
	return version.split('.').map(Number)
}

export function compareVersions(a, b) {
	const left = parseVersion(a), right = parseVersion(b)
	for (let index = 0; index < 3; index++) {
		if (left[index] !== right[index]) return left[index] - right[index]
	}
	return 0
}

export async function fetchUpgradeReleases(from, to, { fetcher = fetch } = {}) {
	if (compareVersions(from, to) >= 0) throw new Error('La cible doit être supérieure à la version actuelle')
	const releases = []
	let complete = false
	// La pagination est parcourue jusqu’au bout : les backports ne sont pas triés par version.
	for (let page = 1; page <= 20; page++) {
		const response = await fetcher(`https://api.github.com/repos/vuetifyjs/vuetify/releases?per_page=100&page=${page}`, {
			headers: { Accept: 'application/vnd.github+json' }, signal: AbortSignal.timeout(30000),
		})
		if (!response.ok) throw new Error(`GitHub HTTP ${response.status} : intervalle non évalué ; réessayer après la limite API éventuelle`)
		const payload = await response.json()
		if (!Array.isArray(payload)) throw new Error('Réponse GitHub invalide')
		for (const item of payload) {
			if (item.draft || item.prerelease) continue
			const version = item.tag_name?.replace(/^v/, '')
			if (!/^\d+\.\d+\.\d+$/.test(version ?? '')) continue
			if (compareVersions(version, from) > 0 && compareVersions(version, to) <= 0) {
				if (typeof item.body !== 'string' || typeof item.html_url !== 'string') throw new Error(`Notes manquantes pour ${version}`)
				releases.push({ version, title: item.name ?? item.tag_name, body: item.body, url: item.html_url, publishedAt: item.published_at })
			}
		}
		if (!(response.headers.get('link') ?? '').includes('rel="next"')) {
			complete = true
			break
		}
	}
	if (!complete) throw new Error('Plus de 20 pages : historique incomplet, aucune évaluation enregistrée')
	if (!releases.some(release => release.version === to)) throw new Error(`La version cible ${to} est absente des releases stables publiées`)
	return [...new Map(releases.map(release => [release.version, release])).values()].sort((a, b) => compareVersions(a.version, b.version))
}

export async function assessUpgrade({ directory, from, to, graph, versions, fetcher, releases: fixtures }) {
	if (compareVersions(from, to) >= 0) throw new Error('La cible doit être supérieure à la version actuelle')
	const releases = fixtures ?? await fetchUpgradeReleases(from, to, { fetcher })
	return locked(directory, async () => {
		const state = await readJson(join(directory, 'state.json'), emptyState())
		const id = randomUUID(), at = new Date().toISOString()
		const assessment = { id, from, to, at, releaseCount: releases.length, coverage: fixtures ? 'fixture-fiction' : 'historique GitHub entièrement parcouru', graph: { commit: graph.commit, ref: graph.ref, generatedAt: graph.generatedAt } }
		const before = { id: randomUUID(), at, text: `Version de départ déclarée : ${from}`, from, to, versions, graph: assessment.graph, provider: assessment.coverage }
		const after = { id: randomUUID(), at, text: JSON.stringify(releases), releases, from, to, versions, graph: assessment.graph, provider: assessment.coverage }
		await mkdir(join(directory, 'snapshots'), { recursive: true })
		await atomicJson(join(directory, 'snapshots', `${before.id}.json`), before)
		await atomicJson(join(directory, 'snapshots', `${after.id}.json`), after)
		for (const release of releases) {
			const text = `${release.title}\n${release.body}`
			const source = { id: `upgrade-${id}-${release.version}`, kind: 'releases', label: `Vuetify ${release.version} — montée ${from} → ${to}`, url: release.url, ...releaseScope(release.body), checks: [
				'Vérifier les notes de migration et les changements cassants avant de changer la dépendance.',
				'Exécuter tests unitaires, accessibilité et tests visuels ciblés sur les composants concernés.',
				'Comparer styles, contrastes et focus sur les trois marques et le thème sombre.',
			] }
			const changes = { removed: [], added: text.split('\n').map((line, index) => ({ line: index + 1, text: line })) }
			state.alerts.push({ id: randomUUID(), upgradeId: id, at, source, before: before.id, after: after.id,
				beforeAt: at, afterAt: at, hashes: [hash(before.text), hash(after.text)], changes,
				vuetifyVersions: [release.version], classification: classify(source, changes), impacts: impacts(graph, source.symbols),
				graph: assessment.graph, versions, status: 'pending', decisions: [], publishedAt: release.publishedAt,
			})
		}
		state.upgrades ??= []
		state.upgrades.push(assessment)
		await atomicJson(join(directory, 'state.json'), state)
		return assessment
	})
}
