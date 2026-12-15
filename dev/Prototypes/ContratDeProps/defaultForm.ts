import { computed, type ComputedRef } from 'vue'

// Contrat de props partagé entre les composants de formulaire.
// Un seul endroit pour les noms, types, defaults et commentaires :
// chaque composant étend cette interface au lieu de redéclarer les props.
export interface DefaultFormProps {
	disabled?: boolean
	readonly?: boolean
	required?: boolean
	label?: string
	hideDetails?: boolean | 'auto'
}

// Valeurs par défaut du contrat, définies une seule fois.
// Les props sans default (label) restent hors de cet objet.
export const defaultFormDefaults = {
	disabled: false,
	readonly: false,
	required: false,
	hideDetails: false as boolean | 'auto',
}

// Après résolution, les props avec default ne sont plus undefined.
export interface ResolvedFormProps {
	disabled: boolean
	readonly: boolean
	required: boolean
	hideDetails: boolean | 'auto'
	label?: string
}

// Applique les defaults du contrat sur les props d'un composant.
// Réactif de bout en bout : le computed suit les changements de props.
// Ordre de priorité : props passées > overrides > defaults du contrat.
// Usage : const p = useFormDefaults(props, { required: true })
// puis p.value.disabled (script) ou p.disabled (template).
export function useFormDefaults<P extends DefaultFormProps>(
	props: P,
	overrides: Partial<ResolvedFormProps> = {},
): ComputedRef<P & ResolvedFormProps> {
	return computed(() => {
		const resolved = { ...(props as Record<string, unknown>) }
		for (const [key, value] of Object.entries(defaultFormDefaults)) {
			if (resolved[key] === undefined) {
				resolved[key] = overrides[key as keyof ResolvedFormProps] ?? value
			}
		}
		return resolved as unknown as P & ResolvedFormProps
	})
}
