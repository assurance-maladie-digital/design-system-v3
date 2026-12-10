import { computed, ref, type ComputedRef, type Ref, type ShallowRef } from 'vue'
import type { ComponentInfo } from '../types'

export interface UseFocus {
	selected: Ref<ComponentInfo | null>
	focused: Ref<string | null>
	hovered: Ref<string | null>
	focusComp: ComputedRef<ComponentInfo | null>
	focusName: ComputedRef<string | null>
	neighborhood: ComputedRef<Set<string> | null>
}

// Nœud focalisé : le survol prime, puis le nœud cliqué (focused), puis le
// composant dont le panneau détail est ouvert (selected). `neighborhood`
// regroupe le nœud focalisé, ses cibles et ses dépendants ; il sert à
// atténuer le reste du graphe.
export function useFocus(
	compByName: ShallowRef<Map<string, ComponentInfo>> | Ref<Map<string, ComponentInfo>>,
): UseFocus {
	const selected = ref<ComponentInfo | null>(null)
	const focused = ref<string | null>(null)
	const hovered = ref<string | null>(null)

	const focusComp = computed<ComponentInfo | null>(() => {
		if (hovered.value) return compByName.value.get(hovered.value) ?? null
		if (focused.value) return compByName.value.get(focused.value) ?? null
		return selected.value
	})
	const focusName = computed(() => focusComp.value?.name ?? null)

	const neighborhood = computed<Set<string> | null>(() => {
		if (!focusComp.value) return null
		const s = new Set<string>([focusComp.value.name])
		for (const d of focusComp.value.deps) s.add(d.target)
		for (const d of focusComp.value.dependants) s.add(d)
		return s
	})

	return { selected, focused, hovered, focusComp, focusName, neighborhood }
}
