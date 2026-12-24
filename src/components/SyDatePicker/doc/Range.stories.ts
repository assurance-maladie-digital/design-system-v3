import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { fn } from 'storybook/test'
import { ref, watch } from 'vue'
import SyDatePicker from '../SyDatePicker.vue'
import mainMeta from './SyDatePicker.stories'

const DATE_PATTERN = '(0[1-9]|[12]\\d|3[01])\\/(0[1-9]|1[0-2])\\/\\d{4}'

/** Field text of a range mode picker: both bounds in JJ/MM/AAAA, the end being optional while the range is in progress */
const isValidRangeInput = (value: string | undefined, separator: string): boolean =>
	new RegExp(`^${DATE_PATTERN}${separator}(${DATE_PATTERN})?$`).test(value ?? '')

/** Field text of a single date picker in JJ/MM/AAAA; an empty field stays valid unless a `required` rule applies */
const isValidDateInput = (value: string | undefined): boolean =>
	!value || new RegExp(`^${DATE_PATTERN}$`).test(value)

const meta: Meta<typeof SyDatePicker> = {
	...mainMeta,
	title: 'Labs/SyDatePicker/Range',
}

export default meta

type Story = StoryObj<typeof meta>

export const Range: Story = {
	args: {
		'mode': 'range',
		'modelValue': [new Date(2025, 8, 3), new Date(2025, 8, 10)],
		'label': 'Période',
		'helpText': 'Format JJ/MM/AAAA - JJ/MM/AAAA',
		'customRules': [{
			type: 'custom',
			options: {
				validate: (value: string | undefined) => isValidRangeInput(value, ' - '),
				message: 'Chaque date doit être au format JJ/MM/AAAA (ex: 03/09/2025 - 10/09/2025).',
			},
		}],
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
			const value = ref<[Date, Date] | undefined>(args.modelValue as [Date, Date] | undefined)
			watch(
				() => args.modelValue,
				(nextValue) => {
					value.value = nextValue as [Date, Date] | undefined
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
						v-model="selectedRange"
						mode="range"
						label="Période"
						help-text="Format JJ/MM/AAAA - JJ/MM/AAAA"
						:custom-rules="rules"
					/>
				</template>
				`,
			}, {
				name: 'Script',
				code: `
				<script setup lang="ts">
					import { SyDatePicker } from '@cnamts/synapse/lab'
					import { ref } from 'vue'

					const selectedRange = ref<[Date, Date] | undefined>([
						new Date(2025, 8, 3),
						new Date(2025, 8, 10),
					])

					const rules = [{
						type: 'custom',
						options: {
							// La borne de fin peut rester vide tant que la plage est en cours de sélection
							validate: (value: string | undefined) => /^(0[1-9]|[12]\\d|3[01])\\/(0[1-9]|1[0-2])\\/\\d{4} - ((0[1-9]|[12]\\d|3[01])\\/(0[1-9]|1[0-2])\\/\\d{4})?$/.test(value ?? ''),
							message: 'Chaque date doit être au format JJ/MM/AAAA (ex: 03/09/2025 - 10/09/2025).',
						},
					}]
				</script>
				`,
			},
		],
	},
}

export const CustomRangeSeparator: Story = {
	args: {
		label: 'Période',
		mode: 'range',
		modelValue: [new Date(2025, 10, 11), new Date(2025, 10, 21)],
		separator: ' au ',
		helpText: 'Format JJ/MM/AAAA au JJ/MM/AAAA',
		customRules: [{
			type: 'custom',
			options: {
				// The format rule follows the custom separator
				validate: (value: string | undefined) => isValidRangeInput(value, ' au '),
				message: 'Chaque date doit être au format JJ/MM/AAAA (ex: 11/11/2025 au 21/11/2025).',
			},
		}],
	},
	render: args => ({
		components: { SyDatePicker },
		setup() {
			const value = ref<[Date, Date] | undefined>(args.modelValue as [Date, Date] | undefined)
			watch(
				() => args.modelValue,
				(nextValue) => {
					value.value = nextValue as [Date, Date] | undefined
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
						v-model="selectedRange"
						mode="range"
						label="Période"
						separator=" au "
						help-text="Format JJ/MM/AAAA au JJ/MM/AAAA"
						:custom-rules="rules"
					/>
				</template>`,
			}, {
				name: 'Script',
				code: `
				<script setup lang="ts">
					import { SyDatePicker } from '@cnamts/synapse/lab'
					import { ref } from 'vue'

					const selectedRange = ref<[Date, Date] | undefined>([
						new Date(2025, 10, 11),
						new Date(2025, 10, 21),
					])

					const rules = [{
						type: 'custom',
						options: {
							// La borne de fin peut rester vide tant que la plage est en cours de sélection
							validate: (value: string | undefined) => /^(0[1-9]|[12]\\d|3[01])\\/(0[1-9]|1[0-2])\\/\\d{4} au ((0[1-9]|[12]\\d|3[01])\\/(0[1-9]|1[0-2])\\/\\d{4})?$/.test(value ?? ''),
							message: 'Chaque date doit être au format JJ/MM/AAAA (ex: 11/11/2025 au 21/11/2025).',
						},
					}]
				</script>`,
			},
		],
	},
}

export const TwoFields: Story = {
	args: {
		'required': true,
		'onUpdate:modelValue': fn(),
		'onUpdate:open': fn(),
		'onUpdate:view': fn(),
		'onChange': fn(),
		'onFocus': fn(),
		'onBlur': fn(),
		'onClear': fn(),
		'onKeydown': fn(),
	},
	parameters: {
		docs: {
			description: {
				story: 'Deux champs requis liés, un par borne : la date de début ne peut pas être postérieure à la date de fin, et la date de fin ne peut pas être antérieure à la date de début. Chaque champ vérifie d’abord que la saisie est au format JJ/MM/AAAA, puis la règle de comparaison contrôle la date du champ par rapport à celle de l’autre champ. Quand une borne change, l’autre champ est revalidé seulement s’il affiche une erreur : celle-ci est levée dès que la plage redevient valide. L’incohérence n’est jamais ajoutée sur l’autre champ, elle reste signalée sur le seul champ modifié. Les deux champs sont regroupés dans un `<fieldset>` dont la `<legend>` nomme le groupe : un lecteur d’écran annonce « Période » avant chaque champ, en plus de leur propre libellé.',
			},
		},
		sourceCode: [{
			name: 'Template',
			code: `<fieldset class="ma-0 pa-0 border-0">
	<legend class="font-weight-medium mb-2">Période</legend>
	<div class="d-flex flex-wrap ga-12">
		<SyDatePicker
			ref="startPicker"
			v-model="startDate"
			label="Date de début"
			required
			:custom-rules="startRules"
			width="300px"
		/>
		<SyDatePicker
			ref="endPicker"
			v-model="endDate"
			label="Date de fin"
			required
			:custom-rules="endRules"
			width="300px"
		/>
	</div>
</fieldset>`,
		}, {
			name: 'Script',
			code: `import { SyDatePicker } from '@cnamts/synapse/lab'
import { ref, watch } from 'vue'

const startDate = ref<Date>()
const endDate = ref<Date>()
const startPicker = ref<InstanceType<typeof SyDatePicker> | null>(null)
const endPicker = ref<InstanceType<typeof SyDatePicker> | null>(null)

// Un texte hors format ne produit pas de date : la comparaison ne peut pas le détecter, d'où une règle de format par champ
const startRules = [{
	type: 'custom' as const,
	options: {
		validate: (value: string | undefined) => !value || /^(0[1-9]|[12]\\d|3[01])\\/(0[1-9]|1[0-2])\\/\\d{4}$/.test(value),
		message: 'La date doit être au format JJ/MM/AAAA (ex: 25/12/2026).',
	},
}, {
	type: 'custom' as const,
	options: {
		validate: () => !startDate.value || !endDate.value || startDate.value <= endDate.value,
		message: 'La date de début ne peut pas être postérieure à la date de fin.',
	},
}]
const endRules = [{
	type: 'custom' as const,
	options: {
		validate: (value: string | undefined) => !value || /^(0[1-9]|[12]\\d|3[01])\\/(0[1-9]|1[0-2])\\/\\d{4}$/.test(value),
		message: 'La date doit être au format JJ/MM/AAAA (ex: 25/12/2026).',
	},
}, {
	type: 'custom' as const,
	options: {
		validate: () => !startDate.value || !endDate.value || startDate.value <= endDate.value,
		message: 'La date de fin ne peut pas être antérieure à la date de début.',
	},
}]

// Une règle ne sait pas pourquoi elle s'exécute (blur de son champ ou revalidation) : pilotée par l'autre borne,
// elle ajouterait l'incohérence en doublon sur les deux champs. L'autre champ n'est donc revalidé que s'il est
// en erreur : celle-ci est levée dès que la plage redevient valide, et jamais ajoutée par ce biais
const revalidateIfErrored = (picker: typeof startPicker) => {
	if (picker.value?.hasError) void picker.value.validateOnSubmit()
}
watch([startDate, endDate], ([start, end], [prevStart, prevEnd]) => {
	if (start !== prevStart) revalidateIfErrored(endPicker)
	if (end !== prevEnd) revalidateIfErrored(startPicker)
})`,
		}],
	},
	render: args => ({
		components: { SyDatePicker },
		setup() {
			const startDate = ref<Date>()
			const endDate = ref<Date>()
			const startPicker = ref<InstanceType<typeof SyDatePicker> | null>(null)
			const endPicker = ref<InstanceType<typeof SyDatePicker> | null>(null)

			const startRules = [{
				type: 'custom' as const,
				options: {
					validate: (value: string | undefined) => isValidDateInput(value),
					message: 'La date doit être au format JJ/MM/AAAA (ex: 25/12/2026).',
				},
			}, {
				type: 'custom' as const,
				options: {
					validate: () => !startDate.value || !endDate.value || startDate.value <= endDate.value,
					message: 'La date de début ne peut pas être postérieure à la date de fin.',
				},
			}]
			const endRules = [{
				type: 'custom' as const,
				options: {
					validate: (value: string | undefined) => isValidDateInput(value),
					message: 'La date doit être au format JJ/MM/AAAA (ex: 25/12/2026).',
				},
			}, {
				type: 'custom' as const,
				options: {
					validate: () => !startDate.value || !endDate.value || startDate.value <= endDate.value,
					message: 'La date de fin ne peut pas être antérieure à la date de début.',
				},
			}]

			// Une règle ne sait pas pourquoi elle s'exécute (blur de son champ ou revalidation) : pilotée par l'autre borne,
			// elle ajouterait l'incohérence en doublon sur les deux champs. L'autre champ n'est donc revalidé que s'il est
			// en erreur : celle-ci est levée dès que la plage redevient valide, et jamais ajoutée par ce biais
			const revalidateIfErrored = (picker: typeof startPicker) => {
				if (picker.value?.hasError) void picker.value.validateOnSubmit()
			}
			watch([startDate, endDate], ([start, end], [prevStart, prevEnd]) => {
				if (start !== prevStart) revalidateIfErrored(endPicker)
				if (end !== prevEnd) revalidateIfErrored(startPicker)
			})

			return { args, endPicker, endDate, endRules, startPicker, startDate, startRules }
		},
		template: `
			<fieldset class="ma-0 pa-0 border-0">
				<legend class="font-weight-medium mb-2">
					Période
				</legend>
				<div class="d-flex flex-wrap ga-12">
					<SyDatePicker
						ref="startPicker"
						v-bind="args"
						v-model="startDate"
						label="Date de début"
						:custom-rules="startRules"
						width="300px"
					/>
					<SyDatePicker
						ref="endPicker"
						v-bind="args"
						v-model="endDate"
						label="Date de fin"
						:custom-rules="endRules"
						width="300px"
					/>
				</div>
			</fieldset>
		`,
	}),
}
