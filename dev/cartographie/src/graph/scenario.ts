import type { ComponentInfo, Decision } from '../types'

// Résultat de l'application des décisions du scénario v2 aux données
// réelles : les composants d'origine ne sont jamais mutés.
export interface ScenarioContext {
	// Composants avec les drapeaux simulés appliqués (dépréciation,
	// remplacement par la cible de fusion).
	components: ComponentInfo[]
	// Noms des composants retirés du graphe par le scénario : dans
	// l'architecture simulée ils n'existent plus.
	removed: Set<string>
	// Source fusionnée -> cible de la fusion.
	mergedInto: Map<string, string>
	// Cible -> noms des sources absorbées.
	absorbs: Map<string, string[]>
}

// Applique les décisions (dépréciations et fusions) par-dessus les
// données réelles, sans les modifier.
export function applyDecisions(components: ComponentInfo[], decisions: Decision[]): ScenarioContext {
	const byName = new Map(decisions.map(d => [d.name, d]))
	const mergedInto = new Map<string, string>()
	const absorbs = new Map<string, string[]>()

	for (const d of decisions) {
		if (d.kind === 'merge') {
			mergedInto.set(d.name, d.into)
			absorbs.set(d.into, [...(absorbs.get(d.into) ?? []), d.name])
		}
	}

	const applied = components.map((c): ComponentInfo => {
		const d = byName.get(c.name)
		if (!d) return c
		return {
			...c,
			deprecated: true,
			replacements: d.kind === 'merge' ? [d.into] : c.replacements,
		}
	})

	return {
		components: applied,
		removed: new Set(decisions.map(d => d.name)),
		mergedInto,
		absorbs,
	}
}

// La cible d'une fusion hérite des dépendances sortantes et des props
// des sources absorbées. Retourne un nouveau tableau : les objets
// partagés avec data.components ne sont pas mutés.
export function inheritMerged(
	visible: ComponentInfo[],
	scenario: ScenarioContext,
): ComponentInfo[] {
	const enriched = [...visible]
	for (const [source, into] of scenario.mergedInto) {
		const srcComp = scenario.components.find(c => c.name === source)
		const idx = enriched.findIndex(c => c.name === into)
		if (!srcComp || idx === -1) continue
		const target = enriched[idx]
		enriched[idx] = {
			...target,
			deps: [
				...target.deps,
				...srcComp.deps.filter(d =>
					d.target !== into
					&& d.target !== source
					&& !target.deps.some(x => x.target === d.target),
				),
			],
			props: [
				...target.props,
				...srcComp.props.filter(p =>
					!target.props.some(x => x.name === p.name),
				),
			],
		}
	}
	return enriched
}

// Composants impactés : ils dépendent d'un composant déprécié (réel
// ou simulé) et devront migrer.
export function computeImpactedBy(components: ComponentInfo[]): Map<string, string[]> {
	const deprecated = new Set(components.filter(c => c.deprecated).map(c => c.name))
	const impacted = new Map<string, string[]>()
	for (const c of components) {
		const sources = c.deps.map(d => d.target).filter(t => deprecated.has(t))
		if (sources.length) impacted.set(c.name, sources)
	}
	return impacted
}
