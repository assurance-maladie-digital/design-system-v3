<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { catColor } from '../graph'
import type { ComponentInfo, Decision, ExternalUse, RelatedFile, RelatedFileKind, VuetifyApi } from '../types'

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

function vtClass(v: VuetifyApi): string {
	return v.barrel ? 'vt-barrel' : v.api ? 'vt-api' : v.sub ? 'vt-ok' : 'vt-tpl'
}

// Libellés et ordre d'affichage des groupes de fichiers liés.
const FILE_KIND_LABELS: Record<RelatedFileKind, string> = {
	component: 'Composants',
	locales: 'Locales',
	script: 'Scripts / utils',
	test: 'Tests',
	story: 'Stories',
	doc: 'Docs',
	style: 'Styles',
	accessibility: 'Accessibilité',
	asset: 'Autres',
}
const FILE_KIND_ORDER: RelatedFileKind[] = [
	'component', 'locales', 'script', 'test', 'story', 'doc', 'style', 'accessibility', 'asset',
]

const filesByKind = computed(() => {
	const groups = new Map<RelatedFileKind, RelatedFile[]>()
	for (const f of props.comp.files ?? []) {
		const g = groups.get(f.kind) ?? []
		g.push(f)
		groups.set(f.kind, g)
	}
	return FILE_KIND_ORDER
		.filter(k => groups.has(k))
		.map(k => ({ kind: k, label: FILE_KIND_LABELS[k], files: groups.get(k)! }))
})

const fileCount = computed(() => (props.comp.files ?? []).length)
const fileName = (p: string): string => p.split('/').pop() ?? p

// Modules internes utilisés, groupés par dossier racine (composables,
// utils, services…). L'ordre privilégie les catégories les plus
// significatives pour un composant.
const EXT_GROUP_ORDER = [
	'composables', 'directives', 'utils', 'services', 'constants',
	'designTokens', 'modules', 'common', 'types', 'assets',
]

const externalsByGroup = computed(() => {
	const groups = new Map<string, ExternalUse[]>()
	for (const e of props.comp.externals ?? []) {
		const top = e.module.split('/')[0]
		const g = groups.get(top) ?? []
		g.push(e)
		groups.set(top, g)
	}
	const keys = [...groups.keys()].sort((a, b) => {
		const ia = EXT_GROUP_ORDER.indexOf(a)
		const ib = EXT_GROUP_ORDER.indexOf(b)
		return (ia === -1 ? 99 : ia) - (ib === -1 ? 99 : ib) || a.localeCompare(b)
	})
	return keys.map(k => ({ label: k, modules: groups.get(k)! }))
})

const externalCount = computed(() => (props.comp.externals ?? []).length)
const moduleName = (m: string): string => m.split('/').pop() ?? m

// Props dont le type expose un symbole Vuetify : couplage de l'API publique
// (le consommateur doit typer ses valeurs avec Vuetify).
const vtLeakedProps = computed(() =>
	props.comp.props.filter(p => p.vtRefs?.length).map(p => p.name),
)

// Pop-in : focus initial sur le dialogue et fermeture via Échap.
const panelEl = ref<HTMLElement | null>(null)
function onKey(e: KeyboardEvent): void {
	if (e.key === 'Escape') emit('close')
}
onMounted(() => {
	panelEl.value?.focus()
	window.addEventListener('keydown', onKey)
})
onBeforeUnmount(() => window.removeEventListener('keydown', onKey))
</script>

<template>
	<div class="detail-backdrop" @click.self="emit('close')">
		<aside
			ref="panelEl"
			class="detail"
			role="dialog"
			aria-modal="true"
			:aria-label="`Détail de ${comp.name}`"
			tabindex="-1"
		>
			<header>
				<div class="detail-title">
					<h2>{{ comp.name }}</h2>
					<div class="tags">
						<span class="tag" :style="{ background: catColors[0], border: '1px solid ' + catColors[1] }">{{ comp.category }}</span>
						<span v-if="comp.deprecated" class="tag dep">
							Déprécié{{ comp.replacements.length ? ` → ${comp.replacements.join(', ')}` : '' }}
						</span>
					</div>
				</div>
				<button class="close" type="button" aria-label="Fermer le panneau" @click="emit('close')">×</button>
			</header>

			<div class="detail-body">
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

				<div class="detail-cols">
					<section>
						<h3>Utilisé par ({{ comp.dependants.length }})</h3>
						<ul v-if="comp.dependants.length" class="link-list">
							<li v-for="d in comp.dependants" :key="d">
								<button type="button" @click="emit('focus', d)">{{ d }}</button>
							</li>
						</ul>
						<p v-else class="empty">Aucun composant ne l'utilise.</p>
					</section>

					<section>
						<h3>Dépend de ({{ comp.deps.length }})</h3>
						<ul v-if="comp.deps.length" class="link-list">
							<li v-for="d in comp.deps" :key="d.target">
								<button type="button" @click="emit('focus', d.target)">{{ d.target }}</button>
								<small> ({{ d.kind }})</small>
							</li>
						</ul>
						<p v-else class="empty">Aucune dépendance interne.</p>
					</section>
				</div>

				<section>
					<h3>Props ({{ comp.props.length }})</h3>
					<table v-if="comp.props.length">
						<thead>
							<tr><th>Nom</th><th>Type</th><th>Requis</th><th>Défaut</th></tr>
						</thead>
						<tbody>
							<tr v-for="p in comp.props" :key="p.name">
								<td class="mono">{{ p.kind === 'model' ? `v-model:${p.name}` : p.name }}</td>
								<td
									class="mono"
									:class="{ 'vt-leak': p.vtRefs?.length }"
									:title="p.vtRefs?.length ? `Type Vuetify exposé : ${p.vtRefs.join(', ')}` : undefined"
								>{{ p.type || '-' }}</td>
								<td>{{ p.required ? 'oui' : 'non' }}</td>
								<td class="mono">{{ p.def !== undefined ? p.def : '-' }}</td>
							</tr>
						</tbody>
					</table>
					<p v-else class="empty">Aucune prop détectée.</p>
					<p v-if="vtLeakedProps.length" class="vt-leak-note">
						⚠ {{ vtLeakedProps.length }} prop{{ vtLeakedProps.length > 1 ? 's' : '' }} exposent un type Vuetify : {{ vtLeakedProps.join(', ') }}
					</p>
				</section>

				<div class="detail-cols">
					<section v-if="comp.vuetify.length">
						<h3>API Vuetify</h3>
						<p>
							<span v-for="(v, i) in comp.vuetify" :key="v.name">
								<span :class="vtClass(v)">{{ v.name }}</span>{{ i < comp.vuetify.length - 1 ? ', ' : '' }}
							</span>
						</p>
					</section>

					<section v-if="comp.internalChildren.length || comp.sharedChildren.length">
						<h3>Sous-composants internes</h3>
						<p class="empty">
							{{ [...comp.internalChildren, ...comp.sharedChildren.map(s => `${s}*`)].join(', ') }}
						</p>
					</section>
				</div>

				<div class="detail-cols">
					<section v-if="externalCount">
						<h3>Composables & utils externes ({{ externalCount }})</h3>
						<div v-for="g in externalsByGroup" :key="g.label" class="file-group">
							<h4>{{ g.label }} <span class="count">{{ g.modules.length }}</span></h4>
							<ul class="file-list">
								<li v-for="m in g.modules" :key="m.module" :title="m.module">
									{{ moduleName(m.module) }}<small v-if="m.names.length" class="names"> : {{ m.names.join(', ') }}</small>
								</li>
							</ul>
						</div>
					</section>

					<section v-if="fileCount">
						<h3>Fichiers ({{ fileCount }})</h3>
						<div v-for="g in filesByKind" :key="g.kind" class="file-group">
							<h4>{{ g.label }} <span class="count">{{ g.files.length }}</span></h4>
							<ul class="file-list">
								<li v-for="f in g.files" :key="f.path" :title="f.path">{{ fileName(f.path) }}</li>
							</ul>
						</div>
					</section>
				</div>
			</div>
		</aside>
	</div>
</template>
