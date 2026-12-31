import React from 'react'
import { addons, types } from 'storybook/manager-api'
import { OutdatedBanner } from './OutdatedBanner'
import { VersionSelector } from './VersionSelector'

// Avant register : Storybook 10.4 garde les enveloppes présentes au premier affichage de la page.
addons.add('synapse/versions/banner', {
	type: types.PREVIEW,
	render: ({ children }) => React.createElement(OutdatedBanner, null, children),
})

addons.register('synapse/versions', () => {
	addons.add('synapse/versions/selector', {
		type: types.TOOL,
		title: 'Version de la documentation',
		render: () => React.createElement(VersionSelector),
	})
})
