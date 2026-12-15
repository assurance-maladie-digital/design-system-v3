import { PALETTE } from '../constants'

// Couple [fond, contour] attribué à une catégorie de façon déterministe.
export function catColor(cat: string, categories: string[]): [string, string] {
	const i = Math.max(0, categories.indexOf(cat))
	return PALETTE[i % PALETTE.length]
}
