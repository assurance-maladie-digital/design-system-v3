import { ref, type Ref } from 'vue'
import { SCENARIO_STORAGE_KEY } from '../constants'
import type { Decision } from '../types'

export interface UseScenario {
	decisions: Ref<Decision[]>
	add: (d: Decision) => void
	remove: (name: string) => void
	clear: () => void
}

function load(storageKey: string): Decision[] {
	try {
		const raw = localStorage.getItem(storageKey)
		return raw ? (JSON.parse(raw) as Decision[]) : []
	}
	catch {
		// localStorage indisponible ou JSON corrompu : scénario vide
		return []
	}
}

function persist(storageKey: string, decisions: Decision[]): void {
	try {
		localStorage.setItem(storageKey, JSON.stringify(decisions))
	}
	catch {
		// localStorage indisponible : le scénario n'est pas persisté
	}
}

// Décisions du scénario v2 (dépréciations et fusions simulées),
// persistées dans localStorage. Une décision par nom de composant :
// ajouter une décision existante la remplace.
export function useScenario(storageKey = SCENARIO_STORAGE_KEY): UseScenario {
	const decisions = ref<Decision[]>(load(storageKey))

	function update(next: Decision[]): void {
		decisions.value = next
		persist(storageKey, next)
	}

	return {
		decisions,
		add: d => update([...decisions.value.filter(x => x.name !== d.name), d]),
		remove: name => update(decisions.value.filter(d => d.name !== name)),
		clear: () => update([]),
	}
}
