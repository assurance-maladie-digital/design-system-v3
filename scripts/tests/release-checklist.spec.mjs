import { describe, expect, it } from 'vitest'
import { MARKER, buildChecklist, getExpectedVersions } from '../release-checklist.mjs'

const MAIN = 'https://cnam-design-system.netlify.app/'
const docs = version => ({ version, url: `https://docs-${version.replaceAll('.', '-')}--synapse-versions.netlify.app/` })

const before = [{ version: '1.2.3', url: MAIN }, docs('1.2.2')]
const after = [{ version: '1.3.0', url: MAIN }, docs('1.2.3'), docs('1.2.2')]

const release = {
	version: '1.3.0',
	previous: '1.2.3',
	versions: before,
	changelog: '## v1.2.3 (15-12-2026)\n',
	releasesPage: 'releaseVersion: \'v1.2.3\'',
	componentInfo: '{ "version": "1.2.3" }',
	hasDocsBranch: false,
}

describe('release-checklist', () => {
	it('ne dit rien si la PR ne publie pas de version', () => {
		expect(buildChecklist({ ...release, version: '1.2.3' })).toBe('')
		expect(buildChecklist({ ...release, version: '1.3.0-beta.1' })).toBe('')
	})

	it('liste ce qui manque et donne de quoi le corriger', () => {
		const comment = buildChecklist(release)

		expect(comment.startsWith(MARKER)).toBe(true)
		expect(comment.match(/❌/g)).toHaveLength(5)
		expect(comment).toContain('git push origin origin/prod:refs/heads/docs-1.2.3')
		const json = comment.match(/```json\n([\s\S]+?)\n```/)?.[1]
		expect(JSON.parse(json)).toEqual(after)
	})

	it('ne propose plus rien quand tout est fait', () => {
		const comment = buildChecklist({
			...release,
			versions: after,
			changelog: '## v1.3.0 (12-01-2027)\n',
			releasesPage: 'releaseVersion: \'v1.3.0\'',
			componentInfo: '{ "version": "1.3.0" }',
			hasDocsBranch: true,
		})

		expect(comment).not.toContain('❌')
		expect(comment).not.toContain('```')
	})

	it('donne le même résultat si la liste est déjà à jour', () => {
		expect(getExpectedVersions(after, '1.3.0', '1.2.3')).toEqual(after)
	})
})
