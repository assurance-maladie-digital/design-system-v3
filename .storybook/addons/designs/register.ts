import { addons, types } from 'storybook/manager-api'
import '@storybook/addon-designs/register-panel'

const DESIGNS_PANEL_ID = 'STORYBOOK_ADDON_DESIGNS/panel'

// L'addon nomme son panneau « Design », y compris quand la story n'a pas de maquette.
// On l'affiche « Figma » dans tous les cas. Ce callback est enregistré après celui de
// l'addon, il s'exécute donc une fois le panneau ajouté.
addons.register('synapse/figma-panel-title', () => {
	const panel = addons.getElements(types.PANEL)[DESIGNS_PANEL_ID]
	if (!panel) return

	const originalTitle = panel.title
	panel.title = () => {
		const title = typeof originalTitle === 'function' ? originalTitle() : originalTitle
		return typeof title === 'string' ? title.replace(/^Design\b/, 'Figma') : title
	}
})
