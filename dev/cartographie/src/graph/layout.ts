import { graphlib, layout } from '@dagrejs/dagre'
import { GROUP_PREFIX, MAX_PROPS_SHOWN, NODE_BASE_H, NODE_W, PROP_LINE_H } from '../constants'
import type { ComponentInfo } from '../types'

// Hauteur d'un nœud composant : base + lignes de props affichées
// (+ une ligne « +N autres… » quand la liste est tronquée).
export function nodeHeight(c: ComponentInfo, showProps: boolean): number {
	if (!showProps) return NODE_BASE_H
	const lines = Math.min(c.props.length, MAX_PROPS_SHOWN)
		+ (c.props.length > MAX_PROPS_SHOWN ? 1 : 0)
	return NODE_BASE_H + lines * PROP_LINE_H + 8
}

// Layout dagre compound : chaque composant est parenté à un cluster
// par catégorie. Retourne le graphe dagre posé (positions finales
// dans node(...).x/.y/.width/.height).
export function runLayout(visible: ComponentInfo[], showProps: boolean): graphlib.Graph {
	const g = new graphlib.Graph({ compound: true })
	g.setGraph({ rankdir: 'TB', nodesep: 36, ranksep: 90, marginx: 24, marginy: 24 })
	g.setDefaultEdgeLabel(() => ({}))

	const visibleNames = new Set(visible.map(c => c.name))
	const cats = new Set(visible.map(c => c.category))

	for (const cat of cats) {
		g.setNode(GROUP_PREFIX + cat, {
			clusterLabelPos: 'top',
			paddingTop: 48,
			paddingLeft: 20,
			paddingRight: 20,
			paddingBottom: 20,
		})
	}
	for (const c of visible) {
		g.setNode(c.name, { width: NODE_W, height: nodeHeight(c, showProps) })
		g.setParent(c.name, GROUP_PREFIX + c.category)
	}
	for (const c of visible) {
		for (const d of c.deps) {
			if (visibleNames.has(d.target)) g.setEdge(c.name, d.target)
		}
	}

	layout(g)
	return g
}
