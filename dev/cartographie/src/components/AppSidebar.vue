<script setup lang="ts">
import { catColor } from '../graph'

// Panneau latéral de filtres. L'état est porté par le parent via des
// v-model multiples ; le slot `scenario` accueille le panneau de
// scénario (branché par le parent, sans re-transmission d'événements).

const query = defineModel<string>('query', { required: true })
const propFilter = defineModel<string>('propFilter', { required: true })
const showProps = defineModel<boolean>('showProps', { required: true })
const onlyDeprecated = defineModel<boolean>('onlyDeprecated', { required: true })
const activeCats = defineModel<Set<string>>('activeCats', { required: true })

const props = defineProps<{
	categories: string[]
	catCounts: ReadonlyMap<string, number>
	total: number
	removedCount: number
	propNames: string[]
}>()

const emit = defineEmits<{
	search: []
}>()

function toggleCat(cat: string): void {
	const next = new Set(activeCats.value)
	if (next.has(cat)) next.delete(cat)
	else next.add(cat)
	activeCats.value = next
}

function soloCat(cat: string): void {
	activeCats.value = new Set([cat])
}

function allCats(): void {
	activeCats.value = new Set(props.categories)
}
</script>

<template>
	<aside class="sidebar">
		<h1>Cartographie Synapse</h1>
		<p class="sub">
			{{ total - removedCount }} composants publics, hors Amelipro<template v-if="removedCount"> ({{ total }} avant scénario)</template>
		</p>

		<div class="field">
			<label for="search">Rechercher un composant</label>
			<input
				id="search"
				v-model="query"
				type="search"
				placeholder="ex. SyTextField"
				@keydown.enter="emit('search')"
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
					v-for="cat in categories"
					:key="cat"
					class="cat-chip"
					:aria-pressed="activeCats.has(cat)"
				>
					<button type="button" class="cat-main" @click="toggleCat(cat)">
						<span
							class="dot"
							:style="{ background: catColor(cat, categories)[0], borderColor: catColor(cat, categories)[1] }"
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
			>
			<datalist id="prop-names">
				<option v-for="n in propNames" :key="n" :value="n" />
			</datalist>
		</div>

		<label class="toggle">
			<input v-model="showProps" type="checkbox">
			Afficher les props dans les nœuds
		</label>

		<label class="toggle">
			<input v-model="onlyDeprecated" type="checkbox">
			N'afficher que les composants dépréciés
		</label>

		<slot name="scenario" />

		<div class="legend">
			<div><span class="edge" /> import + template</div>
			<div><span class="edge dashed" /> import seul</div>
			<div><span class="edge thick" /> template seul</div>
			<div><span class="edge out" /> dépend de (au survol/clic)</div>
			<div><span class="edge in" /> utilisé par (au survol/clic)</div>
		</div>
	</aside>
</template>
