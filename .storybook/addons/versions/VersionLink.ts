import React from 'react'
import { buildVersionUrl, resolveVersionUrl } from './docVersions'

type VersionLinkProps = {
	url: string
	children?: React.ReactNode
}

export const VersionLink = ({ url, children }: VersionLinkProps) => {
	// Lu au rendu et au clic : la page affichée change sans recharger le manager
	const getHref = () => buildVersionUrl(url, window.location.search, localStorage.getItem('storybook-theme'))

	const open = async (event: React.MouseEvent) => {
		// Nouvel onglet ou nouvelle fenêtre : on laisse faire le navigateur
		if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
		event.preventDefault()
		window.location.assign(await resolveVersionUrl(getHref()))
	}

	return React.createElement(
		'a',
		{ href: getHref(), onClick: open, style: { color: 'inherit', textDecoration: 'underline' } },
		children,
	)
}
