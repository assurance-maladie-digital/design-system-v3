import React from 'react'
import { VersionLink } from './VersionLink'
import { useDocVersions } from './useDocVersions'

type OutdatedBannerProps = {
	children?: React.ReactNode
}

/** Enveloppe la page affichée : ajoute un bandeau au-dessus quand la version est dépassée. */
export const OutdatedBanner = ({ children }: OutdatedBannerProps) => {
	const { latest, currentVersion, isOutdated } = useDocVersions()

	// Même structure avec ou sans bandeau : changer de parent rechargerait l'iframe
	return React.createElement(
		'div',
		{ style: { display: 'flex', flexDirection: 'column', width: '100%', height: '100%' } },
		isOutdated && latest && React.createElement(
			'p',
			{
				key: 'banner',
				style: { margin: 0, padding: '8px 16px', background: '#fcf0d3', color: '#222324', fontSize: 14 },
			},
			`Vous consultez la documentation de la version ${currentVersion}. `,
			React.createElement(VersionLink, { url: latest.url }, `Voir la dernière version (${latest.version})`),
		),
		React.createElement('div', { key: 'preview', style: { flex: 1, minHeight: 0 } }, children),
	)
}
