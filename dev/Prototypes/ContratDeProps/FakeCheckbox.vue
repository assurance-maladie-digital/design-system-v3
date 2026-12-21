<script setup lang="ts">
import { useFormDefaults, type DefaultFormProps } from './defaultForm'

// Exclure une prop du contrat : Omit la retire du type accepté.
// Le parent ne peut plus passer hideDetails à ce composant
// (une valeur passée tomberait dans les attrs, pas dans les props).
interface FakeCheckboxProps extends Omit<DefaultFormProps, 'hideDetails'> {
	modelValue?: boolean | null
}

const props = withDefaults(defineProps<FakeCheckboxProps>(), {
	modelValue: null,
})

// Autre default local : ce composant veut required à true par défaut,
// sans toucher au contrat ni aux autres composants.
const p = useFormDefaults(props, { required: true })
</script>

<template>
	<label>
		<input
			type="checkbox"
			:checked="props.modelValue === true"
			:disabled="p.disabled"
			:readonly="p.readonly"
			:required="p.required"
		>
		{{ p.label }}{{ p.required ? ' *' : '' }}
	</label>
</template>
