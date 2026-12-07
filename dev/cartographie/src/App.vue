<script setup lang="ts">
import { computed, nextTick, onMounted, ref } from 'vue'
import { VueFlow, useVueFlow } from '@vue-flow/core'
import { Background } from '@vue-flow/background'
import { Controls } from '@vue-flow/controls'
import { MiniMap } from '@vue-flow/minimap'
import type { Edge, NodeMouseEvent } from '@vue-flow/core'
import ComponentNode from './components/ComponentNode.vue'
import CatGroupNode from './components/CatGroupNode.vue'
import DetailPanel from './components/DetailPanel.vue'
import ScenarioPanel from './components/ScenarioPanel.vue'
import { buildElements, catColor, isGroupNode, NODE_W, nodeHeight } from './graph'
import type { ComponentInfo, Decision, FlowEdge, FlowNode, GraphData, GroupData, NodeData } from './types'

import '@vue-flow/core/dist/style.css'
import '@vue-flow/core/dist/theme-default.css'
import '@vue-flow/controls/dist/style.css'
import '@vue-flow/minimap/dist/style.css'

const graphData = ref<GraphData | null>(null)
const baseNodes = ref<FlowNode[]>([])
const baseEdges = ref<FlowEdge[]>([])

const showProps = ref(false)
const onlyDeprecated = ref(false)
const activeCats = ref<Set<string>>(new Set())
const query = ref('')
const selected = ref<ComponentInfo | null>(null)
const decisions = ref<Decision[]>([])

// persistance locale du scénario v2
const SCENARIO_KEY = 'carto-scenario-v2'
try {
	const raw = localStorage.getItem(SCENARIO_KEY)
	if (raw) decisions.value = JSON.parse(raw) as Decision[]
}
catch {
	// localStorage indisponible : scénario non persisté
}

function saveDecisions(): void {
	try {
		localStorage.setItem(SCENARIO_KEY, JSON.stringify(decisions.value))
	}
	catch {
		// localStorage indisponible
	}
}

function addDecision(d: Decision): void {
	decisions.value = [...decisions.value.filter(x => x.name !== d.name), d]
	saveDecisions()
	rebuild()
}

function deprecateComp(name: string): void {
	addDecision({ kind: 'deprecate', name })
}

function removeDecision(name: string): void {
	decisions.value = decisions.value.filter(d => d.name !== name)
	saveDecisions()
	rebuild()
}

function clearDecisions(): void {
	decisions.value = []
	saveDecisions()
	rebuild()
}

const { fitView, setCenter } = useVueFlow()

onMounted(async () => {
	const res = await fetch('graph-data.json')
	const data = (await res.json()) as GraphData
	graphData.value = data
	activeCats.value = new Set(data.categories)
	rebuild()
})

function rebuild(): void {
	if (!graphData.value) return
	const { nodes, edges } = buildElements(graphData.value, showProps.value, activeCats.value, decisions.value, onlyDeprecated.value)
	baseNodes.value = nodes
	baseEdges.value = edges
	if (
		selected.value
		&& (!activeCats.value.has(selected.value.category)
			|| (onlyDeprecated.value && !selected.value.deprecated))
	) selected.value = null
}

const compByName = computed(() => {
	const m = new Map<string, ComponentInfo>()
	for (const c of graphData.value?.components ?? []) m.set(c.name, c)
	return m
})

// voisinage du nœud sélectionné : lui + ses cibles + ses dépendants
const neighborhood = computed<Set<string> | null>(() => {
	if (!selected.value) return null
	const s = new Set<string>([selected.value.name])
	for (const d of selected.value.deps) s.add(d.target)
	for (const d of selected.value.dependants) s.add(d)
	return s
})

const matches = computed<Set<string>>(() => {
	const q = query.value.trim().toLowerCase()
	const s = new Set<string>()
	if (q.length < 2) return s
	for (const c of graphData.value?.components ?? []) {
		if (c.name.toLowerCase().includes(q)) s.add(c.name)
	}
	return s
})

const nodes = computed<FlowNode[]>(() => baseNodes.value.map((n): FlowNode => {
	if (isGroupNode(n.id)) {
		const g = n.data as GroupData
		return {
			...n,
			data: {
				...g,
				dimmed: neighborhood.value !== null
					&& !g.members.some(m => neighborhood.value!.has(m)),
			},
		}
	}
	const comp = (n.data as NodeData).comp
	return {
		...n,
		data: {
			...n.data,
			selected: selected.value?.name === comp.name,
			highlighted: matches.value.has(comp.name),
			dimmed: neighborhood.value !== null && !neighborhood.value.has(comp.name),
		},
	}
}))

const edges = computed<FlowEdge[]>(() => baseEdges.value.map((e): FlowEdge => {
	const dimmed = neighborhood.value !== null
		&& !(e.source === selected.value?.name || e.target === selected.value?.name)
	return { ...e, class: dimmed ? 'dimmed' : '' }
}))

// réduction de composants dans le scénario : chaque décision
// (fusion ou dépréciation) retire un nœud
const removedCount = computed(() => decisions.value.length)
const effectiveCount = computed(() => (graphData.value?.components.length ?? 0) - removedCount.value)

// comptage par catégorie ajusté au scénario : les composants sous
// décision n'existent plus dans leur catégorie
const catCounts = computed(() => {
	const counts = new Map<string, number>()
	if (!graphData.value) return counts
	const removedNames = new Set(decisions.value.map(d => d.name))
	for (const c of graphData.value.components) {
		if (removedNames.has(c.name)) continue
		counts.set(c.category, (counts.get(c.category) ?? 0) + 1)
	}
	return counts
})

async function onToggleDeprecated(): Promise<void> {
	rebuild()
	// le layout repositionne les nœuds restants près de l'origine :
	// attendre que Vue Flow ait appliqué les nouveaux nœuds avant de recaler la vue
	await nextTick()
	fitView({ duration: 300 })
}

function toggleCat(cat: string): void {
	if (activeCats.value.has(cat)) activeCats.value.delete(cat)
	else activeCats.value.add(cat)
	activeCats.value = new Set(activeCats.value)
	rebuild()
}

function soloCat(cat: string): void {
	activeCats.value = new Set([cat])
	rebuild()
}

function allCats(): void {
	if (!graphData.value) return
	activeCats.value = new Set(graphData.value.categories)
	rebuild()
}

function onNodeClick({ node }: NodeMouseEvent): void {
	if (isGroupNode(node.id)) return
	selected.value = (node.data as NodeData).comp
}

function onPaneClick(): void {
	selected.value = null
}

function centerOn(name: string): void {
	const n = baseNodes.value.find(x => x.id === name)
	const comp = compByName.value.get(name)
	if (!n || !comp) return
	selected.value = comp
	setCenter(n.position.x + NODE_W / 2, n.position.y + nodeHeight(comp, showProps.value) / 2, {
		zoom: 1.15,
		duration: 400,
	})
}

function onSearch(): void {
	const first = [...matches.value][0]
	if (first) centerOn(first)
}

function miniMapColor(node: FlowNode): string {
	return (node.data as NodeData | undefined)?.fill ?? '#ccc'
}
</script>

<template>
	<div v-if="!graphData" class="loading">Chargement de la cartographie…</div>
	<div v-else class="app">
		<aside class="sidebar">
			<h1>Cartographie Synapse</h1>
			<p class="sub">
				{{ effectiveCount }} composants publics, hors Amelipro<template v-if="removedCount"> ({{ graphData.components.length }} avant scénario)</template>
			</p>

			<div class="field">
				<label for="search">Rechercher un composant</label>
				<input
					id="search"
					v-model="query"
					type="search"
					placeholder="ex. SyTextField"
					@keydown.enter="onSearch"
				>
			</div>

			<div class="field">
				<label>
					Catégories
					<span class="cat-actions">
						<button type="button" @click="allCats">tout</button>
					</span>
				</label>
				<div class="cats">
					<div
						v-for="cat in graphData.categories"
						:key="cat"
						class="cat-chip"
						:aria-pressed="activeCats.has(cat)"
					>
						<button type="button" class="cat-main" @click="toggleCat(cat)">
							<span
								class="dot"
								:style="{ background: catColor(cat, graphData.categories)[0], borderColor: catColor(cat, graphData.categories)[1] }"
							/>
							{{ cat }}
							<span class="count">{{ catCounts.get(cat) ?? 0 }}</span>
						</button>
						<button
							type="button"
							class="solo"
							:title="`N'afficher que ${cat}`"
							@click="soloCat(cat)"
						>
							solo
						</button>
					</div>
				</div>
			</div>

			<label class="toggle">
				<input v-model="showProps" type="checkbox" @change="rebuild">
				Afficher les props dans les nœuds
			</label>

			<label class="toggle">
				<input v-model="onlyDeprecated" type="checkbox" @change="onToggleDeprecated">
				N'afficher que les composants dépréciés
			</label>

			<ScenarioPanel
				:components="graphData.components"
				:decisions="decisions"
				@add="addDecision"
				@remove="removeDecision"
				@clear="clearDecisions"
			/>

			<div class="legend">
				<div><span class="edge" /> import + template</div>
				<div><span class="edge dashed" /> import seul</div>
				<div><span class="edge thick" /> template seul</div>
			</div>

		</aside>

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
		</main>

		<DetailPanel
			v-if="selected"
			:comp="selected"
			:cat-fill="catColor(selected.category, graphData.categories)[0]"
			:cat-stroke="catColor(selected.category, graphData.categories)[1]"
			@deprecate="deprecateComp"
			:decisions="decisions"
			@close="selected = null"
			@focus="centerOn"
			@remove-decision="removeDecision"
		/>
	</div>
</template>
