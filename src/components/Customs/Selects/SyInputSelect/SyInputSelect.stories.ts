import type { Meta, StoryObj } from '@storybook/vue3-vite'
import SyInputSelect from './SyInputSelect.vue'
import { VBtn, VMenu, VList, VListItem, VListItemTitle, VForm } from 'vuetify/components'
import { ref } from 'vue'
import SyAlert from '../../../SyAlert/SyAlert.vue'
import { createDeprecationNotice } from '@/stories/DeprecationNotice/DeprecationNotice'

const meta = {
	title: 'Composants/Formulaires/Selects/SyInputSelect',
	component: SyInputSelect,
	parameters: {
		design: null, // pas de maquette Figma pour ce composant
		layout: 'fullscreen',
		controls: { exclude: ['selectedValue', 'isOpen', 'toggleMenu', 'closeList', 'selectItem', 'selectedItem', 'getItemText'] },
	},
	argTypes: {
		locales: {
			description: 'Surcharge des chaînes affichées à l\'utilisateur (messages de validation). Les valeurs par défaut sont définies dans le fichier `locales.ts` du composant. La prop accepte un objet partiel : seules les clés renseignées surchargent les valeurs par défaut, le reste est conservé.',
			control: 'object',
			table: {
				type: { summary: 'object', detail: `{
	requiredField: (label: string) => string,
}` },
				category: 'props',
			},
		},
		selectedValue: { control: 'text' },
		items: { control: 'object' },
		errorMessages: { control: 'object' },
		required: { control: 'boolean' },
		outlined: { control: 'boolean' },
		textKey: { control: 'text' },
		valueKey: { control: 'text' },
		vuetifyOptions: { control: 'object' },
		displayAsterisk: { control: 'boolean' },
		readonly: { control: 'boolean' },
		disabled: {
			control: 'boolean',
			description: 'Désactive le champ : le menu ne s\'ouvre pas, la valeur ne peut pas être modifiée et le champ ne bloque pas la soumission du formulaire (comme `readonly`, un champ non modifiable ne peut pas être corrigé).',
		},
	},
} as Meta<typeof SyInputSelect>

export default meta

type Story = StoryObj<typeof meta>
export const Default: Story = {
	parameters: {
		sourceCode: [
			{
				name: 'Template',
				code: `
				<template>
					<SyInputSelect
						v-model="value"
						:items="items"
					/>
				</template>
				`,
			},
			{
				name: 'Script',
				code: `
				<script setup lang="ts">
					import { SyInputSelect } from '@cnamts/synapse'
					import { ref } from 'vue'

					const items =  [
						{ text: 'Option 1', value: '1' },
						{ text: 'Option 2', value: '2' },
					]

					const value = ref<string | undefined>(undefined)
				</script>
				`,
			},
		],
	},
	args: {
		items: [
			{ text: 'Option 1', value: '1' },
			{ text: 'Option 2', value: '2' },
		],
		vuetifyOptions: {
			menu: {
				color: 'primary',
			},
			option: {
				color: 'primary',
			},
		},
		readonly: false,
		disabled: false,
	},
	render: (args) => {
		return {
			components: { SyInputSelect, VBtn, VMenu, VList, VListItem, VListItemTitle },
			setup() {
				return { args }
			},
			template: `
				<div class="d-flex flex-wrap align-center pa-4">
					<SyInputSelect
						v-bind="args"
						:vuetify-options="args.vuetifyOptions"
						:readonly="args.readonly"
						:disabled="args.disabled"
					/>
				</div>
				<br/><br/><br/><br/>
			`,
		}
	},
}

export const Required: Story = {
	parameters: {
		sourceCode: [
			{
				name: 'Template',
				code: `
				<template>
					<SyInputSelect
						v-model="value"
						:items="items"
						required
					/>
				</template>
				`,
			},
			{
				name: 'Script',
				code: `
				<script setup lang="ts">
					import { SyInputSelect } from '@cnamts/synapse'
					import { ref } from 'vue'

					const items =  [
						{ text: 'Option 1', value: '1' },
						{ text: 'Option 2', value: '2' },
					]

					const value = ref<string | undefined>(undefined)
				</script>
				`,
			},
		],
	},
	args: {
		items: [
			{ text: 'Option 1', value: '1' },
			{ text: 'Option 2', value: '2' },
		],
		required: true,
	},
	render: (args) => {
		return {
			components: { SyInputSelect, VBtn, VMenu, VList, VListItem, VListItemTitle },
			setup() {
				return { args }
			},
			template: `
				<div class="d-flex flex-wrap align-center pa-4">
					<SyInputSelect
						v-bind="args"
						:required="args.required"
					/>
				</div>
			`,
		}
	},
}

export const RequiredWithAsterisk: Story = {
	parameters: {
		docs: {
			description: {
				story: 'Version du champ de sélection requis avec un astérisque visuel.',
			},
		},
		sourceCode: [
			{
				name: 'Template',
				code: `
<template>
	<SyInputSelect
	v-model="value"
	:items="items"
	label="Sélectionnez une option"
	required
	display-asterisk
	/>
</template>
		`,
			},
			{
				name: 'Script',
				code: `
<script setup lang="ts">
import { ref } from 'vue'
import { SyInputSelect } from '@cnamts/synapse'

const value = ref('')
const items = [
	{ text: 'Option 1', value: '1' },
	{ text: 'Option 2', value: '2' },
]
</script>
		`,
			},
		],
	},
	args: {
		...Default.args,
		label: 'Sélectionnez une option',
		required: true,
		displayAsterisk: true,
	},
	render: (args) => {
		return {
			components: { SyInputSelect },
			setup() {
				return { args }
			},
			template: `
				<div class="pa-4">
					<SyInputSelect
						v-bind="args"
						:required="args.required"
						:display-asterisk="args.displayAsterisk"
					/>
				</div>
			`,
		}
	},
}

export const WithCustomError: Story = {
	parameters: {
		sourceCode: [
			{
				name: 'Template',
				code: `
				<template>
					<SyInputSelect
						v-model="value"
						:items="items"
						:error-messages="errorMessages"
					/>
					<VBtn @click="triggerError">
						Trigger Error
					</VBtn>
				</template>
				`,
			},
			{
				name: 'Script',
				code: `
				<script setup lang="ts">
					import { SyInputSelect } from '@cnamts/synapse'
					import { VBtn } from 'vuetify/components'
					import { ref } from 'vue'

					const items =  [
						{ text: 'Option 1', value: '1' },
						{ text: 'Option 2', value: '2' },
					]

					const errorMessages = ref<string[]>([])

					const triggerError = () => {
						errorMessages.value = ['This is a test error message']
					}

					const value = ref<string | undefined>(undefined)
				</script>
				`,
			},
		],
	},
	args: {
		items: [
			{ text: 'Option 1', value: '1' },
			{ text: 'Option 2', value: '2' },
		],
	},
	render: (args) => {
		return {
			components: { SyInputSelect, VBtn, VMenu, VList, VListItem, VListItemTitle },
			setup() {
				const errorMessages = ref([])
				const triggerError = () => {
					// @ts-expect-error test error message
					errorMessages.value = ['This is a test error message']
				}
				return { args, errorMessages, triggerError }
			},
			template: `
				<div class="d-flex flex-wrap align-center pa-4">
					<SyInputSelect
						v-bind="args"
						:error-messages="errorMessages"
					/>
					<VBtn @click="triggerError">
						Trigger Error
					</VBtn>
				</div>
			`,
		}
	},
}

export const WithCustomKey: Story = {
	parameters: {
		sourceCode: [
			{
				name: 'Template',
				code: `
				<template>
					<SyInputSelect
						v-model="value"
						:items="items"
						text-key="customKey"
					/>
				</template>
				`,
			},
			{
				name: 'Script',
				code: `
				<script setup lang="ts">
					import { SyInputSelect } from '@cnamts/synapse'
					import { ref } from 'vue'

					const items =  [
						{ customKey: 'Choix 1', value: '1' },
						{ customKey: 'Choix 2', value: '2' }
					]

					const value = ref<string | undefined>(undefined)
				</script>
				`,
			},
		],
	},
	args: {
		items: [
			{ customKey: 'Choix 1', value: '1' },
			{ customKey: 'Choix 2', value: '2' },
		],
	},
	render: (args) => {
		return {
			components: { SyInputSelect, VBtn, VMenu, VList, VListItem, VListItemTitle },
			setup() {
				return { args }
			},
			template: `
				<div class="d-flex flex-wrap align-center pa-4">
					<SyInputSelect
						v-bind="args"
						text-key="customKey"
					/>
				</div>
			`,
		}
	},
}

export const WithCustomStyles: Story = {
	parameters: {
		sourceCode: [
			{
				name: 'Template',
				code: `
				<template>
					<SyInputSelect
						v-model="value"
						:items="items"
						:vuetify-options="vuetifyOptions"
					/>
				</template>
				`,
			},
			{
				name: 'Script',
				code: `
				<script setup lang="ts">
					import { SyInputSelect } from '@cnamts/synapse'
					import { ref } from 'vue'

					const items =  [
						{ text: 'Option 1', value: '1' },
						{ text: 'Option 2', value: '2' },
					]

					const vuetifyOptions = {
						menu: {
							color: 'secondary',
						},
						option: {
							color: 'secondary',
						},
					}

					const value = ref<string | undefined>(undefined)
				</script>
				`,
			},
		],
	},
	args: {
		items: [
			{ text: 'Option 1', value: '1' },
			{ text: 'Option 2', value: '2' },
		],
		vuetifyOptions: {
			menu: {
				color: 'secondary',
			},
			option: {
				color: 'secondary',
			},
		},
	},
	render: (args) => {
		return {
			components: { SyInputSelect, VBtn, VMenu, VList, VListItem, VListItemTitle },
			setup() {
				return { args }
			},
			template: `
				<div class="d-flex flex-wrap align-center pa-4">
					<SyInputSelect
						v-bind="args"
						:items="args.items"
						:vuetify-options="args.vuetifyOptions"
					/>
				</div>
			`,
		}
	},
}

export const Info: Story = {
	render: (args) => {
		return {
			components: { SyAlert },
			setup() {
				return { args }
			},
			template: `
				<SyAlert v-model="args.modelValue" :type="args.type" :variant="tonal" :closable="false">
					<template #default>
						<b>Format des items :</b>
						<ul>
							<li>- Si les items passés en props sont des objets, le composant les utilisera directement.</li>
							<li>- Si les items sont un tableau de string, le composant les utilisera directement.</li>
						</ul>
					</template>
				</SyAlert>
			`,
		}
	},
	tags: ['!dev', '!manifest'],
}

export const FormValidation: Story = {
	parameters: {
		docs: {
			description: {
				story: 'Exemple d\'utilisation du SyInputSelect dans un formulaire avec validation.',
			},
		},
		sourceCode: [
			{
				name: 'Template',
				code: `
<template>
	<VForm @submit.prevent="validateForm">
	<SyInputSelect
		ref="selectField"
		v-model="formData.option"
		:items="options"
		label="Option"
		required
		display-asterisk
		:error-messages="errorMessages"
		class="mb-1"
	/>
	<VBtn
		type="submit"
		color="primary"
		class="mt-1"
	>
		Valider
	</VBtn>
	</VForm>
	<div v-if="formSubmitted" class="mt-1 success--text">
	Formulaire validé avec succès !
	</div>
</template>
		`,
			},
			{
				name: 'Script',
				code: `
<script setup lang="ts">
import { ref } from 'vue'
import { SyInputSelect } from '@cnamts/synapse'
import { VBtn, VForm } from 'vuetify/components'

const selectField = ref<InstanceType<typeof SyInputSelect> | null>(null)
const formData = ref({
	option: ''
})

const errorMessages = ref<string[]>([])
const formSubmitted = ref(false)

const options = [
	{ text: 'Option 1', value: '1' },
	{ text: 'Option 2', value: '2' },
	{ text: 'Option 3', value: '3' },
]

const validateForm = async (): Promise<void> => {
	// Réinitialiser
	formSubmitted.value = false

	// Valider le champ avec la méthode validateOnSubmit
	const field = selectField.value
	if (!field) {
	return
	}

	const isValid = await field.validateOnSubmit()

	if (!isValid) {
	return
	}

	// Si tout est valide
	formSubmitted.value = true
}
</script>
		`,
			},
		],
	},
	args: {
		items: [
			{ text: 'Option 1', value: '1' },
			{ text: 'Option 2', value: '2' },
			{ text: 'Option 3', value: '3' },
		],
		label: 'Option',
		required: true,
		displayAsterisk: true,
	},
	render: (args) => {
		return {
			components: { SyInputSelect, VBtn, VForm },
			setup() {
				const selectField = ref<InstanceType<typeof SyInputSelect> | null>(null)
				const formData = ref({
					option: '',
				})

				const errorMessages = ref([])
				const formSubmitted = ref(false)

				const validateForm = async (): Promise<void> => {
					// Réinitialiser
					formSubmitted.value = false

					// Vérifier que selectField n'est pas null avant d'appeler validateOnSubmit
					if (!selectField.value) {
						return
					}

					// Valider le champ avec la méthode validateOnSubmit
					const isValid = await selectField.value.validateOnSubmit()

					if (!isValid) {
						return
					}

					// Si tout est valide
					formSubmitted.value = true
				}

				return { args, selectField, formData, errorMessages, formSubmitted, validateForm }
			},
			template: `
				<div class="pa-4">
					<VForm @submit.prevent="validateForm">
						<SyInputSelect
							ref="selectField"
							v-model="formData.option"
							v-bind="args"
							:error-messages="errorMessages"
							class="mb-1"
						/>
						<VBtn
							type="submit"
							color="primary"
							class="mt-1"
						>
							Valider
						</VBtn>
					</VForm>
					<div v-if="formSubmitted" class="mt-1 success--text">
						Formulaire validé avec succès !
					</div>
				</div>
			`,
		}
	},
}

export const DeprecationNotice = {
	...createDeprecationNotice([
		{ label: 'SySelect', url: '/?path=/docs/composants-formulaires-selects-syselect--docs' },
	]),
	tags: ['!dev', '!manifest'],
}
