// Même palette que le graphe mermaid global (scripts/component-graph.mjs).
export const PALETTE: [fill: string, stroke: string][] = [
	['#e3f2fd', '#1565c0'], ['#e8f5e9', '#2e7d32'], ['#fff3e0', '#e65100'],
	['#f3e5f5', '#6a1b9a'], ['#e0f7fa', '#00838f'], ['#fce4ec', '#ad1457'],
	['#f1f8e9', '#558b2f'], ['#ede7f6', '#4527a0'], ['#fffde7', '#f9a825'],
	['#efebe9', '#4e342e'], ['#e8eaf6', '#283593'], ['#ffebee', '#c62828'],
]

// Dimensions des nœuds. Garder NODE_W en phase avec --node-w dans styles.css.
export const NODE_W = 200
export const NODE_BASE_H = 58
export const PROP_LINE_H = 15
export const MAX_PROPS_SHOWN = 8

// Nombre de liens (entrants + sortants) à partir duquel un nœud
// est considéré comme un hub.
export const HUB_LINK_THRESHOLD = 5

// Préfixe des ids des nœuds de groupe (cadres de catégorie).
export const GROUP_PREFIX = 'cat:'

// Couleurs des liens du nœud focalisé. La légende et les états de
// survol CSS utilisent les variables --edge-out/--edge-in de
// styles.css : garder les mêmes valeurs.
export const EDGE_COLORS = {
	out: '#7aaef5', // le nœud dépend de la cible (flèche sortante)
	in: '#f4a15d', // la cible dépend du nœud (flèche entrante)
	rerouted: '#5a8dee', // lien réacheminé par une fusion simulée
} as const

// Clé de persistance locale du scénario v2.
export const SCENARIO_STORAGE_KEY = 'carto-scenario-v2'

// Seuil minimal de caractères pour activer la recherche.
export const MIN_SEARCH_LENGTH = 2
