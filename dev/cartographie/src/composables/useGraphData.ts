import { onMounted, ref, shallowRef, type Ref, type ShallowRef } from 'vue'
import type { GraphData } from '../types'

export interface UseGraphData {
	data: ShallowRef<GraphData | null>
	error: Ref<string | null>
}

// Charge le catalogue de composants généré par scripts/component-graph.mjs.
// shallowRef : le JSON est volumineux et lu tel quel, la réactivité
// profonde serait du gaspillage.
export function useGraphData(url = 'graph-data.json'): UseGraphData {
	const data = shallowRef<GraphData | null>(null)
	const error = ref<string | null>(null)

	onMounted(async () => {
		try {
			const res = await fetch(url)
			if (!res.ok) throw new Error(`HTTP ${res.status}`)
			data.value = (await res.json()) as GraphData
		}
		catch (e) {
			console.error('[cartographie] chargement des données impossible', e)
			error.value = 'Impossible de charger la cartographie.'
		}
	})

	return { data, error }
}
