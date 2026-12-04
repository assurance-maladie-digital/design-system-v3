<script setup lang="ts">
import { Handle, Position } from '@vue-flow/core'
import type { NodeData } from '../types'

const MAX_SHOWN = 8

defineProps<{ data: NodeData }>()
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
		<div class="cnode-name">{{ data.comp.name }}</div>
		<div class="cnode-meta">
			<span class="cat" :style="{ color: data.stroke }">{{ data.comp.category }}</span>
			<span class="badge">{{ data.comp.props.length }} props</span>
		</div>
		<ul v-if="data.showProps" class="cnode-props">
			<li v-for="p in data.comp.props.slice(0, MAX_SHOWN)" :key="p.name">
				{{ p.kind === 'model' ? `v-model:${p.name}` : p.name }}{{ p.required ? '' : '?' }}
			</li>
			<li v-if="data.comp.props.length > MAX_SHOWN" class="more">
				+{{ data.comp.props.length - MAX_SHOWN }} autres…
			</li>
		</ul>
		<Handle type="source" :position="Position.Bottom" />
	</div>
</template>
