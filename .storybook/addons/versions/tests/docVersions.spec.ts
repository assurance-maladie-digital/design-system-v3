import { afterEach, describe, expect, it, vi } from 'vitest'
import packageJson from '../../../../package.json'
import publishedVersions from '../../../public/versions.json'
import {
	MAIN_DOC_URL,
	buildVersionUrl,
	compareVersions,
	getLatestVersion,
	loadVersions,
	parseVersions,
	resolveVersionUrl,
} from '../docVersions'

const OLD_URL = 'https://docs-1-2-2--cnam-design-system.netlify.app/'
const json = (data: unknown) => new Response(JSON.stringify(data))

afterEach(() => vi.unstubAllGlobals())

describe('versions.json', () => {
	it('contient la version du package.json, à l\'adresse principale', () => {
		expect(publishedVersions[0]).toEqual({ version: packageJson.version, url: MAIN_DOC_URL })
	})

	it('publie chaque ancienne version à sa propre adresse', () => {
		for (const { version, url } of publishedVersions.slice(1)) {
			expect(url).toBe(`https://docs-${version.replaceAll('.', '-')}--cnam-design-system.netlify.app/`)
		}
	})
})

describe('compareVersions', () => {
	it('compare les nombres et non les caractères', () => {
		expect(compareVersions('1.2.10', '1.2.9')).toBeGreaterThan(0)
		expect(compareVersions('1.2.3', '1.10.0')).toBeLessThan(0)
		expect(compareVersions('1.2.3', '1.2.3')).toBe(0)
	})
})

describe('liste des versions', () => {
	it('écarte les entrées invalides', () => {
		const valid = { version: '1.2.2', url: OLD_URL }
		expect(parseVersions([valid, null, { version: '1.2.1' }, { version: '1.2.0', url: 'javascript:alert(1)' }])).toEqual([valid])
		expect(parseVersions({})).toEqual([])
	})

	it('trouve la dernière version quel que soit l\'ordre', () => {
		expect(getLatestVersion([{ version: '1.2.2', url: OLD_URL }, { version: '1.2.10', url: MAIN_DOC_URL }])?.version).toBe('1.2.10')
		expect(getLatestVersion([])).toBeUndefined()
	})

	it('utilise la liste du build si celle du site principal est absente', async () => {
		const fetchMock = vi.fn()
			.mockRejectedValueOnce(new TypeError('hors ligne'))
			.mockResolvedValueOnce(json([{ version: '1.2.2', url: OLD_URL }]))
		vi.stubGlobal('fetch', fetchMock)

		expect(await loadVersions('https://local.test/versions.json')).toHaveLength(1)
		expect(fetchMock.mock.calls.map(([url]) => url)).toEqual([`${MAIN_DOC_URL}versions.json`, 'https://local.test/versions.json'])
	})
})

describe('changement de version', () => {
	it('garde la page et le thème', () => {
		const url = new URL(buildVersionUrl(OLD_URL, '?path=/docs/composants-données-accordion--docs&args=a:1', 'pa'))

		expect(url.origin).toBe(new URL(OLD_URL).origin)
		expect(Object.fromEntries(url.searchParams)).toEqual({ path: '/docs/composants-données-accordion--docs', globals: 'theme:pa' })
	})

	it('ouvre l\'accueil si la page n\'existe pas dans cette version', async () => {
		vi.stubGlobal('fetch', vi.fn(async () => json({ entries: { 'accueil--docs': {} } })))

		expect(await resolveVersionUrl(`${OLD_URL}?path=/docs/nouveau--docs`)).toBe(OLD_URL)
		expect(await resolveVersionUrl(`${OLD_URL}?path=/docs/accueil--docs`)).toContain('path=')
	})

	it('garde la page si l\'index est illisible', async () => {
		vi.stubGlobal('fetch', vi.fn(async () => Promise.reject(new TypeError('CORS'))))

		expect(await resolveVersionUrl(`${OLD_URL}?path=/docs/accueil--docs`)).toContain('path=')
	})
})
