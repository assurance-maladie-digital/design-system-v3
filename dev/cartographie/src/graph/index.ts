import type { Decision, GraphData, GraphElements } from '../types'
import { toComponentNodes, toFlowEdges, toGroupNodes } from './elements'
import { selectVisible, type GraphFilters } from './filters'
import { runLayout } from './layout'
import { applyDecisions, computeImpactedBy, inheritMerged } from './scenario'

export { catColor } from './colors'
export { nodeHeight, runLayout } from './layout'
export { applyDecisions, computeImpactedBy, inheritMerged } from './scenario'
export type { ScenarioContext } from './scenario'
export { collectPropNames, countByCategory, searchMatches, selectVisible } from './filters'
export type { GraphFilters } from './filters'
export { groupId, isGroupNode, toComponentNodes, toFlowEdges, toGroupNodes } from './elements'
export type { NodeMeta } from './elements'
export { decorateEdges, decorateNodes } from './decorate'
export type { DecorateContext } from './decorate'

// Pipeline de construction du graphe : décisions du scénario,
// filtrage, héritage des fusions, layout dagre, émission des
// éléments Vue Flow. Chaque étape est une fonction pure, testable
// isolément.
export function buildElements(
	data: GraphData,
	filters: GraphFilters,
	decisions: Decision[] = [],
): GraphElements {
	const scenario = applyDecisions(data.components, decisions)
	const visible = inheritMerged(
		selectVisible(scenario.components, scenario.removed, filters),
		scenario,
	)
	const impactedBy = computeImpactedBy(scenario.components)
	const g = runLayout(visible, filters.showProps)

	return {
		nodes: [
			...toGroupNodes(g, visible, data.categories),
			...toComponentNodes(g, visible, data.categories, filters.showProps, {
				impactedBy,
				absorbs: scenario.absorbs,
			}),
		],
		edges: toFlowEdges(visible, scenario.mergedInto),
	}
}
