import { MIN_SEARCH_LENGTH } from '../constants'
import type { ComponentInfo, FilterState } from '../types'

// Sous-ensemble des filtres qui déterminent le graphe rendu.
// La recherche (`query`) n'y figure pas : elle sert uniquement à
// surligner des nœuds, sans changer la structure.
export type GraphFilters = Pick<FilterState, 'activeCats' | 'onlyDeprecated' | 'propFilter' | 'showProps'>

// Composants qui restent dans le graphe une fois les filtres et les
// décisions du scénario appliqués. Filtrer une catégorie regroupe
// visuellement ses nœuds (comme les subgraphs mermaid) au lieu de
// laisser des trous dans la vue globale.
export function selectVisible(
	components: ComponentInfo[],
	removed: ReadonlySet<string>,
	filters: GraphFilters,
): ComponentInfo[] {
	const propQuery = filters.propFilter.trim().toLowerCase()
	return components.filter(c =>
		filters.activeCats.has(c.category)
		&& !removed.has(c.name)
		&& (!filters.onlyDeprecated || c.deprecated)
		&& (!propQuery || c.props.some(p => p.name.toLowerCase().includes(propQuery))),
	)
}

// Noms de props distincts, triés, pour l'autocomplétion du filtre.
export function collectPropNames(components: ComponentInfo[]): string[] {
	const names = new Set<string>()
	for (const c of components) {
		for (const p of c.props) names.add(p.name)
	}
	return [...names].sort((a, b) => a.localeCompare(b))
}

// Noms des composants correspondant à la recherche.
export function searchMatches(components: ComponentInfo[], query: string): Set<string> {
	const matches = new Set<string>()
	const q = query.trim().toLowerCase()
	if (q.length < MIN_SEARCH_LENGTH) return matches
	for (const c of components) {
		if (c.name.toLowerCase().includes(q)) matches.add(c.name)
	}
	return matches
}

// Comptage de composants par catégorie, hors composants exclus
// (typiquement retirés par le scénario).
export function countByCategory(
	components: ComponentInfo[],
	excluded: ReadonlySet<string>,
): Map<string, number> {
	const counts = new Map<string, number>()
	for (const c of components) {
		if (excluded.has(c.name)) continue
		counts.set(c.category, (counts.get(c.category) ?? 0) + 1)
	}
	return counts
}
