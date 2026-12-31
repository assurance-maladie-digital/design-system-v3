/**
 * Rappel des étapes d'une release, publié en commentaire de la PR par
 * .github/workflows/release-checklist.yml.
 *
 * Usage : node scripts/release-checklist.mjs <version précédente>
 * Écrit le commentaire sur la sortie standard, ou rien si la PR ne change pas la version.
 */
import { execFileSync } from 'node:child_process'
import { readFileSync } from 'node:fs'
import process from 'node:process'
import { pathToFileURL } from 'node:url'

export const MARKER = '<!-- release-checklist -->'

const MAIN_DOC_URL = 'https://cnam-design-system.netlify.app/'
const RELEASE_VERSION = /^\d+\.\d+\.\d+$/

const docsBranch = version => `docs-${version}`
const docsUrl = version => `https://docs-${version.replaceAll('.', '-')}--synapse-versions.netlify.app/`

/** Contenu attendu de versions.json : la nouvelle version en tête, la précédente à sa propre adresse. */
export const getExpectedVersions = (versions, version, previous) => [
	{ version, url: MAIN_DOC_URL },
	{ version: previous, url: docsUrl(previous) },
	...versions.filter(entry => ![version, previous].includes(entry.version)),
]

const formatVersions = versions =>
	`[\n${versions.map(({ version, url }) => `\t{ "version": "${version}", "url": "${url}" }`).join(',\n')}\n]`

export const buildChecklist = ({ version, previous, versions, changelog, releasesPage, componentInfo, hasDocsBranch }) => {
	if (version === previous || !RELEASE_VERSION.test(version) || !RELEASE_VERSION.test(previous)) return ''

	const expected = getExpectedVersions(versions, version, previous)
	const isUpToDate = JSON.stringify(versions) === JSON.stringify(expected)
	const line = (done, text) => `- ${done ? '✅' : '❌'} ${text}`

	const parts = [
		MARKER,
		`### Release ${version} : à vérifier`,
		'Simple rappel, qui ne bloque pas la PR. Il se met à jour à chaque push.',
		[
			line(changelog.includes(`## v${version} `), `\`CHANGELOG.md\` : entrée \`v${version}\``),
			line(releasesPage.includes(`'v${version}'`), `Page Releases (\`Releases.stories.ts\`) : \`v${version}\`, s'il y a des changements à signaler`),
			line(hasDocsBranch, `Documentation de la ${previous} : branche \`${docsBranch(previous)}\``),
			line(isUpToDate, `Sélecteur de version : \`.storybook/public/versions.json\``),
			line(componentInfo.includes(`"${version}"`), 'Badges de version et suivi des composants : `pnpm docs:update`, après le changement de version'),
		].join('\n'),
	]

	if (!hasDocsBranch) {
		parts.push(
			`**Garder la documentation de la ${previous} en ligne**, avant de mettre à jour \`prod\` :`,
			`\`\`\`bash\ngit fetch origin\ngit push origin origin/prod:refs/heads/${docsBranch(previous)}\n\`\`\``,
		)
	}
	if (!isUpToDate) {
		parts.push(
			'**Contenu attendu de `versions.json`** :',
			`\`\`\`json\n${formatVersions(expected)}\n\`\`\``,
		)
	}
	parts.push('Toutes les étapes : `doc/Release/README.md`.')

	return parts.join('\n\n')
}

const branchExists = branch =>
	execFileSync('git', ['ls-remote', '--heads', 'origin', branch], { encoding: 'utf8' }).trim() !== ''

const main = () => {
	const previous = process.argv[2] ?? ''
	const { version } = JSON.parse(readFileSync('package.json', 'utf8'))
	if (version === previous) return

	process.stdout.write(buildChecklist({
		version,
		previous,
		versions: JSON.parse(readFileSync('.storybook/public/versions.json', 'utf8')),
		changelog: readFileSync('CHANGELOG.md', 'utf8'),
		releasesPage: readFileSync('src/stories/Demarrer/Releases.stories.ts', 'utf8'),
		componentInfo: readFileSync('src/stories/Demarrer/component-info.json', 'utf8'),
		hasDocsBranch: RELEASE_VERSION.test(previous) && branchExists(docsBranch(previous)),
	}))
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) main()
