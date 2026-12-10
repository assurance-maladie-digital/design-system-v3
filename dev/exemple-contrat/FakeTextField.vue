<script setup lang="ts">
import { useFormDefaults, type DefaultFormProps } from './defaultForm'

// Le contrat importé couvre disabled, readonly, required, label et
// hideDetails : le composant ne déclare que ses props propres.
interface FakeTextFieldProps extends DefaultFormProps {
	modelValue?: string | null
	placeholder?: string
}

const props = withDefaults(defineProps<FakeTextFieldProps>(), {
	modelValue: null,
	placeholder: '',
})

// Les defaults du contrat s'appliquent ici, pas dans withDefaults :
// p.disabled, p.readonly, p.required, p.hideDetails sont toujours définis.
// Voir FakeCheckbox.vue pour surcharger un default ou exclure une prop.
const p = useFormDefaults(props)

const emit = defineEmits<{
	'update:modelValue': [value: string]
}>()

function onInput(e: Event): void {
	emit('update:modelValue', (e.target as HTMLInputElement).value)
}
</script>

<template>
	<div class="fake-field">
		<label v-if="p.label">
			{{ p.label }}{{ p.required ? ' *' : '' }}
		</label>
		<input
			:value="props.modelValue ?? ''"
			:placeholder="props.placeholder"
			:disabled="p.disabled"
			:readonly="p.readonly"
			:required="p.required"
			@input="onInput"
		>
		<p v-if="!p.hideDetails" class="details">
			disabled={{ p.disabled }} readonly={{ p.readonly }}
		</p>
	</div>
</template>
