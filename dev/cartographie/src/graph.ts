import { graphlib, layout } from '@dagrejs/dagre'
import { MarkerType } from '@vue-flow/core'
import type { ComponentInfo, Decision, FlowEdge, FlowNode, GraphData, GroupData, NodeData } from './types'

// Même palette que le graphe mermaid global (scripts/component-graph.mjs).
export const PALETTE: [fill: string, stroke: string][] = [
	['#e3f2fd', '#1565c0'], ['#e8f5e9', '#2e7d32'], ['#fff3e0', '#e65100'],
	['#f3e5f5', '#6a1b9a'], ['#e0f7fa', '#00838f'], ['#fce4ec', '#ad1457'],
	['#f1f8e9', '#558b2f'], ['#ede7f6', '#4527a0'], ['#fffde7', '#f9a825'],
	['#efebe9', '#4e342e'], ['#e8eaf6', '#283593'], ['#ffebee', '#c62828'],
]

export const NODE_W = 200
const NODE_BASE_H = 58
const PROP_LINE_H = 15
const MAX_PROPS_SHOWN = 8

export function nodeHeight(c: ComponentInfo, showProps: boolean): number {
	if (!showProps) return NODE_BASE_H
	const lines = Math.min(c.props.length, MAX_PROPS_SHOWN)
		+ (c.props.length > MAX_PROPS_SHOWN ? 1 : 0)
	return NODE_BASE_H + lines * PROP_LINE_H + 8
}

export function catColor(cat: string, categories: string[]): [string, string] {
	const i = Math.max(0, categories.indexOf(cat))
	return PALETTE[i % PALETTE.length]
}

const GROUP_PREFIX = 'cat:'
export const isGroupNode = (id: string): boolean => id.startsWith(GROUP_PREFIX)

// Layout dagre compound : chaque composant est parenté à un cluster par
// catégorie. Le graphe n'est construit que sur le sous-ensemble visible :
// filtrer une catégorie regroupe visuellement ses nœuds (comme les subgraphs
// mermaid) au lieu de laisser des trous dans la vue globale.
//
// `decisions` = scénario v2 simulé : dépréciations et fusions. Elles
// s'appliquent par-dessus les données réelles sans les modifier.
export function buildElements(
	data: GraphData,
	showProps: boolean,
	activeCats: Set<string>,
	decisions: Decision[] = [],
	onlyDeprecated: boolean = false,
	propFilter: string = '',
): { nodes: FlowNode[], edges: FlowEdge[] } {
	const propQuery = propFilter.trim().toLowerCase()
	// applique les décisions : deprecated + remplacement éventuel
	const decided = new Map<string, { into?: string }>()
	const mergedInto = new Map<string, string>() // source fusionnée -> cible
	const absorbs = new Map<string, string[]>() // cible -> sources absorbées
	for (const d of decisions) {
		decided.set(d.name, { into: d.kind === 'merge' ? d.into : undefined })
		if (d.kind === 'merge') {
			mergedInto.set(d.name, d.into)
			absorbs.set(d.into, [...(absorbs.get(d.into) ?? []), d.name])
		}
	}
	const components = data.components.map((c): ComponentInfo => {
		const s = decided.get(c.name)
		if (!s) return c
		return {
			...c,
			deprecated: true,
			replacements: s.into ? [s.into] : c.replacements,
		}
	})

	// les composants sous décision (fusion ou dépréciation) sortent
	// du graphe : dans l'archi simulée ils n'existent plus
	const removed = new Set(decisions.map(d => d.name))
	const visible = components.filter(c =>
		activeCats.has(c.category)
		&& !removed.has(c.name)
		&& (!onlyDeprecated || c.deprecated)
		&& (!propQuery || c.props.some(p => p.name.toLowerCase().includes(propQuery))),
	)
	const visibleNames = new Set(visible.map(c => c.name))

	// la cible hérite des dépendances sortantes et des props des
	// composants absorbés (clone : ne pas muter l'objet partagé
	// avec data.components)
	for (const [source, into] of mergedInto) {
		const srcComp = components.find(c => c.name === source)
		const idx = visible.findIndex(c => c.name === into)
		if (!srcComp || idx === -1) continue
		const target = visible[idx]
		visible[idx] = {
			...target,
			deps: [
				...target.deps,
				...srcComp.deps.filter(d =>
					d.target !== into
					&& d.target !== source
					&& !target.deps.some(x => x.target === d.target),
				),
			],
			props: [
				...target.props,
				...srcComp.props.filter(p =>
					!target.props.some(x => x.name === p.name),
				),
			],
		}
	}

	// composants impactés : ils dépendent d'un composant déprécié
	// (réel ou simulé) et devront migrer
	const impactedBy = new Map<string, string[]>()
	for (const c of components) {
		const sources = c.deps.map(d => d.target).filter(t => {
			const tComp = components.find(x => x.name === t)
			return tComp?.deprecated === true
		})
		if (sources.length) impactedBy.set(c.name, sources)
	}

	const g = new graphlib.Graph({ compound: true })
	g.setGraph({ rankdir: 'TB', nodesep: 36, ranksep: 90, marginx: 24, marginy: 24 })
	g.setDefaultEdgeLabel(() => ({}))

	const cats = [...new Set(visible.map(c => c.category))]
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

	// nœuds de groupe : cadres étiquetés dessinés sous les composants
	// (premiers dans le tableau pour rester en arrière-plan)
	const groupNodes: FlowNode[] = cats.map((cat) => {
		const p = g.node(GROUP_PREFIX + cat)
		const [fill, stroke] = catColor(cat, data.categories)
		const groupData: GroupData = {
			label: cat,
			fill,
			stroke,
			members: visible.filter(c => c.category === cat).map(c => c.name),
			dimmed: false,
		}
		return {
			id: GROUP_PREFIX + cat,
			type: 'catGroup',
			position: { x: p.x - p.width / 2, y: p.y - p.height / 2 },
			style: { width: `${p.width}px`, height: `${p.height}px` },
			data: groupData,
			draggable: false,
			selectable: false,
			connectable: false,
		}
	})

	const compNodes: FlowNode[] = visible.map((c) => {
		const p = g.node(c.name)
		const h = nodeHeight(c, showProps)
		const [fill, stroke] = catColor(c.category, data.categories)
		const nodeData: NodeData = {
			comp: c, fill, stroke, showProps,
			highlighted: false, dimmed: false, selected: false,
			impactedBy: impactedBy.get(c.name) ?? [],
			absorbs: absorbs.get(c.name) ?? [],
		}
		return {
			id: c.name,
			type: 'component',
			position: { x: p.x - NODE_W / 2, y: p.y - h / 2 },
			data: nodeData,
		}
	})

	const edges: FlowEdge[] = []
	const seenEdges = new Set<string>()
	for (const c of visible) {
		for (const d of c.deps) {
			// réacheminement : un dépendant d'un composant fusionné
			// pointe désormais vers la cible de la fusion
			const rerouted = mergedInto.has(d.target)
			const target = mergedInto.get(d.target) ?? d.target
			if (target === c.name || !visibleNames.has(target)) continue
			const edgeId = `${c.name}->${target}`
			if (seenEdges.has(edgeId)) continue
			seenEdges.add(edgeId)
			edges.push({
				id: edgeId,
				source: c.name,
				target,
				type: 'smoothstep',
				markerEnd: MarkerType.ArrowClosed,
				animated: rerouted,
				style: {
					...(rerouted ? { stroke: '#5a8dee', strokeWidth: 2 } : {}),
					...(d.kind === 'template seul'
						? { strokeWidth: 3 }
						: d.kind === 'import seul'
							? { strokeDasharray: '6 4' }
							: { strokeWidth: 1.5 }),
				},
				data: { kind: d.kind, rerouted },
			})
		}
	}
	return { nodes: [...groupNodes, ...compNodes], edges }
}
