import React from 'react'
import { addons, types } from 'storybook/manager-api'
import { OutdatedBanner } from './OutdatedBanner'
import { VersionSelector } from './VersionSelector'

addons.register('synapse/versions', () => {
	addons.add('synapse/versions/selector', {
		type: types.TOOL,
		title: 'Version de la documentation',
		render: () => React.createElement(VersionSelector),
	})

	addons.add('synapse/versions/banner', {
		type: types.PREVIEW,
		render: ({ children }) => React.createElement(OutdatedBanner, null, children),
	})
})
