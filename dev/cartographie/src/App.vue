<script setup lang="ts">
import { computed, nextTick, watch } from 'vue'
import { VueFlow, useVueFlow } from '@vue-flow/core'
import { Background } from '@vue-flow/background'
import { Controls } from '@vue-flow/controls'
import { MiniMap } from '@vue-flow/minimap'
import type { NodeMouseEvent } from '@vue-flow/core'
import AppSidebar from './components/AppSidebar.vue'
import ComponentNode from './components/ComponentNode.vue'
import CatGroupNode from './components/CatGroupNode.vue'
import DetailPanel from './components/DetailPanel.vue'
import ScenarioPanel from './components/ScenarioPanel.vue'
import { useGraphData } from './composables/useGraphData'
import { useFilters } from './composables/useFilters'
import { useScenario } from './composables/useScenario'
import { useFocus } from './composables/useFocus'
import {
	buildElements,
	collectPropNames,
	countByCategory,
	decorateEdges,
	decorateNodes,
	isGroupNode,
	searchMatches,
} from './graph'
import type { ComponentInfo, FlowNode, GraphElements, NodeData } from './types'

import '@vue-flow/core/dist/style.css'
import '@vue-flow/core/dist/theme-default.css'
import '@vue-flow/controls/dist/style.css'
import '@vue-flow/minimap/dist/style.css'

const { data: graphData, error: loadError } = useGraphData()
const { filters } = useFilters(graphData)
const { decisions, add: addDecision, remove: removeDecision, clear: clearDecisions } = useScenario()

const compByName = computed(() => {
	const m = new Map<string, ComponentInfo>()
	for (const c of graphData.value?.components ?? []) m.set(c.name, c)
	return m
})

const { selected, focused, hovered, focusName, neighborhood } = useFocus(compByName)

// Composant cliqué dans le graphe (focus), indépendant du panneau détail.
const focusedComp = computed(() =>
	focused.value ? compByName.value.get(focused.value) ?? null : null,
)

// Pipeline réactif : toute modification des filtres ou des décisions
// reconstruit automatiquement les éléments (plus de rebuild() manuel).
const base = computed<GraphElements>(() =>
	graphData.value
		? buildElements(graphData.value, filters.value, decisions.value)
		: { nodes: [], edges: [] },
)

const matches = computed(() => searchMatches(graphData.value?.components ?? [], filters.value.query))

const nodes = computed(() => decorateNodes(base.value.nodes, {
	selectedName: focused.value ?? selected.value?.name ?? null,
	matches: matches.value,
	neighborhood: neighborhood.value,
}))
const edges = computed(() => decorateEdges(base.value.edges, focusName.value))

// Statistiques affichées dans la sidebar.
const catCounts = computed(() =>
	countByCategory(graphData.value?.components ?? [], new Set(decisions.value.map(d => d.name))),
)
const allPropNames = computed(() => collectPropNames(graphData.value?.components ?? []))

const { fitView } = useVueFlow()

// Invalide la sélection et le focus quand leur nœud sort du graphe filtré.
watch(base, (els) => {
	const present = (id: string): boolean => els.nodes.some(n => n.id === id)
	if (selected.value && !present(selected.value.name)) selected.value = null
	if (focused.value && !present(focused.value)) focused.value = null
})

// Recale la vue quand les filtres structurels changent : le layout
// repositionne les nœuds restants près de l'origine, il faut attendre
// que Vue Flow ait appliqué les nouveaux nœuds.
watch(
	() => [filters.value.onlyDeprecated, filters.value.propFilter],
	async () => {
		await nextTick()
		fitView({ duration: 300 })
	},
)

function onNodeClick({ node }: NodeMouseEvent): void {
	if (isGroupNode(node.id)) return
	gotoComp(node.id)
}

function onNodeEnter({ node }: NodeMouseEvent): void {
	if (isGroupNode(node.id)) return
	hovered.value = node.id
}

function onNodeLeave(): void {
	hovered.value = null
}

function onPaneClick(): void {
	focused.value = null
}

// Clic sur un nœud ou résultat de recherche : le composant devient le
// focus (anneau + voisinage) et la vue se recadre sur ses dépendances.
// Le panneau détail ne s'ouvre que via le bouton dédié.
function gotoComp(name: string): void {
	if (!compByName.value.has(name) || !base.value.nodes.some(n => n.id === name)) return
	focused.value = name
	frameNeighborhood(name)
}

// Recadre la vue sur le composant et ses dépendances/dépendants visibles.
function frameNeighborhood(name: string): void {
	const comp = compByName.value.get(name)
	if (!comp) return
	const ids = new Set([name])
	for (const d of comp.deps) ids.add(d.target)
	for (const d of comp.dependants) ids.add(d)
	const visibleIds = base.value.nodes
		.filter(n => ids.has(n.id) && !isGroupNode(n.id))
		.map(n => n.id)
	fitView({ nodes: visibleIds, duration: 400, padding: 0.15, maxZoom: 1.15 })
}

// Liens internes du panneau détail : le panneau suit la cible et la vue
// se recadre aussi sur son voisinage.
function onDetailFocus(name: string): void {
	const comp = compByName.value.get(name)
	if (comp) selected.value = comp
	gotoComp(name)
}

function onSearch(): void {
	const first = [...matches.value][0]
	if (first) gotoComp(first)
}

function deprecateComp(name: string): void {
	addDecision({ kind: 'deprecate', name })
}

function miniMapColor(node: FlowNode): string {
	return (node.data as NodeData | undefined)?.fill ?? '#ccc'
}
</script>

<template>
	<div v-if="loadError" class="loading">{{ loadError }}</div>
	<div v-else-if="!graphData" class="loading">Chargement de la cartographie…</div>
	<div v-else class="app">
		<AppSidebar
			v-model:query="filters.query"
			v-model:prop-filter="filters.propFilter"
			v-model:show-props="filters.showProps"
			v-model:only-deprecated="filters.onlyDeprecated"
			v-model:active-cats="filters.activeCats"
			:categories="graphData.categories"
			:cat-counts="catCounts"
			:total="graphData.components.length"
			:removed-count="decisions.length"
			:prop-names="allPropNames"
			@search="onSearch"
		>
			<template #scenario>
				<ScenarioPanel
					:components="graphData.components"
					:decisions="decisions"
					@add="addDecision"
					@remove="removeDecision"
					@clear="clearDecisions"
				/>
			</template>
		</AppSidebar>

		<main class="canvas">
			<VueFlow
				:nodes="nodes"
				:edges="edges"
				:min-zoom="0.05"
				:max-zoom="2.5"
				:fit-view-on-init="true"
				:nodes-draggable="false"
				:nodes-connectable="false"
				:delete-key-code="null"
				elevate-edges-on-select
				@node-click="onNodeClick"
				@node-mouse-enter="onNodeEnter"
				@node-mouse-leave="onNodeLeave"
				@pane-click="onPaneClick"
			>
				<Background :gap="24" />
				<Controls position="bottom-left" />
				<MiniMap :node-color="miniMapColor" position="bottom-right" pannable zoomable />
				<template #node-component="props">
					<ComponentNode v-bind="props" />
				</template>
				<template #node-catGroup="props">
					<CatGroupNode v-bind="props" />
				</template>
			</VueFlow>
			<button
				type="button"
				class="reset-view"
				@click="fitView({ duration: 300 })"
			>
				Réinitialiser la vue
			</button>
			<div
				v-if="focusedComp && selected?.name !== focusedComp.name"
				class="focus-actions"
			>
				<span class="focus-name">{{ focusedComp.name }}</span>
				<button type="button" @click="selected = focusedComp">
					Voir le détail
				</button>
			</div>
		</main>

		<DetailPanel
			v-if="selected"
			:comp="selected"
			:categories="graphData.categories"
			:decisions="decisions"
			@deprecate="deprecateComp"
			@close="selected = null"
			@focus="onDetailFocus"
			@remove-decision="removeDecision"
		/>
	</div>
</template>
