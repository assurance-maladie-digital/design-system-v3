import { addons, types } from 'storybook/manager-api'
import '@storybook/addon-designs/register-panel'

const DESIGNS_PANEL_ID = 'STORYBOOK_ADDON_DESIGNS/panel'

// Le manager est bundlé à part : main.ts lui passe la décision par le <head>.
const isPanelEnabled = () =>
	document
		.querySelector('meta[name="synapse-figma"]')
		?.getAttribute('content') !== 'false'

// L'addon nomme son panneau « Design » (« Design (1) » avec une maquette).
// On l'affiche « Figma », sans compteur pour une seule maquette ; « (n) » reste si n > 1.
// Ce callback est enregistré après celui de l'addon, il s'exécute donc une fois le panneau ajouté.
// Il retire aussi le panneau hors Storybook local (voir isPanelEnabled).
addons.register('synapse/figma-panel-title', () => {
	const panels = addons.getElements(types.PANEL)
	// Hors Storybook local, le panneau est retiré : l'addon l'enregistre dès son import.
	if (!isPanelEnabled()) {
		delete panels[DESIGNS_PANEL_ID]
		return
	}

	const panel = panels[DESIGNS_PANEL_ID]
	if (!panel) return

	const originalTitle = panel.title
	panel.title = () => {
		const title = typeof originalTitle === 'function' ? originalTitle() : originalTitle
		return typeof title === 'string' ? title.replace(/^Design\b/, 'Figma').replace(/ \(1\)$/, '') : title
	}
})
