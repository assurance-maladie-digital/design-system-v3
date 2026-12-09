<script setup lang="ts">
import { computed } from 'vue'
import { catColor } from '../graph'
import type { ComponentInfo, Decision } from '../types'

const props = defineProps<{
	comp: ComponentInfo
	categories: string[]
	decisions?: Decision[]
}>()

const emit = defineEmits<{
	close: []
	focus: [name: string]
	removeDecision: [name: string]
	deprecate: [name: string]
}>()

const catColors = computed(() => catColor(props.comp.category, props.categories))

const decision = computed<Decision | undefined>(() =>
	(props.decisions ?? []).find(d => d.name === props.comp.name),
)

function vtClass(v: { barrel: boolean, api: boolean }): string {
	return v.barrel ? 'vt-barrel' : v.api ? 'vt-api' : 'vt-ok'
}
</script>

<template>
	<aside class="detail">
		<header>
			<h2>{{ comp.name }}</h2>
			<button class="close" type="button" aria-label="Fermer le panneau" @click="emit('close')">×</button>
		</header>
		<div>
			<span class="tag" :style="{ background: catColors[0], border: '1px solid ' + catColors[1] }">{{ comp.category }}</span>
			<span v-if="comp.deprecated" class="tag dep">
				Déprécié{{ comp.replacements.length ? ` → ${comp.replacements.join(', ')}` : '' }}
			</span>
		</div>

		<div v-if="!decision" class="scenario-actions">
			<button type="button" @click="emit('deprecate', comp.name)">
				Déprécier dans le scénario
			</button>
		</div>

		<div v-if="decision" class="scenario-note">
			<p v-if="decision.kind === 'deprecate'">Scénario : dépréciation simulée.</p>
			<p v-else>
				Scénario : fusion simulée dans
				<button type="button" @click="emit('focus', decision.into)">{{ decision.into }}</button>.
			</p>
			<p v-if="comp.dependants.length">
				Cette décision impacterait {{ comp.dependants.length }} composant{{ comp.dependants.length > 1 ? 's' : '' }} (liste « Utilisé par » ci-dessous).
			</p>
			<button type="button" class="small" @click="emit('removeDecision', comp.name)">Retirer la décision</button>
		</div>

		<h3>Utilisé par ({{ comp.dependants.length }})</h3>
		<ul v-if="comp.dependants.length" class="link-list">
			<li v-for="d in comp.dependants" :key="d">
				<button type="button" @click="emit('focus', d)">{{ d }}</button>
			</li>
		</ul>
		<p v-else class="empty">Aucun composant ne l'utilise.</p>

		<h3>Dépend de ({{ comp.deps.length }})</h3>
		<ul v-if="comp.deps.length" class="link-list">
			<li v-for="d in comp.deps" :key="d.target">
				<button type="button" @click="emit('focus', d.target)">{{ d.target }}</button>
				<small> ({{ d.kind }})</small>
			</li>
		</ul>
		<p v-else class="empty">Aucune dépendance interne.</p>

		<h3>Props ({{ comp.props.length }})</h3>
		<table v-if="comp.props.length">
			<thead>
				<tr><th>Nom</th><th>Type</th><th>Requis</th><th>Défaut</th></tr>
			</thead>
			<tbody>
				<tr v-for="p in comp.props" :key="p.name">
					<td class="mono">{{ p.kind === 'model' ? `v-model:${p.name}` : p.name }}</td>
					<td class="mono">{{ p.type || '-' }}</td>
					<td>{{ p.required ? 'oui' : 'non' }}</td>
					<td class="mono">{{ p.def !== undefined ? p.def : '-' }}</td>
				</tr>
			</tbody>
		</table>
		<p v-else class="empty">Aucune prop détectée.</p>

		<template v-if="comp.vuetify.length">
			<h3>API Vuetify</h3>
			<p>
				<span v-for="(v, i) in comp.vuetify" :key="v.name">
					<span :class="vtClass(v)">{{ v.name }}</span>{{ i < comp.vuetify.length - 1 ? ', ' : '' }}
				</span>
			</p>
		</template>

		<template v-if="comp.internalChildren.length || comp.sharedChildren.length">
			<h3>Sous-composants internes</h3>
			<p class="empty">
				{{ [...comp.internalChildren, ...comp.sharedChildren.map(s => `${s}*`)].join(', ') }}
			</p>
		</template>
	</aside>
</template>
