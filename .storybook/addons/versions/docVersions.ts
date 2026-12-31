import type { DocVersion } from './types'

/** Site principal : il porte la documentation de la dernière version et la liste des autres. */
export const MAIN_DOC_URL = 'https://cnam-design-system.netlify.app/'

const isDocVersion = (value: unknown): value is DocVersion => {
	const candidate = value as DocVersion | null
	return typeof candidate?.version === 'string'
		&& typeof candidate.url === 'string'
		&& candidate.url.startsWith('https://')
}

export const parseVersions = (data: unknown): DocVersion[] =>
	Array.isArray(data) ? data.filter(isDocVersion) : []

export const compareVersions = (a: string, b: string): number => {
	const [left, right] = [a, b].map(version => version.split('.').map(Number))
	for (let i = 0; i < 3; i++) {
		const diff = (left[i] ?? 0) - (right[i] ?? 0)
		if (diff !== 0) return diff
	}
	return 0
}

export const getLatestVersion = (versions: DocVersion[]): DocVersion | undefined =>
	[...versions].sort((a, b) => compareVersions(b.version, a.version))[0]

/**
 * Le site principal publie toujours la dernière version. Si versions.json n'a pas été mis à jour
 * à la release, on remplace son entrée par la version affichée plutôt que d'annoncer l'ancienne.
 */
export const withCurrentVersion = (versions: DocVersion[], currentVersion: string): DocVersion[] => {
	const latest = getLatestVersion(versions)
	if (!currentVersion || !latest || compareVersions(currentVersion, latest.version) <= 0) return versions

	return [
		{ version: currentVersion, url: MAIN_DOC_URL },
		...versions.filter(({ url }) => url !== MAIN_DOC_URL),
	]
}

/**
 * Même page et même thème dans une autre version.
 * Le thème passe par l'URL : celui mémorisé par le navigateur ne suit pas d'une adresse à l'autre.
 */
export const buildVersionUrl = (baseUrl: string, currentSearch: string, theme: string | null): string => {
	const target = new URL(baseUrl)
	const path = new URLSearchParams(currentSearch).get('path')
	if (path) target.searchParams.set('path', path)
	if (theme) target.searchParams.set('globals', `theme:${theme}`)
	return target.href
}

export const getStoryId = (url: string): string | null =>
	new URL(url).searchParams.get('path')?.match(/^\/(?:docs|story)\/(.+)$/)?.[1] ?? null

const fetchJson = async (url: string): Promise<unknown> => {
	const response = await fetch(url, { signal: AbortSignal.timeout(5000) })
	if (!response.ok) throw new Error(`${url} : ${response.status}`)
	return response.json()
}

/**
 * La liste du site principal fait foi : une ancienne documentation connaît ainsi les versions
 * publiées après elle. À défaut (hors ligne, liste pas encore publiée), celle du build sert de repli.
 */
export const loadVersions = async (localUrl: string): Promise<DocVersion[]> => {
	for (const url of [new URL('versions.json', MAIN_DOC_URL).href, localUrl]) {
		try {
			const versions = parseVersions(await fetchJson(url))
			if (versions.length > 0) return versions
		}
		catch {
			// Source suivante
		}
	}
	return []
}

/** Renvoie l'accueil de la version visée si la page n'y existe pas. */
export const resolveVersionUrl = async (url: string): Promise<string> => {
	const storyId = getStoryId(url)
	if (!storyId) return url

	const home = new URL(url)
	home.searchParams.delete('path')
	try {
		const index = await fetchJson(new URL('index.json', home).href) as { entries?: Record<string, unknown> }
		return index.entries && !(storyId in index.entries) ? home.href : url
	}
	catch {
		// Index illisible : Storybook affiche lui-même la page ou son absence
		return url
	}
}
