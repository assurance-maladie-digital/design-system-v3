import React from 'react'
import { compareVersions, getLatestVersion, loadVersions, withCurrentVersion } from './docVersions'
import type { DocVersion } from './types'

// Le manager est bundlé à part : main.ts lui passe la version par le <head>.
// Valeur vide : site de développement, dont le contenu ne correspond à aucune version publiée.
const currentVersion = document
	.querySelector('meta[name="synapse-doc-version"]')
	?.getAttribute('content') ?? ''

let versionsPromise: Promise<DocVersion[]> | undefined

export const useDocVersions = () => {
	const [versions, setVersions] = React.useState<DocVersion[]>([])

	React.useEffect(() => {
		versionsPromise ??= loadVersions(new URL('versions.json', document.baseURI).href)
		versionsPromise.then(loaded => setVersions(withCurrentVersion(loaded, currentVersion)))
	}, [])

	const latest = getLatestVersion(versions)
	const isOutdated = Boolean(currentVersion && latest)
		&& compareVersions(currentVersion, latest!.version) < 0

	return { versions, latest, currentVersion, isOutdated }
}
