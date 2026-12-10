// Cartographie des composants publics du DS (hors Amelipro).
//
// Contrats Vue extraits via l'AST TypeScript (ts.createProgram + virtual host) :
//   - defineProps<T>() / defineProps({...}) : nom, type, optionnel/requis
//   - withDefaults(...) : valeur par défaut de chaque prop
//   - defineModel(...)  : modèles nommés (burgerMenu, complete, modelValue…)
//
// Imbrications : pour chaque composant, le sous-arbre de fichiers atteint
// depuis le fichier racine exporté via le graphe d'imports est scanné
// (les .vue du dossier jamais importés, ex. démos de stories, sont exclus).
// Une arête A -> B est qualifiée selon la preuve détectée :
//   "import + template" | "import seul" | "template seul".
//
// Usage : node scripts/component-graph.mjs [--debug]
// Sortie : doc/Composants/cartographie-composants.md

import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import ts from 'typescript'

const DEBUG = process.argv.includes('--debug')
const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)))
const SRC = path.join(root, 'src')
const COMPONENTS = path.join(SRC, 'components')
const INDEX = path.join(COMPONENTS, 'index.ts')
const OUT = path.join(root, 'doc', 'Composants', 'cartographie-composants.md')
const AMELI = `${path.sep}Amelipro${path.sep}`

// ---------- helpers fichiers ----------

function readFileSafe(p) {
	try { return fs.readFileSync(p, 'utf8') }
	catch { return null }
}

function resolveImport(spec, fromFile) {
	let p
	if (spec.startsWith('@/')) p = path.join(SRC, spec.slice(2))
	else if (spec.startsWith('.')) p = path.resolve(path.dirname(fromFile), spec)
	else return null
	for (const cand of [p, p + '.ts', p + '.vue', p + '.d.ts', path.join(p, 'index.ts')]) {
		if (fs.existsSync(cand) && fs.statSync(cand).isFile()) return cand
	}
	return null
}

// tous les .vue de src/components hors Amelipro
function walk(dir, acc = []) {
	for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
		const p = path.join(dir, e.name)
		if (e.isDirectory()) {
			if (p.includes(AMELI) || p.endsWith(`${path.sep}Amelipro`)) continue
			walk(p, acc)
		}
		else if (e.name.endsWith('.vue')) acc.push(p)
	}
	return acc
}

// ---------- 1. composants publics depuis index.ts ----------

const indexSrc = readFileSafe(INDEX)
const components = [] // { name, file, category }
let category = 'Divers'
const componentImports = {}

for (const raw of indexSrc.split('\n')) {
	const line = raw.trim()
	const cat = line.match(/^\/\/\s*(.+)$/)
	if (cat && !line.startsWith('// =') && !/\b(export|import)\b/.test(cat[1])) category = cat[1].trim()
	const impComp = line.match(/^import\s+(\w+)\s+from\s+'([^']+\.vue)'/)
	if (impComp) {
		const f = resolveImport(impComp[2], INDEX)
		if (f) componentImports[impComp[1]] = f
	}
	const exp = line.match(/^export\s+\{\s*default\s+as\s+(\w+)\s*\}\s+from\s+'([^']+)'/)
	if (exp) {
		const f = resolveImport(exp[2], INDEX)
		if (f && !f.includes(AMELI)) components.push({ name: exp[1], file: f, category })
		continue
	}
	const expConst = line.match(/^export\s+const\s+(\w+)\s*=\s*(\w+?)(?:\s+as\s|\s*$)/)
	if (expConst && componentImports[expConst[2]]) {
		const f = componentImports[expConst[2]]
		if (!f.includes(AMELI)) components.push({ name: expConst[1], file: f, category })
	}
}

// Sous-composants documentés ajoutés manuellement au graphe, sans export dans
// index.ts : le périmètre reste « public + cette liste », pas d'impact sur
// l'API du DS.
const EXTRA_COMPONENTS = [
	{ name: 'DateTextInput', file: 'components/DatePicker/DateTextInput/DateTextInput.vue', category: 'Formulaires' },
	{ name: 'ComplexDatePicker', file: 'components/DatePicker/ComplexDatePicker/ComplexDatePicker.vue', category: 'Formulaires' },
]
for (const extra of EXTRA_COMPONENTS) {
	const f = path.join(SRC, extra.file)
	if (fs.existsSync(f) && !f.includes(AMELI)) components.push({ name: extra.name, file: f, category: extra.category })
}

// répertoires propres à chaque composant public
const compDirs = components.map(c => ({ name: c.name, dir: path.dirname(c.file) }))

// rattache un fichier .vue à son composant public propriétaire
function ownerOf(file) {
	let best = null
	for (const { name, dir } of compDirs) {
		if (file.startsWith(dir + path.sep) || file === dir) {
			if (!best || dir.length > best.dir.length) best = { name, dir }
		}
	}
	if (best) return best.name
	// repli : dossier de 1er niveau ne contenant qu'un seul composant public
	const rel = path.relative(COMPONENTS, file)
	const top = rel.split(path.sep)[0]
	const inTop = compDirs.filter(d => path.relative(COMPONENTS, d.dir).split(path.sep)[0] === top)
	if (inTop.length === 1) return inTop[0].name
	// plusieurs publics dans le même dossier (ex. DatePicker/ avec DateTextInput
	// et ComplexDatePicker en nœuds manuels) : rattacher au composant éponyme
	const named = inTop.find(d => d.name.toLowerCase() === top.toLowerCase())
	if (named) return named.name
	return null
}

const allVueFiles = walk(COMPONENTS)
const ownedBy = new Map() // compName -> [fichiers]
const orphans = []
for (const f of allVueFiles) {
	const owner = ownerOf(f)
	if (owner) {
		if (!ownedBy.has(owner)) ownedBy.set(owner, [])
		ownedBy.get(owner).push(f)
	}
	else orphans.push(f)
}
for (const c of components) {
	if (!ownedBy.has(c.name)) ownedBy.set(c.name, [c.file])
}

// ---------- 1bis. inventaire des fichiers liés par type ----------
// Tous les fichiers du dossier d'un composant (pas seulement les .vue) sont
// rattachés à leur propriétaire via ownerOf et classés par type : locales,
// tests, stories, doc… Consommé par le panneau détail de la mini app.
function walkAllFiles(dir, acc = []) {
	for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
		const p = path.join(dir, e.name)
		if (e.isDirectory()) {
			if (p.includes(AMELI) || p.endsWith(`${path.sep}Amelipro`)) continue
			walkAllFiles(p, acc)
		}
		else acc.push(p)
	}
	return acc
}

function fileKind(file) {
	const base = path.basename(file)
	if (/[\\/]tests?[\\/]/.test(file) || /\.(a11y\.|snippets\.|visual\.)?spec\.|\.cy\./.test(base)) return 'test'
	if (/[\\/]accessibilite[\\/]/.test(file)) return 'accessibility'
	if (/^locales\.(ts|js|json)$/.test(base)) return 'locales'
	if (/\.stories\.(ts|tsx|js)$/.test(base)) return 'story'
	if (/\.mdx?$/.test(base)) return 'doc'
	if (/\.vue$/.test(base)) return 'component'
	if (/\.(s?css|sass|less)$/.test(base)) return 'style'
	if (/\.([cm]?ts|[cm]?js)$/.test(base)) return 'script'
	return 'asset'
}

for (const c of components) c.files = []
for (const f of walkAllFiles(COMPONENTS)) {
	const owner = ownerOf(f)
	if (!owner) continue
	components.find(c => c.name === owner)
		?.files.push({ path: path.relative(root, f).split(path.sep).join('/'), kind: fileKind(f) })
}
for (const c of components) c.files.sort((a, b) => a.path.localeCompare(b.path))

// ---------- 1ter. dépréciations (story DeprecationNotice) ----------
// Convention du DS (cf. scripts/generate-component-info.mjs) : un composant
// déprécié expose une story DeprecationNotice via createDeprecationNotice
// ([{ label: '<Remplaçant>', url: '…' }]) dans ses .stories.ts/.mdx.
const DEPRECATION_MARKER = /createDeprecationNotice|DeprecationNotice/
function findDocFiles(dir, acc = []) {
	try {
		for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
			const p = path.join(dir, e.name)
			if (e.isDirectory()) findDocFiles(p, acc)
			else if (e.name.endsWith('.stories.ts') || e.name.endsWith('.mdx')) acc.push(p)
		}
	}
	catch { /* dossier absent : ignoré */ }
	return acc
}
for (const c of components) {
	c.deprecated = false
	c.replacements = []
	for (const f of findDocFiles(path.dirname(c.file))) {
		const src = readFileSafe(f) ?? ''
		if (!DEPRECATION_MARKER.test(src)) continue
		c.deprecated = true
		const block = src.match(/createDeprecationNotice\(\s*\[([\s\S]*?)\]\s*\)/)?.[1] ?? ''
		for (const m of block.matchAll(/label:\s*'([^']+)'/g)) {
			if (!c.replacements.includes(m[1])) c.replacements.push(m[1])
		}
	}
}
const depInfo = c => c.deprecated
	? ` *(déprécié${c.replacements.length ? ` → ${c.replacements.join(', ')}` : ''})*`
	: ''

// ---------- 1quater. rattachement par imports (fichiers partagés) ----------
// Un .vue hors arborescence d'un composant public mais importé par son graphe
// d'imports (direct ou transitif, import() dynamiques inclus) est rattaché à
// chaque composant utilisateur : ex. Tables/common/*, Common/IconSlot.
const SRC_FILES_RE = /\.(vue|ts|js)$/
function walkSrc(dir, acc = []) {
	for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
		const p = path.join(dir, e.name)
		if (e.isDirectory()) {
			if (p.includes(AMELI) || p.endsWith(`${path.sep}Amelipro`)) continue
			walkSrc(p, acc)
		}
		else if (SRC_FILES_RE.test(e.name)) acc.push(p)
	}
	return acc
}
const allSrcFiles = walkSrc(COMPONENTS)
const srcFileSet = new Set(allSrcFiles)
const importGraph = new Map() // fichier -> fichiers importés (statiques + dynamiques)
for (const f of allSrcFiles) {
	const src = readFileSafe(f) ?? ''
	const targets = new Set()
	for (const m of src.matchAll(/import\s+(?:type\s+)?[\w{*][^'"]*?from\s+'([^']+)'/g)) {
		const t = resolveImport(m[1], f)
		if (t && srcFileSet.has(t)) targets.add(t)
	}
	for (const m of src.matchAll(/import\(\s*['"]([^'"]+)['"]\s*\)/g)) {
		const t = resolveImport(m[1], f)
		if (t && srcFileSet.has(t)) targets.add(t)
	}
	importGraph.set(f, targets)
}
// BFS depuis les fichiers possédés ; les .vue d'un autre composant public ne
// sont pas traversés (leur sous-arbre relève de leur propre relevé).
const VUETIFY_IMPORT_RE = /import\s+(?:type\s+)?([^'"]*?)\s+from\s+'([^']+)'/g
function specNames(spec, fallback) {
	const names = []
	const braces = spec.match(/\{([^}]*)\}/)
	if (braces) {
		for (const s of braces[1].split(',')) {
			const n = s.trim().replace(/^type\s+/, '').split(/\s+as\s+/)[0].trim()
			if (n) names.push(n)
		}
	}
	const def = spec.replace(/\{[^}]*\}/, '').replace(/,$/, '').trim()
	if (def && !def.startsWith('*')) names.push(def)
	if (!names.length && fallback) names.push(fallback)
	return names
}
const sharedUse = new Map() // .vue non possédé -> composants publics l'atteignant
const vuetifyUsers = new Map() // API Vuetify -> composants DS
const vuetifyFlags = new Map() // API Vuetify -> flags agrégés (tous utilisateurs)

// Imports internes hors src/components (composables, utils, services,
// constants, directives, designTokens…) : relevés par module, chemin
// relatif à src/ sans extension, avec les symboles importés.
function recordExternal(c, fromFile, spec, mod) {
	if (!(mod.startsWith('@/') || mod.startsWith('.'))) return
	const t = resolveImport(mod, fromFile)
	if (!t || srcFileSet.has(t) || !t.startsWith(SRC)) return
	const key = path.relative(SRC, t).split(path.sep).join('/')
		.replace(/\.d\.ts$|\.(vue|[cm]?[tj]sx?)$/, '')
	if (!c.externals.has(key)) c.externals.set(key, new Set())
	for (const n of specNames(spec, null)) c.externals.get(key).add(n)
}
for (const c of components) {
	c.sharedChildren = new Set()
	// sous-arbre d'implémentation : BFS depuis le seul fichier racine exporté.
	// Les .vue d'un autre composant public ne sont pas traversés ; les fichiers
	// possédés mais jamais atteints (démos de stories, ex. SyIconAccessibility)
	// n'entrent pas dans le relevé : leurs imports ne sont pas des dépendances.
	const seen = new Set([c.file])
	const queue = [c.file]
	while (queue.length) {
		const f = queue.shift()
		for (const t of importGraph.get(f) ?? []) {
			if (seen.has(t)) continue
			const owner = t.endsWith('.vue') ? ownerOf(t) : null
			if (owner && owner !== c.name) continue
			seen.add(t)
			if (t.endsWith('.vue') && !owner) {
				c.sharedChildren.add(t)
				if (!sharedUse.has(t)) sharedUse.set(t, new Set())
				sharedUse.get(t).add(c.name)
			}
			// les fichiers partagés et possédés sont traversés : leur sous-graphe
			// peut rattacher d'autres .vue (ex. SyTableFilter -> getFilterComponent
			// -> import() dynamiques des filtres)
			queue.push(t)
		}
	}
	c.implFiles = seen // fichiers du composant utilisés par l'implémentation
	// API Vuetify : relevée sur tout le sous-arbre atteint (possédés, fichiers
	// partagés, .ts transitifs) ; les fichiers d'un autre composant public sont
	// exclus : leur usage relève de leur propre ligne.
	c.vuetify = new Map() // nom -> { barrel, api }
	c.externals = new Map() // module src/ -> symboles importés
	for (const f of seen) {
		const o = ownerOf(f)
		if (o && o !== c.name) continue
		const src = readFileSafe(f) ?? ''
		for (const m of src.matchAll(VUETIFY_IMPORT_RE)) {
			const [, spec, mod] = m
			const isVuetify = mod === 'vuetify' || mod.startsWith('vuetify/') || mod.startsWith('@/composantsVuetify/')
			if (!isVuetify) { recordExternal(c, f, spec, mod); continue }
			const barrel = mod === 'vuetify/components'
			const deep = isVuetify && !barrel && mod !== 'vuetify'
				&& !mod.startsWith('vuetify/components/') && !mod.startsWith('@/composantsVuetify/')
			const names = specNames(spec, deep ? mod : (mod === 'vuetify' ? 'vuetify' : null))
			for (const n of names) {
				const e = c.vuetify.get(n) ?? { barrel: false, api: false, sub: false, tpl: false }
				if (barrel) e.barrel = true
				else if (deep || mod === 'vuetify') e.api = true
				else e.sub = true
				c.vuetify.set(n, e)
			}
		}
		// composants Vuetify en template sans import local (enregistrement
		// global) : invisibles pour le relevé d'imports ; relevés ici.
		if (f.endsWith('.vue')) {
			const tpl = src.match(/<template[\s\S]*?>([\s\S]*?)<\/template>/i)?.[1] ?? ''
			for (const m of tpl.matchAll(/<(V[A-Z][A-Za-z0-9]*)\b/g)) {
				const e = c.vuetify.get(m[1]) ?? { barrel: false, api: false, sub: false, tpl: false }
				e.tpl = true
				c.vuetify.set(m[1], e)
			}
			for (const m of tpl.matchAll(/<v-([a-z0-9-]+)\b/gi)) {
				const name = 'V' + m[1].split('-').map(s => s[0]?.toUpperCase() + s.slice(1)).join('')
				const e = c.vuetify.get(name) ?? { barrel: false, api: false, sub: false, tpl: false }
				e.tpl = true
				c.vuetify.set(name, e)
			}
		}
	}
	for (const [v, f] of c.vuetify) {
		if (!vuetifyUsers.has(v)) {
			vuetifyUsers.set(v, new Set())
			vuetifyFlags.set(v, { barrel: false, api: false, sub: false, tpl: false })
		}
		vuetifyUsers.get(v).add(c.name)
		const a = vuetifyFlags.get(v)
		a.barrel ||= f.barrel
		a.api ||= f.api
		a.sub ||= f.sub
		a.tpl ||= f.tpl
	}
}
// orphelins réels : ni possédés, ni atteints depuis un composant public
const trueOrphans = allVueFiles.filter(f => !ownerOf(f) && !sharedUse.has(f))

// ---------- 2. dépendances : import vs template ----------

for (const c of components) {
	c.importDeps = new Set()
	c.templateDeps = new Set()
	c.internalChildren = new Set()

	for (const f of ownedBy.get(c.name)) {
		const src = readFileSafe(f) ?? ''
		// imports -> composant public cible
		for (const m of src.matchAll(/import\s+(?:type\s+)?[\w{*][^'"]*?from\s+'([^']+)'/g)) {
			const target = resolveImport(m[1], f)
			if (!target || !target.endsWith('.vue') || target.includes(AMELI)) continue
			const owner = ownerOf(target)
			if (owner && owner !== c.name) c.importDeps.add(owner)
		}
		// balises PascalCase dans <template>
		const tpl = src.match(/<template[\s\S]*?>([\s\S]*?)<\/template>/i)?.[1] ?? ''
		for (const m of tpl.matchAll(/<([A-Z][A-Za-z0-9]*)\b/g)) c.templateDeps.add(m[1])
	}
	// ne garder que des cibles publiques, hors auto-référence
	c.templateDeps = new Set([...c.templateDeps].filter(d => components.some(x => x.name === d) && d !== c.name))
	// sous-composants internes : .vue possédés par le composant autres que sa racine
	for (const f of ownedBy.get(c.name)) {
		if (f !== c.file) c.internalChildren.add(path.basename(f, '.vue'))
	}
}

function edgeLabel(a, b) {
	const i = a.importDeps.has(b)
	const t = a.templateDeps.has(b)
	if (i && t) return 'import + template'
	if (t) return 'template seul'
	return 'import seul'
}

// ---------- 3. AST TypeScript : contrats props ----------

// fichiers virtuels : le <script setup> de chaque .vue injecté en .ts
const virtual = new Map() // virtPath -> { file (vue), source }
const allFiles = new Map() // virtPath -> sf

const options = {
	strict: false,
	target: ts.ScriptTarget.ESNext,
	module: ts.ModuleKind.ESNext,
	moduleResolution: ts.ModuleResolutionKind.Bundler,
	jsx: ts.JsxEmit.Preserve,
	allowJs: true,
	skipLibCheck: true,
	noEmit: true,
	baseUrl: root,
	paths: { '@/*': ['./src/*'] },
	types: [],
}

const host = ts.createCompilerHost(options)
const origGetSourceFile = host.getSourceFile.bind(host)
host.getSourceFile = (fileName, lang) => {
	const key = path.normalize(fileName)
	if (virtual.has(key)) return ts.createSourceFile(fileName, virtual.get(key).source, lang, true)
	return origGetSourceFile(fileName, lang)
}
const origFileExists = host.fileExists.bind(host)
host.fileExists = f => virtual.has(path.normalize(f)) || origFileExists(f)
const origReadFile = host.readFile.bind(host)
host.readFile = f => (virtual.has(path.normalize(f)) ? virtual.get(path.normalize(f)).source : origReadFile(f))

const rootNames = []
for (const c of components) {
	const src = readFileSafe(c.file) ?? ''
	const script = src.match(/<script[^>]*setup[^>]*>([\s\S]*?)<\/script>/i)?.[1]
		?? src.match(/<script[^>]*>([\s\S]*?)<\/script>/i)?.[1]
		?? ''
	const vp = path.normalize(c.file.replace(/\.vue$/, '.virt.ts'))
	virtual.set(vp, { file: c.file, source: script })
	c.virtPath = vp
	rootNames.push(vp)
}

const program = ts.createProgram({ rootNames, options, host })
const checker = program.getTypeChecker()

function text(node) {
	return node.getText().replace(/\s+/g, ' ').trim()
}

function cap(s, n = 90) {
	return s.length > n ? s.slice(0, n - 1) + '…' : s
}

// valeurs par défaut issues de withDefaults({}, {...}) : gère les spreads identifiants
function collectDefaults(objLit, sf, acc = new Map()) {
	for (const prop of objLit.properties) {
		if (ts.isPropertyAssignment(prop) && (ts.isIdentifier(prop.name) || ts.isStringLiteral(prop.name))) {
			acc.set(prop.name.text, cap(text(prop.initializer), 60))
		}
		else if (ts.isSpreadAssignment(prop) && ts.isIdentifier(prop.expression)) {
			const sym = checker.getSymbolAtLocation(prop.expression)
			const decl = sym?.declarations?.[0]
			if (decl && ts.isVariableDeclaration(decl) && decl.initializer && ts.isObjectLiteralExpression(decl.initializer)) {
				collectDefaults(decl.initializer, sf, acc)
			}
			else acc.set(`…${prop.expression.getText()}`, '(objet externe)')
		}
	}
	return acc
}

function extractContract(sf) {
	const props = [] // {name, type, optional, required, def, kind:'prop'|'model'}
	const defaults = new Map()
	let dpCall = null
	const dps = []

	const visit = (n) => {
		if (ts.isCallExpression(n) && ts.isIdentifier(n.expression)) {
			const name = n.expression.text
			if (name === 'defineProps') dps.push(n)
			else if (name === 'withDefaults' && n.arguments[0] && ts.isCallExpression(n.arguments[0])) {
				const inner = n.arguments[0]
				if (ts.isIdentifier(inner.expression) && inner.expression.text === 'defineProps') {
					dps.push(inner)
					if (n.arguments[1] && ts.isObjectLiteralExpression(n.arguments[1])) {
						collectDefaults(n.arguments[1], sf, defaults)
					}
				}
			}
			else if (name === 'defineModel') {
				const nameArg = n.arguments.find(a => ts.isStringLiteral(a))
				const optArg = n.arguments.find(a => ts.isObjectLiteralExpression(a))
				const model = {
					name: nameArg?.text ?? 'modelValue',
					type: n.typeArguments?.[0] ? cap(text(n.typeArguments[0])) : '',
					optional: true,
					required: false,
					def: undefined,
					kind: 'model',
				}
				if (optArg) {
					for (const p of optArg.properties) {
						if (ts.isPropertyAssignment(p) && ts.isIdentifier(p.name)) {
							if (p.name.text === 'required' && p.initializer.getText() === 'true') { model.required = true; model.optional = false }
							if (p.name.text === 'default') model.def = cap(text(p.initializer), 60)
						}
					}
				}
				props.push(model)
			}
		}
		ts.forEachChild(n, visit)
	}
	visit(sf)
	dpCall = dps.find(d => d.typeArguments?.length) ?? dps[0]
	if (!dpCall) return props

	// defineProps<T>
	const tArg = dpCall.typeArguments?.[0]
	if (tArg) {
		const t = checker.getTypeFromTypeNode(tArg)
		for (const sym of checker.getPropertiesOfType(t)) {
			if (sym.flags & ts.SymbolFlags.Method) continue
			const optional = (sym.flags & ts.SymbolFlags.Optional) !== 0
			let type = ''
			const decl = sym.declarations?.[0]
			if (decl && ts.isPropertySignature(decl) && decl.type) type = cap(text(decl.type))
			else {
				try { type = cap(checker.typeToString(checker.getTypeOfSymbolAtLocation(sym, dpCall))) }
				catch { type = '' }
			}
			if (type === 'any' || type === 'unknown') type = ''
			const def = defaults.get(sym.name)
			props.push({
				name: sym.name,
				type,
				optional,
				required: !optional && def === undefined,
				def,
				kind: 'prop',
			})
		}
	}
	// defineProps({ ... }) forme runtime
	else if (dpCall.arguments[0] && ts.isObjectLiteralExpression(dpCall.arguments[0])) {
		for (const p of dpCall.arguments[0].properties) {
			if (!ts.isPropertyAssignment(p) && !ts.isShorthandPropertyAssignment(p)) continue
			const name = (ts.isIdentifier(p.name) || ts.isStringLiteral(p.name)) ? p.name.text : '?'
			let type = '', def, required = false
			if (ts.isPropertyAssignment(p) && ts.isObjectLiteralExpression(p.initializer)) {
				for (const sub of p.initializer.properties) {
					if (!ts.isPropertyAssignment(sub) || !ts.isIdentifier(sub.name)) continue
					if (sub.name.text === 'required' && sub.initializer.getText() === 'true') required = true
					else if (sub.name.text === 'default') def = cap(text(sub.initializer), 60)
					else if (sub.name.text === 'type') {
						const init = sub.initializer
						type = ts.isIdentifier(init) ? init.text.toLowerCase()
							: ts.isAsExpression(init) ? cap(text(init.type))
							: ts.isArrayLiteralExpression(init) ? init.elements.map(e => text(e)).join(' ou ')
							: cap(text(init))
					}
				}
			}
			props.push({ name, type, optional: !required, required, def, kind: 'prop' })
		}
	}
	return props
}

for (const c of components) {
	const sf = program.getSourceFile(c.virtPath)
	c.props = sf ? extractContract(sf) : []
	const seen = new Set()
	c.props = c.props.filter(p => (seen.has(p.name) ? false : (seen.add(p.name), true)))
	if (DEBUG && !c.props.length) console.error(`[sans contrat] ${c.name}`)
}

// ---------- 3bis. fuites Vuetify dans les types de props ----------
// Une prop « fuit » Vuetify si son type référence un symbole importé de
// 'vuetify*' ou '@/composantsVuetify/*', directement (VuetifyValidationRule)
// ou via un alias interne qui en dérive (IconType…). Détection lexicale sur
// le texte du type : les unions de littéraux qui recopient des valeurs
// Vuetify ne sont pas marquées (elles ne couplent pas l'API).
const allSrcAnyFiles = walkSrc(SRC)
const TAINTED = new Set()
for (const f of allSrcAnyFiles) {
	const src = readFileSafe(f) ?? ''
	for (const m of src.matchAll(VUETIFY_IMPORT_RE)) {
		const [, spec, mod] = m
		const isVt = mod === 'vuetify' || mod.startsWith('vuetify/') || mod.startsWith('@/composantsVuetify/')
		if (!isVt) continue
		for (const n of specNames(spec, mod === 'vuetify' ? 'vuetify' : null)) TAINTED.add(n)
	}
}
// alias internes dérivant d'un symbole Vuetify, propagés à point fixe
// pour couvrir les chaînes (type B = A ; A dérivant de Vuetify).
const TYPE_DECL_RE = /export\s+type\s+(\w+)\s*=\s*([^\n]+)|export\s+interface\s+(\w+)\s+extends\s+([^\n{]+)/g
const IDENT_RE = /[A-Za-z_$][\w$]*/g
let taintGrew = true
for (let i = 0; i < 8 && taintGrew; i++) {
	taintGrew = false
	for (const f of allSrcAnyFiles) {
		const src = readFileSafe(f) ?? ''
		for (const m of src.matchAll(TYPE_DECL_RE)) {
			const name = m[1] ?? m[3]
			const body = m[2] ?? m[4] ?? ''
			if (TAINTED.has(name)) continue
			if ((body.match(IDENT_RE) ?? []).some(id => TAINTED.has(id))) {
				TAINTED.add(name)
				taintGrew = true
			}
		}
	}
}
for (const c of components) {
	for (const p of c.props) {
		if (!p.type) continue
		const refs = [...new Set((p.type.match(IDENT_RE) ?? []).filter(id => TAINTED.has(id)))]
		if (refs.length) p.vtRefs = refs
	}
}

const byCat = new Map()
for (const c of components) {
	if (!byCat.has(c.category)) byCat.set(c.category, [])
	byCat.get(c.category).push(c)
}

function escCell(s) {
	return String(s).replace(/\|/g, '\\|').replace(/\*/g, '\\*').replace(/\n/g, ' ')
}

let md = `# Cartographie des composants du Design System

> Généré automatiquement par scripts/component-graph.mjs : ne pas éditer à la main.
> Périmètre : ${components.length} composants publics exportés par src/components/index.ts, **hors composants Amelipro**.

## Méthodologie et limites

- **Contrats** : extraits via l'AST TypeScript depuis le fichier racine exporté de chaque composant.
  defineProps (forme type et forme objet), withDefaults (valeurs par défaut, y compris les spreads
  d'objets locaux comme validationPropsDefaults), defineModel (modèles nommés : burgerMenu, complete…).
- **Requis** : prop non optionnelle dans le type ET sans valeur par défaut (avec withDefaults, Vue
  traite une prop avec défaut comme optionnelle côté consommateur).
- **Arêtes** : qualifiées par la preuve détectée dans l'arborescence du composant :
  « import + template » (importé et instancié), « import seul » (importé, usage non visible dans le
  template : rendu dynamique, re-export, référence de type), « template seul » (balise utilisée sans
  import détecté : enregistrement global ou résolution indirecte).
- **Types** : les types sont repris du code source ; les références non résolues apparaissent telles
  quelles. Les props héritées d'interfaces étendues (FieldValidationProps…) sont aplaties dans la liste.
- **Couverture** : les contrats sont lus sur le fichier exporté seul ; les dépendances sont agrégées
  sur le sous-arbre de fichiers atteint depuis la racine via les imports (sous-composants inclus ;
  les .vue du dossier jamais importés, ex. démos de stories, sont exclus).
- **Diagrammes** : dans les classDiagrams, « +prop? » = prop optionnelle ; « +nom~model~ » = v-model
  (defineModel) ; les signatures complètes (type, requis, défaut) sont dans les tables sous chaque diagramme.
- **Dépréciés** : un composant exposant une story DeprecationNotice est marqué « (déprécié → remplaçant) »
  dans les titres et regroupé dans le bloc « Dépréciés » (encadrement rouge pointillé) du graphe global.
- **Vuetify** : usage relevé par composant sur son sous-arbre de fichiers (possédés + partagés,
  transitifs). Couleurs dans la visionneuse HTML : vert = import par sous-chemin (forme recommandée),
  rouge = import via le barrel 'vuetify/components' (à corriger : pèse sur le bundle),
  bleu = API qui n'est pas un composant Vue (composables useDisplay/useTheme, types, 'vuetify/lib').
- **Fuites Vuetify dans les props** : un type de prop suivi de « ⚠ » expose un symbole issu de
  'vuetify*' ou un alias interne qui en dérive (ex. IconType) : le consommateur doit connaître
  Vuetify pour typer sa valeur, couplage direct de l'API publique.
`

// --- graphe global : subgraphs par catégorie, arêtes stylisées sans libellé ---
const PALETTE = [
	['#e3f2fd', '#1565c0'], ['#e8f5e9', '#2e7d32'], ['#fff3e0', '#e65100'],
	['#f3e5f5', '#6a1b9a'], ['#e0f7fa', '#00838f'], ['#fce4ec', '#ad1457'],
	['#f1f8e9', '#558b2f'], ['#ede7f6', '#4527a0'], ['#fffde7', '#f9a825'],
	['#efebe9', '#4e342e'], ['#e8eaf6', '#283593'], ['#ffebee', '#c62828'],
]
const edgeStyle = l => l === 'import + template' ? '-->' : l === 'template seul' ? '==>' : '-.->'
md += `\n## Graphe global des imbrications\n\n\`\`\`mermaid\n---\nconfig:\n  layout: elk\n  elk:\n    mergeEdges: true\n    nodePlacementStrategy: NETWORK_SIMPLEX\n---\nflowchart TD\n`
const deprecated = components.filter(c => c.deprecated)
let ci = 0
for (const [cat, comps] of byCat) {
	md += `\tsubgraph sg${ci}["${cat}"]\n`
	for (const c of comps) {
		if (!c.deprecated) md += `\t\t${c.name}\n`
	}
	md += `\tend\n`
	ci++
}
if (deprecated.length) {
	md += `\tsubgraph sgDep["Dépréciés"]\n`
	for (const c of deprecated) md += `\t\t${c.name}\n`
	md += `\tend\n`
}
const edgeSet = new Set()
for (const c of components) {
	const targets = new Set([...c.importDeps, ...c.templateDeps])
	for (const d of targets) edgeSet.add(`${c.name} ${edgeStyle(edgeLabel(c, d))} ${d}`)
}
for (const e of edgeSet) md += `\t${e}\n`
ci = 0
for (const [cat, comps] of byCat) {
	const [fill, stroke] = PALETTE[ci % PALETTE.length]
	md += `\tclassDef cat${ci} fill:${fill},stroke:${stroke},color:#000\n`
	md += `\tclass ${comps.map(c => c.name).join(',')} cat${ci}\n`
	ci++
}
if (deprecated.length) {
	md += `\tclassDef deprecated stroke:#b00020,stroke-width:2px,stroke-dasharray:6 4\n`
	md += `\tclass ${deprecated.map(c => c.name).join(',')} deprecated\n`
}
md += '```\n\n**Légende** : arête pleine = import + template · pointillée = import seul · épaisse = template seul. '
	+ 'Couleurs = catégories du sommaire (détail des arêtes dans les diagrammes par catégorie).'
	+ (deprecated.length ? ' Encadrement rouge pointillé = composant déprécié.\n' : '\n')

// --- classes + signatures par catégorie ---
for (const [cat, comps] of byCat) {
	md += `\n## ${cat}\n\n\`\`\`mermaid\nclassDiagram\n`
	for (const c of comps) {
		md += `\tclass ${c.name} {\n\t\t«${cat}${c.deprecated ? ' (déprécié)' : ''}»\n`
		for (const p of c.props) {
			// syntaxe stricte mermaid >=12 : identifiants et types en [A-Za-z0-9_$?. ]
			const t = p.type.replace(/[^\w$?. ]/g, ' ').replace(/\s+/g, ' ').trim()
			const suffix = t && t.length <= 30 ? ` ${t}` : ''
			if (p.kind === 'model') md += `\t\t+${p.name}~model~${suffix}\n`
			else md += `\t\t+${p.name}${p.required ? '' : '?'}${suffix}\n`
		}
		md += `\t}\n`
	}
	for (const c of comps) {
		const targets = new Set([...c.importDeps, ...c.templateDeps])
		for (const d of targets) {
			if (comps.some(x => x.name === d)) md += `\t${c.name} o-- ${d} : ${edgeLabel(c, d)}\n`
		}
	}
	md += '```\n\n### Signatures des props\n\n'
	for (const c of comps) {
		md += `#### ${c.name}${depInfo(c)}\n\n`
		if (!c.props.length) {
			md += '_Aucune prop détectée._\n\n'
			continue
		}
		md += '| Prop | Type | Requis | Défaut |\n|---|---|---|---|\n'
		for (const p of c.props) {
			const name = p.kind === 'model' ? `v-model:${p.name}` : p.name
			const typeCell = escCell(p.type || '-') + (p.vtRefs ? ' ⚠' : '')
			md += `| ${escCell(name)} | ${typeCell} | ${p.required ? 'oui' : 'non'} | ${p.def !== undefined ? escCell(p.def) : 'pas de défaut'} |\n`
		}
		md += '\n'
	}
}

// --- dépendants directs ---
const dependants = new Map(components.map(c => [c.name, new Set()]))
for (const c of components) {
	for (const d of new Set([...c.importDeps, ...c.templateDeps])) {
		dependants.get(d)?.add(c.name)
	}
}
const sortedDeps = [...dependants.entries()].sort((a, b) => b[1].size - a[1].size)
md += `\n## Dépendants directs (composants les plus réutilisés)\n\n`
md += `Nombre de composants publics qui utilisent chaque composant (import ou template).\n\n`
md += `| Composant | Dépendants directs | Nb |\n|---|---|---|\n`
for (const [name, deps] of sortedDeps) {
	if (!deps.size) continue
	md += `| ${name} | ${[...deps].join(', ')} | ${deps.size} |\n`
}

// --- composants Vuetify utilisés ---
md += `\n## Composants Vuetify utilisés\n\n`
md += 'Imports relevés sur le sous-arbre de fichiers de chaque composant (possédés, partagés, .ts inclus).\n\n'
const vtColor = f => (f.barrel ? '#b00020' : f.api ? '#1565c0' : f.sub ? '#2e7d32' : '#e65100')
const vtSpan = (n, f) => `<span style="color:${vtColor(f)};font-weight:600">${n}</span>`
md += 'Comment lire la colonne « API Vuetify » (les couleurs s\'affichent dans la visionneuse HTML) :\n\n'
md += '- <span style="color:#2e7d32;font-weight:600">vert</span> : importé par son sous-chemin dédié `vuetify/components/X` (forme recommandée).\n'
md += '- <span style="color:#b00020;font-weight:600">rouge</span> : importé via le barrel `vuetify/components`, le point d\'entrée '
	+ 'qui expose tous les composants d\'un coup : déconseillé (pèse sur le bundle), à remplacer par le sous-chemin.\n'
md += '- <span style="color:#1565c0;font-weight:600">bleu</span> : n\'est pas un composant Vue mais une API Vuetify : '
	+ 'composable (`useDisplay`, `useTheme`), type, directive ou chemin interne (`vuetify/lib/…`, surface non publique, plus à risque lors d\'un upgrade).\n'
md += '- <span style="color:#e65100;font-weight:600">orange</span> : composant Vuetify utilisé en template sans import local '
	+ '(enregistrement global) : couplage implicite, invisible pour un audit d\'imports et pour le tree-shaking.\n\n'
md += `| Composant | API Vuetify |\n|---|---|\n`
for (const c of components) {
	if (!c.vuetify.size) continue
	const list = [...c.vuetify.entries()].sort((a, b) => a[0].localeCompare(b[0]))
		.map(([n, f]) => vtSpan(n, f))
	md += `| ${c.name} | ${list.join(', ')} |\n`
}
md += `\n| API Vuetify | Utilisée par |\n|---|---|\n`
for (const [v, users] of [...vuetifyUsers.entries()].sort((a, b) => b[1].size - a[1].size || a[0].localeCompare(b[0]))) {
	md += `| ${vtSpan(v, vuetifyFlags.get(v))} | ${[...users].sort().join(', ')} |\n`
}

// --- sous-composants internes + couverture ---
md += `\n## Sous-composants internes (non exportés)\n\n`
md += `Fichiers .vue rattachés à un composant public mais non exportés eux-mêmes.\n\n`
md += `| Composant | Sous-composants internes |\n|---|---|\n`
let hasShared = false
for (const c of components) {
	const names = new Map() // basename -> partagé ?
	for (const n of c.internalChildren) names.set(n, false)
	for (const f of c.sharedChildren) {
		const b = path.basename(f, '.vue')
		if (!names.has(b)) names.set(b, true)
	}
	if (!names.size) continue
	hasShared = hasShared || [...names.values()].some(Boolean)
	const list = [...names.entries()].sort((a, b) => a[0].localeCompare(b[0]))
		.map(([n, shared]) => (shared ? `${n}*` : n))
	md += `| ${c.name} | ${list.join(', ')} |\n`
}
if (hasShared) md += `\n\\* = fichier partagé, hors arborescence propre du composant (rattaché par import).\n`

fs.mkdirSync(path.dirname(OUT), { recursive: true })
fs.writeFileSync(OUT, md)

// ---------- 5. fichier simple : props + valeurs par défaut ----------

const OUT_SIMPLE = path.join(root, 'doc', 'Composants', 'props-et-defauts.md')
let simple = `# Props et valeurs par défaut

> Généré automatiquement par scripts/component-graph.mjs : ne pas éditer à la main.
> ${components.length} composants publics (hors Amelipro). « pas de défaut » = aucune valeur par défaut détectée.
`
for (const [cat, comps] of byCat) {
	simple += `\n## ${cat}\n`
	for (const c of comps) {
		simple += `\n### ${c.name}${depInfo(c)}\n\n`
		if (!c.props.length) {
			simple += '_Aucune prop._\n'
			continue
		}
		simple += '| Prop | Valeur par défaut |\n|---|---|\n'
		for (const p of c.props) {
			const name = p.kind === 'model' ? `v-model:${p.name}` : p.name
			simple += `| ${escCell(name)} | ${p.def !== undefined ? escCell(p.def) : 'pas de défaut'} |\n`
		}
	}
}
fs.writeFileSync(OUT_SIMPLE, simple)

// visionneuse HTML autonome.
// Le markdown est rendu en HTML ici (marked depuis node_modules) : la page
// s'affiche même sans CDN. Mermaid est chargé à la demande puis les diagrammes
// sont rendus paresseusement à l'approche du viewport (l'ELK du graphe global
// est coûteux et ne doit pas bloquer l'affichage).
const OUT_HTML = OUT.replace(/\.md$/, '.html')
let bodyHtml
try {
	const { marked } = await import('marked')
	bodyHtml = marked.parse(md)
}
catch {
	bodyHtml = `<pre>${md.replace(/&/g, '&amp;').replace(/</g, '&lt;')}</pre>`
}
const html = `<!doctype html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Cartographie des composants - Synapse</title>
<style>
	body { font-family: system-ui, sans-serif; max-width: 1100px; margin: 2rem auto; padding: 0 1rem; color: #1b1b1b; }
	table { border-collapse: collapse; width: 100%; font-size: .9rem; }
	th, td { border: 1px solid #ccc; padding: .3rem .6rem; text-align: left; }
	th { background: #f3f3f3; }
	h2 { margin-top: 3rem; border-bottom: 2px solid #0c419a; padding-bottom: .3rem; }
	pre { background: #fafafa; padding: 1rem; overflow-x: auto; }
	pre.rendering::before { content: '⏳ rendu du diagramme…'; display: block; color: #0c419a; font-style: italic; }
	pre.render-error::before { content: '⚠ diagramme non rendu (source brute)'; display: block; color: #b00020; }
	#mermaid-status { position: sticky; top: 0; background: #fff8e1; border: 1px solid #e0c56e; padding: .5rem 1rem; font-size: .85rem; z-index: 10; }
	#mermaid-status.ok { background: #e8f5e9; border-color: #7cb87c; }
	#mermaid-status.warn { background: #ffebee; border-color: #d32f2f; }
</style>
</head>
<body>
<div id="mermaid-status">Chargement du moteur de rendu mermaid…</div>
<main id="doc">${bodyHtml}</main>
<!-- mermaid UMD vendored : les scripts classiques fonctionnent en file:// -->
<script src="./vendor/mermaid.min.js"></script>
<script>
	(async () => {
		const status = document.getElementById('mermaid-status')
		const blocks = [...document.querySelectorAll('.language-mermaid')]
		const mermaid = window.mermaid
		if (!mermaid) {
			status.className = 'warn'
			status.textContent = 'vendor/mermaid.min.js introuvable : ' + blocks.length + ' diagrammes affichés en source brute.'
			return
		}

		// Le loader ELK est un module ESM : importable seulement si la page est
		// servie en HTTP (file:// bloque les modules). Sinon repli dagre.
		let elkOk = false
		try {
			const elk = await import('./vendor/layout-elk/mermaid-layout-elk.esm.min.mjs')
			mermaid.registerLayoutLoaders(elk.default)
			elkOk = true
		}
		catch { /* file:// ou vendor absent : dagre */ }

		mermaid.initialize({ startOnLoad: false })
		let rendered = 0
		const update = () => {
			status.className = 'ok'
			status.textContent = 'Diagrammes : ' + rendered + '/' + blocks.length + ' rendus (les autres se rendent au défilement).'
				+ (elkOk ? ' Layout ELK actif.' : ' ELK indisponible en file://. Graphe global rendu en dagre ; servir la page en HTTP (ex. pnpm dev) pour l’activer.')
		}
		update()
		const io = new IntersectionObserver((entries, obs) => {
			for (const e of entries) {
				if (!e.isIntersecting) continue
				obs.unobserve(e.target)
				const el = e.target
				const pre = el.closest('pre') ?? el
				pre.classList.add('rendering')
				if (!elkOk) el.textContent = el.textContent.replace('layout: elk', 'layout: dagre')
				mermaid.run({ nodes: [el] })
					.catch(() => pre.classList.add('render-error'))
					.finally(() => { pre.classList.remove('rendering'); rendered++; update() })
			}
		}, { rootMargin: '400px' })
		blocks.forEach(b => io.observe(b))
	})()
</script>
</body>
</html>
`
fs.writeFileSync(OUT_HTML, html)

// ---------- 6. export JSON pour la visionneuse Vue (dev/cartographie) ----------
// Données brutes du graphe : consommées par l'app Vue Flow servie sur Netlify.
const OUT_JSON = path.join(root, 'dev', 'cartographie', 'public', 'graph-data.json')
const jsonComponents = components.map(c => ({
	name: c.name,
	category: c.category,
	deprecated: c.deprecated,
	replacements: c.replacements,
	props: c.props,
	deps: [...new Set([...c.importDeps, ...c.templateDeps])]
		.map(d => ({ target: d, kind: edgeLabel(c, d) })),
	dependants: [...(dependants.get(c.name) ?? [])],
	vuetify: [...c.vuetify.entries()].map(([n, f]) => ({ name: n, barrel: f.barrel, api: f.api, sub: f.sub, tpl: f.tpl })),
	externals: [...c.externals.entries()]
		.map(([module, names]) => ({ module, names: [...names].sort() }))
		.sort((a, b) => a.module.localeCompare(b.module)),
	files: c.files,
	internalChildren: [...c.internalChildren].sort(),
	sharedChildren: [...c.sharedChildren].map(f => path.basename(f, '.vue')).sort(),
}))
fs.mkdirSync(path.dirname(OUT_JSON), { recursive: true })
fs.writeFileSync(OUT_JSON, JSON.stringify({
	generatedAt: new Date().toISOString(),
	categories: [...byCat.keys()],
	components: jsonComponents,
}, null, '\t'))

console.log(`OK: ${components.length} composants, ${allVueFiles.length} .vue, ${sharedUse.size} partagés, ${trueOrphans.length} orphelins`)
console.log(`  -> ${path.relative(root, OUT)}`)
console.log(`  -> ${path.relative(root, OUT_SIMPLE)}`)
console.log(`  -> ${path.relative(root, OUT_HTML)} (visionneuse : ouvrir dans un navigateur)`)
console.log(`  -> ${path.relative(root, OUT_JSON)} (données de la mini app Vue dev/cartographie)`)
const noContract = components.filter(c => !c.props.length).map(c => c.name)
if (noContract.length) console.log('Sans contrat détecté :', noContract.join(', '))
