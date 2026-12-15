import type { graphlib } from '@dagrejs/dagre'
import { MarkerType } from '@vue-flow/core'
import { EDGE_COLORS, GROUP_PREFIX, NODE_W } from '../constants'
import type { ComponentInfo, FlowEdge, FlowNode, GroupData, NodeData } from '../types'
import { catColor } from './colors'
import { nodeHeight } from './layout'

export const groupId = (cat: string): string => GROUP_PREFIX + cat
export const isGroupNode = (id: string): boolean => id.startsWith(GROUP_PREFIX)

// Métadonnées scénario attachées aux nœuds composants.
export interface NodeMeta {
	impactedBy: Map<string, string[]>
	absorbs: Map<string, string[]>
}

// Nœuds de groupe : cadres étiquetés dessinés sous les composants.
// À placer en premier dans le tableau final pour rester en
// arrière-plan.
export function toGroupNodes(
	g: graphlib.Graph,
	visible: ComponentInfo[],
	categories: string[],
): FlowNode[] {
	const cats = [...new Set(visible.map(c => c.category))]
	return cats.map((cat): FlowNode => {
		const p = g.node(groupId(cat))
		const [fill, stroke] = catColor(cat, categories)
		const groupData: GroupData = {
			label: cat,
			fill,
			stroke,
			members: visible.filter(c => c.category === cat).map(c => c.name),
			dimmed: false,
		}
		return {
			id: groupId(cat),
			type: 'catGroup',
			position: { x: p.x - p.width / 2, y: p.y - p.height / 2 },
			style: { width: `${p.width}px`, height: `${p.height}px` },
			data: groupData,
			draggable: false,
			selectable: false,
			connectable: false,
		}
	})
}

export function toComponentNodes(
	g: graphlib.Graph,
	visible: ComponentInfo[],
	categories: string[],
	showProps: boolean,
	meta: NodeMeta,
): FlowNode[] {
	return visible.map((c): FlowNode => {
		const p = g.node(c.name)
		const h = nodeHeight(c, showProps)
		const [fill, stroke] = catColor(c.category, categories)
		const nodeData: NodeData = {
			comp: c, fill, stroke, showProps,
			highlighted: false, dimmed: false, selected: false,
			impactedBy: meta.impactedBy.get(c.name) ?? [],
			absorbs: meta.absorbs.get(c.name) ?? [],
		}
		return {
			id: c.name,
			type: 'component',
			position: { x: p.x - NODE_W / 2, y: p.y - h / 2 },
			data: nodeData,
		}
	})
}

// Arêtes entre composants visibles. Une arête qui pointait vers un
// composant fusionné est réacheminée vers la cible de la fusion et
// marquée comme telle (animée, couleur dédiée).
export function toFlowEdges(
	visible: ComponentInfo[],
	mergedInto: ReadonlyMap<string, string>,
): FlowEdge[] {
	const visibleNames = new Set(visible.map(c => c.name))
	const edges: FlowEdge[] = []
	const seen = new Set<string>()

	for (const c of visible) {
		for (const d of c.deps) {
			const rerouted = mergedInto.has(d.target)
			const target = mergedInto.get(d.target) ?? d.target
			if (target === c.name || !visibleNames.has(target)) continue
			const id = `${c.name}->${target}`
			if (seen.has(id)) continue
			seen.add(id)
			edges.push({
				id,
				source: c.name,
				target,
				type: 'smoothstep',
				markerEnd: MarkerType.ArrowClosed,
				animated: rerouted,
				style: {
					...(rerouted ? { stroke: EDGE_COLORS.rerouted, strokeWidth: 2 } : {}),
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
	return edges
}
