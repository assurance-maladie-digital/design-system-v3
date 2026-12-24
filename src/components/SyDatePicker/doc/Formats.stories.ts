import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { ref, watch } from 'vue'
import { parseDate } from '@/composables/date/useDateFormatDayjs'
import SyDatePicker from '../SyDatePicker.vue'
import mainMeta from './SyDatePicker.stories'

const isValidLocalizedMonthInput = (value: string | undefined): boolean =>
	!value
	|| parseDate(value.toLowerCase(), 'D MMMM YYYY') !== null
	|| parseDate(value.toLowerCase(), 'DD MMMM YYYY') !== null

const isValidFlexibleNumericInput = (value: string | undefined): boolean =>
	!value
	|| parseDate(value, 'D/M/YYYY') !== null
	|| parseDate(value, 'DD/MM/YYYY') !== null

const isValidTwoDigitYearInput = (value: string | undefined): boolean =>
	!value
	|| parseDate(value, 'D/M/YY') !== null
	|| parseDate(value, 'DD/MM/YY') !== null

const meta: Meta<typeof SyDatePicker> = {
	...mainMeta,
	title: 'Labs/SyDatePicker/Formats',
}

export default meta

type Story = StoryObj<typeof meta>

export const CustomInputFormat: Story = {
	args: {
		label: 'Date de début',
		modelValue: new Date(2025, 10, 11),
		inputFormat: 'YYYY-MM-DD',
		helpText: 'Format AAAA-MM-JJ',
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
		sourceCode: [
			{
				name: 'Template',
				code: `
				<template>
					<SyDatePicker
						v-model="selectedDate"
						label="Date de début"
						input-format="YYYY-MM-DD"
						help-text="Format AAAA-MM-JJ"
					/>
				</template>`,
			},
		],
	},
}

export const LocalizedMonthInputFormat: Story = {
	args: {
		label: 'Date de début',
		modelValue: new Date(2025, 10, 1),
		inputFormat: 'D MMMM YYYY',
		helpText: 'Format J mois AAAA (ex. 8 janvier 2027)',
		customRules: [{
			type: 'custom',
			options: {
				validate: isValidLocalizedMonthInput,
				message: 'Le format doit être J mois AAAA (ex. 3 septembre 2025).',
			},
		}],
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
		sourceCode: [
			{
				name: 'Template',
				code: `
				<template>
					<SyDatePicker
						v-model="selectedDate"
						label="Date de début"
						input-format="D MMMM YYYY"
						help-text="Format J mois AAAA (ex. 8 janvier 2027)"
						:custom-rules="customRules"
					/>
				</template>`,
			},
			{
				name: 'Script',
				code: `
				<script setup lang="ts">
					import { SyDatePicker } from '@cnamts/synapse/lab'
					import dayjs from 'dayjs'
					import customParseFormat from 'dayjs/plugin/customParseFormat'
					import 'dayjs/locale/fr'
					import { ref } from 'vue'

					dayjs.extend(customParseFormat)

					const selectedDate = ref<Date | undefined>(new Date(2025, 10, 1))
					const customRules = [{
						type: 'custom',
						options: {
							validate: (value: string | undefined) => !value
								|| dayjs(value.toLowerCase(), 'D MMMM YYYY', 'fr', true).isValid()
								|| dayjs(value.toLowerCase(), 'DD MMMM YYYY', 'fr', true).isValid(),
							message: 'Le format doit être J mois AAAA (ex. 3 septembre 2025).',
						},
					}]
				</script>`,
			},
		],
	},
}

export const FlexibleNumericInputFormat: Story = {
	args: {
		label: 'Date de naissance',
		modelValue: new Date(1994, 8, 5),
		inputFormat: 'D/M/YYYY',
		helpText: 'Format J/M/AAAA (05/09/1994 accepté)',
		customRules: [{
			type: 'custom',
			options: {
				validate: isValidFlexibleNumericInput,
				message: 'Le format doit être J/M/AAAA (ex. 5/9/1994 ou 05/09/1994).',
			},
		}],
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
		sourceCode: [
			{
				name: 'Template',
				code: `
				<template>
					<SyDatePicker
						v-model="selectedDate"
						label="Date de naissance"
						input-format="D/M/YYYY"
						help-text="Format J/M/AAAA (05/09/1994 accepté)"
						:custom-rules="customRules"
					/>
				</template>`,
			},
			{
				name: 'Script',
				code: `
				<script setup lang="ts">
					import { SyDatePicker } from '@cnamts/synapse/lab'
					import dayjs from 'dayjs'
					import customParseFormat from 'dayjs/plugin/customParseFormat'
					import 'dayjs/locale/fr'
					import { ref } from 'vue'

					dayjs.extend(customParseFormat)

					const selectedDate = ref<Date | undefined>(new Date(1994, 8, 5))
					const customRules = [{
						type: 'custom',
						options: {
							validate: (value: string | undefined) => !value
								|| dayjs(value, 'D/M/YYYY', 'fr', true).isValid()
								|| dayjs(value, 'DD/MM/YYYY', 'fr', true).isValid(),
							message: 'Le format doit être J/M/AAAA (ex. 5/9/1994 ou 05/09/1994).',
						},
					}]
				</script>`,
			},
		],
	},
}

export const TwoDigitYearInputFormat: Story = {
	args: {
		label: 'Date de naissance',
		modelValue: new Date(1994, 8, 5),
		inputFormat: 'D/M/YY',
		helpText: 'Format J/M/AA (05/09/94 accepté)',
		customRules: [{
			type: 'custom',
			options: {
				validate: isValidTwoDigitYearInput,
				message: 'Le format doit être J/M/AA (ex. 5/9/94 ou 05/09/94).',
			},
		}],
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
		sourceCode: [
			{
				name: 'Template',
				code: `
				<template>
					<SyDatePicker
						v-model="selectedDate"
						label="Date de naissance"
						input-format="D/M/YY"
						help-text="Format J/M/AA (05/09/94 accepté)"
						:custom-rules="customRules"
					/>
				</template>`,
			},
			{
				name: 'Script',
				code: `
				<script setup lang="ts">
					import { SyDatePicker } from '@cnamts/synapse/lab'
					import dayjs from 'dayjs'
					import customParseFormat from 'dayjs/plugin/customParseFormat'
					import 'dayjs/locale/fr'
					import { ref } from 'vue'

					dayjs.extend(customParseFormat)

					const selectedDate = ref<Date | undefined>(new Date(1994, 8, 5))
					const customRules = [{
						type: 'custom',
						options: {
							validate: (value: string | undefined) => !value
								|| dayjs(value, 'D/M/YY', 'fr', true).isValid()
								|| dayjs(value, 'DD/MM/YY', 'fr', true).isValid(),
							message: 'Le format doit être J/M/AA (ex. 5/9/94 ou 05/09/94).',
						},
					}]
				</script>`,
			},
		],
	},
}
