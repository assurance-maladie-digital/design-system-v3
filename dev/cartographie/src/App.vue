<script setup lang="ts">
import { computed, nextTick, onMounted, ref } from 'vue'
import { MarkerType, VueFlow, useVueFlow } from '@vue-flow/core'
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
const propFilter = ref('')
const activeCats = ref<Set<string>>(new Set())
const query = ref('')
const selected = ref<ComponentInfo | null>(null)
const hovered = ref<string | null>(null)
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
	const { nodes, edges } = buildElements(graphData.value, showProps.value, activeCats.value, decisions.value, onlyDeprecated.value, propFilter.value)
	baseNodes.value = nodes
	baseEdges.value = edges
	const propQuery = propFilter.value.trim().toLowerCase()
	if (
		selected.value
		&& (!activeCats.value.has(selected.value.category)
			|| (onlyDeprecated.value && !selected.value.deprecated)
			|| (propQuery && !selected.value.props.some(p => p.name.toLowerCase().includes(propQuery))))
	) selected.value = null
}

const compByName = computed(() => {
	const m = new Map<string, ComponentInfo>()
	for (const c of graphData.value?.components ?? []) m.set(c.name, c)
	return m
})

// nœud focalisé : sélection prioritaire, survol sinon
const focusComp = computed<ComponentInfo | null>(() => {
	if (hovered.value) return compByName.value.get(hovered.value) ?? null
	return selected.value
})
const focusName = computed(() => focusComp.value?.name ?? null)

// voisinage du nœud focalisé : lui + ses cibles + ses dépendants
const neighborhood = computed<Set<string> | null>(() => {
	if (!focusComp.value) return null
	const s = new Set<string>([focusComp.value.name])
	for (const d of focusComp.value.deps) s.add(d.target)
	for (const d of focusComp.value.dependants) s.add(d)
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

// couleurs des liens du nœud focalisé
const EDGE_OUT = '#7aaef5' // le nœud dépend de la cible (flèche sortante)
const EDGE_IN = '#f4a15d' // la cible dépend du nœud (flèche entrante)

const edges = computed<FlowEdge[]>(() => baseEdges.value.map((e): FlowEdge => {
	if (!focusName.value) return { ...e, class: '' }
	const isOut = e.source === focusName.value
	const isIn = e.target === focusName.value
	if (!isOut && !isIn) return { ...e, class: 'dimmed' }
	const color = isOut ? EDGE_OUT : EDGE_IN
	const w = (e.style?.strokeWidth as number | undefined) ?? 1.5
	return {
		...e,
		class: isOut ? 'edge-out' : 'edge-in',
		style: { ...e.style, stroke: color, strokeWidth: w + 1 },
		markerEnd: { type: MarkerType.ArrowClosed, color },
	}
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

const allPropNames = computed<string[]>(() => {
	const names = new Set<string>()
	for (const c of graphData.value?.components ?? []) {
		for (const p of c.props) names.add(p.name)
	}
	return [...names].sort((a, b) => a.localeCompare(b))
})

async function onPropFilter(): Promise<void> {
	rebuild()
	await nextTick()
	fitView({ duration: 300 })
}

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

function onNodeEnter({ node }: NodeMouseEvent): void {
	if (isGroupNode(node.id)) return
	hovered.value = node.id
}

function onNodeLeave(): void {
	hovered.value = null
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

			<div class="field">
				<label for="prop-filter">Filtrer par prop</label>
				<input
					id="prop-filter"
					v-model="propFilter"
					type="search"
					list="prop-names"
					placeholder="ex. hint"
					@input="onPropFilter"
				>
				<datalist id="prop-names">
					<option v-for="n in allPropNames" :key="n" :value="n" />
				</datalist>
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
				<div><span class="edge out" /> dépend de (au survol/clic)</div>
				<div><span class="edge in" /> utilisé par (au survol/clic)</div>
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
