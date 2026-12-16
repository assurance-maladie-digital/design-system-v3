<script setup lang="ts">
import { computed, ref } from 'vue'
import type { ComponentInfo, Decision } from '../types'

const props = defineProps<{
	components: ComponentInfo[]
	decisions: Decision[]
}>()

const emit = defineEmits<{
	add: [decision: Decision]
	remove: [name: string]
	clear: []
}>()

const source = ref('')
const mode = ref<'deprecate' | 'merge'>('merge')
const target = ref('')

const names = computed(() => props.components.map(c => c.name).sort())

const canAdd = computed(() =>
	source.value !== ''
	&& (mode.value === 'deprecate' || (target.value !== '' && target.value !== source.value)),
)

function add(): void {
	if (!canAdd.value) return
	const d: Decision = mode.value === 'deprecate'
		? { kind: 'deprecate', name: source.value }
		: { kind: 'merge', name: source.value, into: target.value }
	emit('add', d)
	source.value = ''
	target.value = ''
}

function label(d: Decision): string {
	return d.kind === 'deprecate'
		? `${d.name} déprécié`
		: `${d.name} → ${d.into}`
}
</script>

<template>
	<div class="scenario">
		<label>Scénario v2 (simulation)</label>
		<p class="hint">Simule des décisions sans toucher au code : les impacts s'affichent sur le graphe.</p>

		<div class="scenario-form">
			<select v-model="source" aria-label="Composant concerné">
				<option value="" disabled>Composant…</option>
				<option v-for="n in names" :key="n" :value="n">{{ n }}</option>
			</select>

			<div class="mode">
				<label><input v-model="mode" type="radio" value="merge"> Fusionner dans</label>
				<label><input v-model="mode" type="radio" value="deprecate"> Déprécier</label>
			</div>

			<select v-if="mode === 'merge'" v-model="target" aria-label="Composant cible de la fusion">
				<option value="" disabled>…dans le composant</option>
				<option v-for="n in names" :key="n" :value="n" :disabled="n === source">{{ n }}</option>
			</select>

			<button type="button" class="add" :disabled="!canAdd" @click="add">
				Appliquer au scénario
			</button>
		</div>

		<ul v-if="decisions.length" class="decision-list">
			<li v-for="d in decisions" :key="d.name">
				<span>{{ label(d) }}</span>
				<button type="button" aria-label="Retirer" @click="emit('remove', d.name)">×</button>
			</li>
			<li class="clear">
				<button type="button" @click="emit('clear')">Tout retirer</button>
			</li>
		</ul>
	</div>
</template>
