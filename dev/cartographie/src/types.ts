export interface PropDef {
	name: string
	type: string
	optional: boolean
	required: boolean
	def?: string
	kind: 'prop' | 'model'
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
}
