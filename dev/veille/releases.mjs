import { diff } from './diff.mjs'

export async function collectReleases(source, { fetcher = fetch } = {}) {
	const response = await fetcher(source.url, {
		headers: { Accept: 'application/vnd.github+json' }, signal: AbortSignal.timeout(30000),
	})
	if (!response.ok) throw new Error(`GitHub releases HTTP ${response.status}`)
	const payload = await response.json()
	if (!Array.isArray(payload)) throw new Error('Liste de releases GitHub attendue')
	const releases = payload.filter(item => !item.draft).map((item) => {
		if (typeof item.tag_name !== 'string' || typeof item.html_url !== 'string' || typeof item.body !== 'string') throw new Error('Release GitHub invalide')
		return { version: item.tag_name.replace(/^v/, ''), title: item.name ?? item.tag_name, body: item.body, url: item.html_url, publishedAt: item.published_at, prerelease: Boolean(item.prerelease) }
	})
	if (!releases.length) throw new Error('Aucune release : référence conservée')
	return { raw: JSON.stringify(releases), releases, provider: 'github-releases', finalUrl: source.url }
}

// Une sortie de la fenêtre paginée ne devient pas une suppression de release.
export function releaseChanges(previous, current) {
	return current.flatMap((release) => {
		const before = previous.find(item => item.version === release.version)
		const text = item => item ? `${item.title}\n${item.body}`.replace(/\r\n/g, '\n') : ''
		if (text(before) === text(release)) return []
		return [{ version: release.version, url: release.url, text: release.body, changes: diff(text(before), text(release)) }]
	})
}
