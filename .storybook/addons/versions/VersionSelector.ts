import React from 'react'
import { Button, PopoverProvider } from 'storybook/internal/components'
import { VersionLink } from './VersionLink'
import { useDocVersions } from './useDocVersions'

const DEV_LABEL = 'Développement'

export const VersionSelector = () => {
	const { versions, latest, currentVersion } = useDocVersions()

	// Rien à choisir : une seule version publiée, et c'est celle affichée
	if (!versions.some(({ version }) => version !== currentVersion)) return null

	const currentLabel = currentVersion || DEV_LABEL
	const isListed = versions.some(({ version }) => version === currentVersion)
	const items = isListed ? versions : [{ version: currentLabel, url: '' }, ...versions]

	return React.createElement(
		PopoverProvider,
		{
			ariaLabel: 'Versions de la documentation',
			padding: 8,
			popover: () => React.createElement(
				'ul',
				{ style: { listStyle: 'none', margin: 0, padding: 0, minWidth: 180 } },
				...items.map(({ version, url }) => {
					const isCurrent = version === currentLabel
					const label = version === latest?.version ? `${version} (dernière)` : version

					return React.createElement(
						'li',
						{ key: version, style: { padding: '6px 8px', fontWeight: isCurrent ? 700 : 400 } },
						isCurrent
							? React.createElement('span', { 'aria-current': 'true' }, `✓ ${label}`)
							: React.createElement(VersionLink, { url }, label),
					)
				}),
			),
			children: React.createElement(
				Button,
				{
					size: 'small',
					padding: 'small',
					variant: 'ghost',
					ariaLabel: `Version de la documentation : ${currentLabel}`,
					tooltip: 'Changer de version de la documentation',
				},
				currentVersion ? `Version ${currentLabel}` : currentLabel,
			) as unknown as React.ReactElement<React.DOMAttributes<Element>, string>,
		},
	)
}
