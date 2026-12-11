<script setup lang="ts">
import { computed } from 'vue'
import { Handle, Position } from '@vue-flow/core'
import { HUB_LINK_THRESHOLD, MAX_PROPS_SHOWN } from '../constants'
import type { NodeData } from '../types'

const props = defineProps<{ data: NodeData }>()

const plural = (n: number, one: string, many: string): string => (n > 1 ? many : one)

const depCount = computed(() => props.data.comp.deps.length)
const dependantCount = computed(() => props.data.comp.dependants.length)
const linkCount = computed(() => depCount.value + dependantCount.value)

const linksTitle = computed(() =>
	`${dependantCount.value} ${plural(dependantCount.value, 'composant', 'composants')}`
	+ ` l'utilise${dependantCount.value > 1 ? 'nt' : ''}, `
	+ `${depCount.value} ${plural(depCount.value, 'dépendance', 'dépendances')}`,
)

const impactedTitle = computed(() =>
	`Dépend de ${props.data.impactedBy.join(', ')} (déprécié${props.data.impactedBy.length > 1 ? 's' : ''})`,
)

const shownProps = computed(() => props.data.comp.props.slice(0, MAX_PROPS_SHOWN))
const hiddenPropCount = computed(() => props.data.comp.props.length - MAX_PROPS_SHOWN)
</script>

<template>
	<div
		class="cnode"
		:class="{
			deprecated: data.comp.deprecated,
			highlighted: data.highlighted,
			dimmed: data.dimmed,
			selected: data.selected,
		}"
		:style="{ background: data.fill, borderColor: data.stroke }"
	>
		<Handle type="target" :position="Position.Top" />
		<button
			v-if="data.selected && data.openDetail"
			type="button"
			class="cnode-detail nodrag"
			:aria-label="`Voir le détail de ${data.comp.name}`"
			@click.stop="data.openDetail(data.comp.name)"
			@mousedown.stop
			@pointerdown.stop
		>
			Détail
		</button>
		<div class="cnode-name">{{ data.comp.name }}</div>
		<div class="cnode-meta">
			<span class="cat" :style="{ color: data.stroke }">{{ data.comp.category }}</span>
			<span class="badge">{{ data.comp.props.length }} props</span>
			<span
				v-if="linkCount"
				class="badge links"
				:class="{ hub: linkCount >= HUB_LINK_THRESHOLD }"
				:title="linksTitle"
			>
				&larr;{{ dependantCount }} &rarr;{{ depCount }}
			</span>
			<span
				v-if="data.impactedBy.length"
				class="badge impacted"
				:title="impactedTitle"
			>impacté</span>
			<span
				v-if="data.absorbs.length"
				class="badge absorbs"
				:title="`Absorbe ${data.absorbs.join(', ')} dans le scénario`"
			>+{{ data.absorbs.length }}</span>
		</div>
		<ul v-if="data.showProps" class="cnode-props">
			<li v-for="p in shownProps" :key="p.name">
				{{ p.kind === 'model' ? `v-model:${p.name}` : p.name }}{{ p.required ? '' : '?' }}
			</li>
			<li v-if="hiddenPropCount > 0" class="more">
				+{{ hiddenPropCount }} autres…
			</li>
		</ul>
		<Handle type="source" :position="Position.Bottom" />
	</div>
</template>
