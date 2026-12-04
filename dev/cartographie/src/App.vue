<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { VueFlow, useVueFlow } from '@vue-flow/core'
import { Background } from '@vue-flow/background'
import { Controls } from '@vue-flow/controls'
import { MiniMap } from '@vue-flow/minimap'
import type { Edge, Node, NodeMouseEvent } from '@vue-flow/core'
import ComponentNode from './components/ComponentNode.vue'
import CatGroupNode from './components/CatGroupNode.vue'
import DetailPanel from './components/DetailPanel.vue'
import { buildElements, catColor, isGroupNode, NODE_W, nodeHeight } from './graph'
import type { ComponentInfo, GraphData, GroupData, NodeData } from './types'

import '@vue-flow/core/dist/style.css'
import '@vue-flow/core/dist/theme-default.css'
import '@vue-flow/controls/dist/style.css'
import '@vue-flow/minimap/dist/style.css'

const graphData = ref<GraphData | null>(null)
const baseNodes = ref<Node[]>([])
const baseEdges = ref<Edge[]>([])

const showProps = ref(false)
const activeCats = ref<Set<string>>(new Set())
const query = ref('')
const selected = ref<ComponentInfo | null>(null)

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
	const { nodes, edges } = buildElements(graphData.value, showProps.value, activeCats.value)
	baseNodes.value = nodes
	baseEdges.value = edges
	if (selected.value && !activeCats.value.has(selected.value.category)) selected.value = null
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

const nodes = computed<Node[]>(() => baseNodes.value.map((n) => {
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

const edges = computed<Edge[]>(() => baseEdges.value.map((e) => {
	const dimmed = neighborhood.value !== null
		&& !(e.source === selected.value?.name || e.target === selected.value?.name)
	return { ...e, class: dimmed ? 'dimmed' : '' }
}))

const visibleCount = computed(() => nodes.value.filter(n => n.type === 'component').length)
const visibleEdges = computed(() => edges.value.length)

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

function miniMapColor(node: Node): string {
	return (node.data as NodeData | undefined)?.fill ?? '#ccc'
}
</script>

<template>
	<div v-if="!graphData" class="loading">Chargement de la cartographie…</div>
	<div v-else class="app">
		<aside class="sidebar">
			<h1>Cartographie Synapse</h1>
			<p class="sub">{{ graphData.components.length }} composants publics, hors Amelipro</p>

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
							<span class="count">{{ graphData.components.filter(c => c.category === cat).length }}</span>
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

			<div class="legend">
				<div><span class="edge" /> import + template</div>
				<div><span class="edge dashed" /> import seul</div>
				<div><span class="edge thick" /> template seul</div>
			</div>

			<div class="stats">
				{{ visibleCount }} nœuds visibles · {{ visibleEdges }} arêtes<br>
				Cliquez un nœud pour le détail et son voisinage.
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
				@node-click="onNodeClick"
				@pane-click="onPaneClick"
			>
				<Background :gap="24" />
				<Controls position="bottom-left" />
				<MiniMap :node-color="miniMapColor" position="bottom-right" />
				<template #node-component="props">
					<ComponentNode v-bind="props" />
				</template>
				<template #node-catGroup="props">
					<CatGroupNode v-bind="props" />
				</template>
			</VueFlow>
			<button
				type="button"
				class="cat-chip"
				style="position:absolute;top:10px;right:10px;z-index:5"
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
			@close="selected = null"
			@focus="centerOn"
		/>
	</div>
</template>
