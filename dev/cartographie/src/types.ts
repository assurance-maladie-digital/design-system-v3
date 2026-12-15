export interface PropDef {
	name: string
	type: string
	optional: boolean
	required: boolean
	def?: string
	kind: 'prop' | 'model'
	// symboles Vuetify exposés par le type (fuite de couplage sur l'API publique)
	vtRefs?: string[]
}

export type EdgeKind = 'import + template' | 'import seul' | 'template seul'

export interface DepEdge {
	target: string
	kind: EdgeKind
}

export interface VuetifyApi {
	name: string
	barrel: boolean
	api: boolean
	// importé via un sous-chemin dédié (vuetify/components/X, composantsVuetify)
	sub: boolean
	// utilisé en template sans import local (enregistrement global)
	tpl: boolean
}

// Classification des fichiers liés à un composant (script component-graph).
export type RelatedFileKind =
	| 'component'
	| 'locales'
	| 'script'
	| 'test'
	| 'story'
	| 'doc'
	| 'style'
	| 'accessibility'
	| 'asset'

export interface RelatedFile {
	// chemin posix relatif à la racine du dépôt (ex. src/components/SyAlert/locales.ts)
	path: string
	kind: RelatedFileKind
}

// Module interne hors src/components utilisé par un composant
// (composables, utils, services, directives, designTokens…).
export interface ExternalUse {
	// chemin posix relatif à src/ sans extension (ex. composables/useValidation)
	module: string
	names: string[]
}

export interface ComponentInfo {
	name: string
	category: string
	deprecated: boolean
	replacements: string[]
	props: PropDef[]
	deps: DepEdge[]
	dependants: string[]
	vuetify: VuetifyApi[]
	// modules internes hors src/components utilisés par le sous-arbre
	externals?: ExternalUse[]
	// inventaire des fichiers du dossier du composant, classés par kind
	files?: RelatedFile[]
	internalChildren: string[]
	sharedChildren: string[]
}

export interface GraphData {
	generatedAt: string
	categories: string[]
	components: ComponentInfo[]
}

export interface GroupData {
	label: string
	fill: string
	stroke: string
	members: string[]
	dimmed: boolean
}

export interface NodeData {
	comp: ComponentInfo
	fill: string
	stroke: string
	showProps: boolean
	highlighted: boolean
	dimmed: boolean
	selected: boolean
	impactedBy: string[]
	absorbs: string[]
	// ouvre le panneau détail du composant nommé (injecté par decorateNodes)
	openDetail?: (name: string) => void
}

// Décision simulée dans le scénario v2 (non persistante côté DS)
export type Decision =
	| { kind: 'deprecate', name: string, comment?: string }
	| { kind: 'merge', name: string, into: string, comment?: string }

// État des filtres piloté par la sidebar (v-model multiple vers App.vue).
export interface FilterState {
	query: string
	propFilter: string
	showProps: boolean
	onlyDeprecated: boolean
	activeCats: Set<string>
}

export interface GraphElements {
	nodes: FlowNode[]
	edges: FlowEdge[]
}

// Sous-ensemble structurel du type Node de @vue-flow/core.
// Le type générique complet provoque des erreurs TS « instantiation
// excessively deep » dans les computed qui le remappent.
export interface FlowNode {
	id: string
	type?: any
	position: { x: number, y: number }
	data?: any
	hidden?: any
	class?: any
	style?: any
	draggable?: any
	selectable?: any
	connectable?: any
}

export interface FlowEdge {
	id: string
	source: string
	target: string
	type?: any
	animated?: boolean
	markerEnd?: any
	style?: any
	label?: string
	data?: any
	hidden?: any
	class?: any
}
