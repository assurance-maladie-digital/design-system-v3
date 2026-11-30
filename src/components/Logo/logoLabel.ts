import { locales } from './locales'

export interface LogoLabelOptions {
	avatar?: boolean
	hideOrganism?: boolean
	hideSignature?: boolean
	risquePro?: boolean
}

// Calcule le texte restitué par le logo : il reflète le texte visible dans l'image
// (« Sécurité sociale » dans l'anneau, « l'Assurance Maladie », la signature)
// et suit les mêmes variantes d'affichage (avatar, signature cachée, organisme caché, risque-pro).
// Partagé entre Logo.vue et les composants qui doivent inclure ce texte dans un
// nom accessible de lien (WCAG 2.5.3, Label in Name).
export function computeLogoLabel(options: LogoLabelOptions = {}): string {
	if (options.avatar) {
		// Pas de texte : c'est une image d'illustration.
		return ''
	}

	const COLON_SEPARATOR = ' : '
	const COMMA_SEPARATOR = ', '

	let label = `${locales.assuranceMaladie}`

	if (!options.hideOrganism) {
		label = locales.organism.concat(COMMA_SEPARATOR, label)
	}

	if (!options.hideSignature) {
		label = label.concat(COLON_SEPARATOR, locales.signature)
	}

	if (options.risquePro) {
		label = locales.assuranceMaladie + ': ' + locales.risquePro
	}

	return label
}
