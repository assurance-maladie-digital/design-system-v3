import { ref, watch, type Ref, type ShallowRef } from 'vue'
import type { FilterState, GraphData } from '../types'

export interface UseFilters {
	filters: Ref<FilterState>
}

// État des filtres de la sidebar, sous forme d'objet unique passé en
// v-model multiple (query, propFilter, showProps, onlyDeprecated,
// activeCats). Les catégories actives s'initialisent à l'arrivée des
// données.
export function useFilters(graphData: ShallowRef<GraphData | null>): UseFilters {
	const filters = ref<FilterState>({
		query: '',
		propFilter: '',
		showProps: false,
		onlyDeprecated: false,
		activeCats: new Set<string>(),
	})

	watch(graphData, (d) => {
		if (d) filters.value.activeCats = new Set(d.categories)
	}, { immediate: true })

	return { filters }
}
