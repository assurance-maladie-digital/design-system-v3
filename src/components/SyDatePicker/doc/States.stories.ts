import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { ref, watch } from 'vue'
import SyDatePicker from '../SyDatePicker.vue'
import mainMeta from './SyDatePicker.stories'

const meta: Meta<typeof SyDatePicker> = {
	...mainMeta,
	title: 'Labs/SyDatePicker/States',
}

export default meta

type Story = StoryObj<typeof meta>

export const Required: Story = {
	args: {
		label: 'Date de début (requis)',
		modelValue: new Date(2025, 10, 11),
		required: true,
	},
	render: args => ({
		components: { SyDatePicker },
		setup() {
			const value = ref<Date | undefined>(args.modelValue as Date | undefined)
			watch(
				() => args.modelValue,
				(nextValue) => {
					value.value = nextValue as Date | undefined
				},
				{ immediate: true },
			)
			return { args, value }
		},
		template: `
			<SyDatePicker
				v-bind="args"
				v-model="value"
			/>
		`,
	}),
	parameters: {
		docs: {
			description: {
				story: 'Affiche un champ obligatoire avec son indicateur visuel.',
			},
		},
		sourceCode: [
			{
				name: 'Template',
				code: `
				<template>
					<SyDatePicker
						v-model="selectedDate"
						label="Date de début (requis)"
						required
					/>
				</template>`,
			},
			{
				name: 'Script',
				code: `
				<script setup lang="ts">
					import { SyDatePicker } from '@cnamts/synapse/lab'
					import { ref } from 'vue'

					const selectedDate = ref<Date | undefined>(new Date(2025, 10, 11))
				</script>`,
			},
		],
	},
}

export const Clearable: Story = {
	args: {
		label: 'Date de début',
		modelValue: new Date(2025, 10, 11),
		clearable: true,
	},
	render: args => ({
		components: { SyDatePicker },
		setup() {
			const value = ref<Date | undefined>(args.modelValue as Date | undefined)
			watch(
				() => args.modelValue,
				(nextValue) => {
					value.value = nextValue as Date | undefined
				},
				{ immediate: true },
			)
			return { args, value }
		},
		template: `
			<SyDatePicker
				v-bind="args"
				v-model="value"
			/>
		`,
	}),
	parameters: {
		docs: {
			description: {
				story: 'Affiche une action pour vider la date sélectionnée.',
			},
		},
		sourceCode: [
			{
				name: 'Template',
				code: `
				<template>
					<SyDatePicker
						v-model="selectedDate"
						label="Date de début"
						clearable
					/>
				</template>`,
			},
			{
				name: 'Script',
				code: `
				<script setup lang="ts">
					import { SyDatePicker } from '@cnamts/synapse/lab'
					import { ref } from 'vue'

					const selectedDate = ref<Date | undefined>(new Date(2025, 10, 11))
				</script>`,
			},
		],
	},
}

export const Disabled: Story = {
	args: {
		label: 'Date de début',
		modelValue: new Date(2025, 10, 11),
		disabled: true,
	},
	parameters: {
		docs: {
			description: {
				story: 'Désactive la saisie et l’ouverture du sélecteur visuel.',
			},
		},
		sourceCode: [
			{
				name: 'Template',
				code: `
				<template>
					<SyDatePicker
						v-model="selectedDate"
						label="Date de début"
						disabled
					/>
				</template>`,
			},
			{
				name: 'Script',
				code: `
				<script setup lang="ts">
					import { SyDatePicker } from '@cnamts/synapse/lab'
					import { ref } from 'vue'

					const selectedDate = ref<Date | undefined>(new Date(2025, 10, 11))
				</script>`,
			},
		],
	},
}

export const Readonly: Story = {
	args: {
		label: 'Date de début',
		modelValue: new Date(2025, 10, 11),
		readonly: true,
	},
	parameters: {
		sourceCode: [
			{
				name: 'Template',
				code: `
				<template>
					<SyDatePicker
						v-model="selectedDate"
						label="Date de début"
						readonly
					/>
				</template>`,
			},
		],
	},
}
