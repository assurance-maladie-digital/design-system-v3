import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { fn } from 'storybook/test'
import { ref, watch } from 'vue'
import SyDatePicker from '../SyDatePicker.vue'
import mainMeta from './SyDatePicker.stories'

const meta: Meta<typeof SyDatePicker> = {
	...mainMeta,
	title: 'Labs/SyDatePicker/Selection',
}

export default meta

type Story = StoryObj<typeof meta>

export const Birthday: Story = {
	args: {
		'modelValue': undefined,
		'label': 'Date de naissance',
		'initialView': 'years',
		'onUpdate:modelValue': fn(),
		'onUpdate:open': fn(),
		'onUpdate:view': fn(),
		'onChange': fn(),
		'onFocus': fn(),
		'onBlur': fn(),
		'onClear': fn(),
		'onKeydown': fn(),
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
			const view = ref<'days' | 'months' | 'years'>('days')
			return { args, value, view }
		},
		template: `
			<SyDatePicker
				v-bind="args"
				v-model="value"
				v-model:view="view"
				@select:year="view = 'months'"
			/>
		`,
	}),
	parameters: {
		docs: {
			description: {
				story: [
					'Recette « date de naissance » : le sélecteur s’ouvre sur le panneau des années (`initialView`), puis la sélection d’une année enchaîne sur le panneau des mois, et celle d’un mois revient aux jours.',
					'Par défaut, la sélection d’une année ou d’un mois retombe toujours sur la vue des jours : la cascade années → mois → jours est donc construite côté consommateur, en écoutant `select:year` pour basculer la vue sur les mois via `v-model:view`. À chaque réouverture, le sélecteur revient sur `initialView`.',
				].join(' '),
			},
		},
		sourceCode: [
			{
				name: 'Template',
				code: `
				<template>
					<SyDatePicker
						v-model="birthDate"
						v-model:view="view"
						label="Date de naissance"
						initial-view="years"
						@select:year="view = 'months'"
					/>
				</template>
				`,
			}, {
				name: 'Script',
				code: `
				<script setup lang="ts">
					import { SyDatePicker } from '@cnamts/synapse/lab'
					import { ref } from 'vue'

					const birthDate = ref<Date | undefined>(undefined)
					const view = ref<'days' | 'months' | 'years'>('days')
				</script>
				`,
			},
		],
	},
}

export const Multiple: Story = {
	args: {
		'label': 'Dates de rendez-vous',
		'mode': 'multiple',
		'modelValue': [new Date(2025, 10, 11), new Date(2025, 10, 21)],
		'separator': ', ',
		'helpText': 'Format JJ/MM/AAAA, JJ/MM/AAAA',
		'onUpdate:modelValue': fn(),
		'onUpdate:open': fn(),
		'onUpdate:view': fn(),
		'onChange': fn(),
		'onFocus': fn(),
		'onBlur': fn(),
		'onClear': fn(),
		'onKeydown': fn(),
		'customRules': [{
			type: 'custom',
			options: {
				validate: (value: string | undefined) => /^(0[1-9]|[12]\d|3[01])\/(0[1-9]|1[0-2])\/\d{4}(, (0[1-9]|[12]\d|3[01])\/(0[1-9]|1[0-2])\/\d{4})*$/.test(value ?? ''),
				message: 'Chaque date doit être au format JJ/MM/AAAA. (ex: 25/12/2026, 31/12/2026).',
			},
		}],
	},
	render: args => ({
		components: { SyDatePicker },
		setup() {
			const value = ref<Date[] | undefined>(args.modelValue as Date[] | undefined)
			watch(
				() => args.modelValue,
				(nextValue) => {
					value.value = nextValue as Date[] | undefined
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
		sourceCode: [
			{
				name: 'Template',
				code: `
				<template>
					<SyDatePicker
						v-model="selectedDates"
						mode="multiple"
						label="Dates de rendez-vous"
						separator=", "
						:custom-rules="rules"
					/>
				</template>`,
			},
			{
				name: 'Script',
				code: `
				<script setup lang="ts">
					import { SyDatePicker } from '@cnamts/synapse/lab'
					import { ref } from 'vue'

					const selectedDates = ref<Date[]>([
						new Date(2025, 10, 11),
						new Date(2025, 10, 21),
					])

					const rules = [{
						type: 'custom',
						options: {
							validate: (value: string | undefined) => /^(0[1-9]|[12]\\d|3[01])\\/(0[1-9]|1[0-2])\\/\\d{4}(, (0[1-9]|[12]\\d|3[01])\\/(0[1-9]|1[0-2])\\/\\d{4})*$/.test(value ?? ''),
							message: 'Chaque date doit être au format JJ/MM/AAAA. (ex: 25/12/2026, 31/12/2026).',
						},
					}]
				</script>`,
			},
		],
	},
}
