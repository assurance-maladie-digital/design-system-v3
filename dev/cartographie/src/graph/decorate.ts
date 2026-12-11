import { MarkerType } from '@vue-flow/core'
import { EDGE_COLORS } from '../constants'
import type { FlowEdge, FlowNode, GroupData, NodeData } from '../types'
import { isGroupNode } from './elements'

// Contexte de décoration visuelle des nœuds, dérivé de l'état
// d'interaction (sélection, survol, recherche).
export interface DecorateContext {
	selectedName: string | null
	matches: ReadonlySet<string>
	// Nœud focalisé + ses voisins (cibles et dépendants), ou null
	// quand rien n'est focalisé.
	neighborhood: ReadonlySet<string> | null
	// Action d'ouverture du panneau détail, exposée aux tuiles via leur data.
	openDetail: (name: string) => void
}

// Applique les états visuels (sélection, surlignage, atténuation)
// sur les nœuds déjà construits, sans les muter.
export function decorateNodes(base: FlowNode[], ctx: DecorateContext): FlowNode[] {
	return base.map((n): FlowNode => {
		if (isGroupNode(n.id)) {
			const g = n.data as GroupData
			return {
				...n,
				data: {
					...g,
					dimmed: ctx.neighborhood !== null
						&& !g.members.some(m => ctx.neighborhood!.has(m)),
				},
			}
		}
		const comp = (n.data as NodeData).comp
		return {
			...n,
			data: {
				...n.data,
				selected: ctx.selectedName === comp.name,
				highlighted: ctx.matches.has(comp.name),
				dimmed: ctx.neighborhood !== null && !ctx.neighborhood.has(comp.name),
				openDetail: ctx.openDetail,
			},
		}
	})
}

// Colore les liens du nœud focalisé : sortants (le nœud dépend de la
// cible) et entrants (la cible dépend du nœud). Les autres sont
// atténués.
export function decorateEdges(base: FlowEdge[], focusName: string | null): FlowEdge[] {
	return base.map((e): FlowEdge => {
		if (!focusName) return { ...e, class: '' }
		const isOut = e.source === focusName
		const isIn = e.target === focusName
		if (!isOut && !isIn) return { ...e, class: 'dimmed' }
		const color = isOut ? EDGE_COLORS.out : EDGE_COLORS.in
		const w = (e.style?.strokeWidth as number | undefined) ?? 1.5
		return {
			...e,
			class: isOut ? 'edge-out' : 'edge-in',
			style: { ...e.style, stroke: color, strokeWidth: w + 1 },
			markerEnd: { type: MarkerType.ArrowClosed, color },
		}
	})
}
