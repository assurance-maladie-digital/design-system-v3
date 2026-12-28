import type { Meta, StoryObj } from '@storybook/vue3-vite'
import DatePicker from '@/components/DatePicker/CalendarMode/DatePicker.vue'
import type { DatePickerRule } from '@/components/DatePicker/types'
import { ref } from 'vue'
import { fn } from 'storybook/test'

// Define the props interface for DatePicker component
interface DatePickerProps {
	'modelValue'?: string | string[] | null
	'label'?: string
	'helpText'?: string
	'hint'?: string
	'persistentHint'?: boolean
	'placeholder'?: string
	'format'?: string
	'dateFormatReturn'?: string
	'density'?: 'default' | 'comfortable' | 'compact'
	'isBirthDate'?: boolean
	'birthDate'?: boolean
	'showWeekNumber'?: boolean
	'required'?: boolean
	'displayRange'?: boolean
	'displayIcon'?: boolean
	'displayAppendIcon'?: boolean
	'displayPrependIcon'?: boolean
	'customRules'?: DatePickerRule[]
	'customWarningRules'?: DatePickerRule[]
	'disabled'?: boolean
	'noIcon'?: boolean
	'noCalendar'?: boolean
	'isOutlined'?: boolean
	'readonly'?: boolean
	'width'?: string
	'disableErrorHandling'?: boolean
	'showSuccessMessages'?: boolean
	'bgColor'?: string
	'hideDetails'?: boolean | 'auto'
	'displayWeekendDays'?: boolean
	'displayTodayButton'?: boolean
	'displayHolidayDays'?: boolean
	'useCombinedMode'?: boolean
	'textFieldActivator'?: boolean
	'displayAsterisk'?: boolean
	'period'?: {
		min?: string
		max?: string
	}
	'autoClamp'?: boolean
	// Event handlers
	'onUpdate:modelValue'?: () => void
	'onFocus'?: () => void
	'onBlur'?: () => void
	'onClosed'?: () => void
	'onInput'?: () => void
	'onDate-selected'?: () => void
}

const meta = {
	title: 'Composants/Formulaires/DatePicker/DateInput/DateRange',
	component: DatePicker,
	decorators: [
		() => ({
			template: '<div style="padding: 20px;"><story/></div>',
		}),
	],
	parameters: {
		design: { url: 'https://www.figma.com/design/m2tWjSODYdgi5POFx0cmJr/Synapse?node-id=6498-16187' },
		layout: 'fullscreen',
		controls: { exclude: ['modelValue'] },
		actions: { argTypesRegex: '^on.*' },
	},
	argTypes: {
		placeholder: {
			control: 'text',
			description: 'Texte indicatif',
			table: {
				defaultValue: {
					summary: 'JJ/MM/AAAA - JJ/MM/AAAA',
				},
			},
		},
		format: {
			control: 'select',
			options: ['DD/MM/YYYY', 'MM/DD/YYYY', 'YYYY-MM-DD'],
			description: 'Format d\'affichage de la date',
			table: {
				defaultValue: {
					summary: 'DD/MM/YYYY',
				},
			},
		},
		dateFormatReturn: {
			control: 'select',
			options: ['', 'DD/MM/YYYY', 'MM/DD/YYYY', 'YYYY-MM-DD'],
			description: 'Format de la date pour la valeur de retour',
			table: {
				defaultValue: {
					summary: '\'\'',
				},
			},
		},
		label: {
			control: 'text',
			description: 'Libellé du champ',
			table: {
				defaultValue: {
					summary: 'Période',
				},
			},
		},
		helpText: {
			control: 'text',
			description: 'Consigne facultative, recommandée pour indiquer l’ordre et le format de saisie. Le texte reste visible et associé au champ en cas d’erreur.',
		},
		required: {
			control: 'boolean',
			description: 'Champ obligatoire',
			table: {
				defaultValue: {
					summary: 'false',
				},
			},
		},
		disabled: {
			control: 'boolean',
			description: 'Désactive le champ',
			table: {
				defaultValue: {
					summary: 'false',
				},
			},
		},
		readonly: {
			control: 'boolean',
			description: 'Le champ est en lecture seule',
			table: {
				defaultValue: {
					summary: 'false',
				},
			},
		},
		isOutlined: {
			control: 'boolean',
			description: 'Affiche le champ en contour',
			table: {
				defaultValue: {
					summary: 'true',
				},
			},
		},
		displayIcon: {
			control: 'boolean',
			description: 'Affiche l\'icône calendrier',
			table: {
				defaultValue: {
					summary: 'true',
				},
			},
		},
		displayAppendIcon: {
			control: 'boolean',
			description: 'Icône à la fin du champ',
			table: {
				defaultValue: {
					summary: 'false',
				},
			},
		},
		noIcon: {
			control: 'boolean',
			description: 'Masque toutes les icônes',
			table: {
				defaultValue: {
					summary: 'false',
				},
			},
		},
		customRules: {
			control: 'object',
			description: 'Règles de validation',
			table: {
				defaultValue: {
					summary: '[]',
				},
			},
		},
		customWarningRules: {
			control: 'object',
			description: 'Règles d\'avertissement',
			table: {
				defaultValue: {
					summary: '[]',
				},
			},
		},
		displayPrependIcon: {
			control: 'boolean',
			description: 'Icône au début du champ',
			table: {
				defaultValue: {
					summary: 'true',
				},
			},
		},
		disableErrorHandling: {
			control: 'boolean',
			description: 'Désactive la gestion des erreurs par le composant',
			table: {
				defaultValue: {
					summary: 'false',
				},
			},
		},
		showSuccessMessages: {
			control: 'boolean',
			description: 'Affiche les messages de succès',
			table: {
				defaultValue: {
					summary: 'false',
				},
			},
		},
		bgColor: {
			control: 'color',
			description: 'Couleur de fond',
			table: {
				defaultValue: {
					summary: 'white',
				},
			},
		},
		displayRange: {
			control: 'boolean',
			description: 'Sélection de plage de dates',
			table: {
				defaultValue: {
					summary: 'true',
				},
			},
		},
		noCalendar: {
			control: 'boolean',
			description: 'Masque le calendrier',
			table: {
				defaultValue: {
					summary: 'false',
				},
			},
		},
		density: {
			control: 'select',
			options: ['default', 'comfortable', 'compact'],
			description: 'Densité du champ, affecte l\'espacement interne et la hauteur (standard Vuetify)',
			table: {
				defaultValue: {
					summary: 'default',
				},
			},
		},
		title: {
			control: 'text',
		},
	},
} as Meta<DatePickerProps>

export default meta

type Story = StoryObj<typeof meta>

const rangeHelpText = 'Saisissez la date de début puis la date de fin, chacune au format JJ/MM/AAAA. Les deux dates sont séparées par un tiret. Exemple : 12/03/2026 - 18/04/2026.'

export const Default: Story = {
	parameters: {
		sourceCode: [
			{
				name: 'Template',
				code: `
				<template>
					<DatePicker
						v-model="dateRange"
						format="DD/MM/YYYY"
						label="Période d'hospitalisation"
						help-text="${rangeHelpText}"
						display-range
						no-calendar
					/>
				</template>
				`,
			},
			{
				name: 'Script',
				code: `
				<script setup lang="ts">
					import { ref } from 'vue'
					import { DatePicker } from '@cnamts/synapse'

					const dateRange = ref<string | null>(null)
				</script>
				`,
			},
		],
	},
	args: {
		'format': 'DD/MM/YYYY',
		'label': 'Période d\'hospitalisation',
		'helpText': rangeHelpText,
		'displayRange': true,
		'displayIcon': true,
		'isOutlined': true,
		'noCalendar': true,
		'onUpdate:modelValue': fn(),
		'onFocus': fn(),
		'onBlur': fn(),
		'onClosed': fn(),
		'onInput': fn(),
		'onDate-selected': fn(),
	},
	render(args) {
		const dateRange = ref<string | null>(null)
		return {
			components: { DatePicker },
			setup() {
				return { args, dateRange }
			},
			template: `
				<div>
					<DatePicker
						v-model="dateRange"
						v-bind="args"
					/>
					<div style="margin-top: 10px; font-family: monospace; color: #666;">
						Valeur : {{ dateRange }}
					</div>
				</div>
			`,
		}
	},
}

export const WithInitialValue: Story = {
	parameters: {
		sourceCode: [
			{
				name: 'Template',
				code: `
				<template>
					<DatePicker
						v-model="dateRange"
						format="DD/MM/YYYY"
						label="Période d'hospitalisation"
						help-text="Format attendu : date de début puis date de fin, chacune avec jour en 2 chiffres / mois en 2 chiffres / année en 4 chiffres, séparées par un tiret"
						display-range
						no-calendar
					/>
				</template>
				`,
			},
			{
				name: 'Script',
				code: `
				<script setup lang="ts">
					import { ref } from 'vue'
					import { DatePicker } from '@cnamts/synapse'

					const dateRange = ref<string | [string, string] | null>('01/06/2025 - 30/06/2025')
				</script>
				`,
			},
		],
	},
	args: {
		'noCalendar': true,
		'format': 'DD/MM/YYYY',
		'label': 'Période d\'hospitalisation',
		'helpText': 'Format attendu : date de début puis date de fin, chacune avec jour en 2 chiffres / mois en 2 chiffres / année en 4 chiffres, séparées par un tiret',
		'displayRange': true,
		'displayIcon': true,
		'isOutlined': true,
		'onUpdate:modelValue': fn(),
		'onFocus': fn(),
		'onBlur': fn(),
		'onClosed': fn(),
	},
	render(args) {
		const dateRange = ref<string | [string, string] | null>('01/06/2025 - 30/06/2025')
		return {
			components: { DatePicker },
			setup() {
				return { args, dateRange }
			},
			template: `
				<div style="padding: 20px;">
					<h4 class="mb-4">Sélection de plage de dates avec valeur initiale :</h4>
					<DatePicker
						v-model="dateRange"
						v-bind="args"
					/>
					<div style="margin-top: 10px; font-family: monospace; color: #666;">
						Valeur : {{ dateRange }}
					</div>
				</div>
			`,
		}
	},
}

export const WithCustomFormat: Story = {
	parameters: {
		sourceCode: [
			{
				name: 'Template',
				code: `
				<template>
					<DatePicker
						v-model="dateRange"
						format="YYYY-MM-DD"
						date-format-return="DD/MM/YYYY"
						placeholder="AAAA-MM-JJ - AAAA-MM-JJ"
						label="Période d'hospitalisation"
						help-text="Format attendu : date de début puis date de fin, chacune avec année en 4 chiffres / mois en 2 chiffres / jour en 2 chiffres, séparées par un tiret"
						display-range
						no-calendar
					/>
				</template>
				`,
			},
			{
				name: 'Script',
				code: `
				<script setup lang="ts">
					import { ref } from 'vue'
					import { DatePicker } from '@cnamts/synapse'

					const dateRange = ref<string | null>(null)
				</script>
				`,
			},
		],
	},
	args: {
		noCalendar: true,
		format: 'YYYY-MM-DD',
		dateFormatReturn: 'DD/MM/YYYY',
		placeholder: 'AAAA-MM-JJ - AAAA-MM-JJ',
		label: 'Période d\'hospitalisation',
		helpText: 'Format attendu : date de début puis date de fin, chacune avec année en 4 chiffres / mois en 2 chiffres / jour en 2 chiffres, séparées par un tiret',
		displayRange: true,
		displayIcon: true,
		isOutlined: true,
	},
	render(args) {
		const dateRange = ref<string | null>(null)
		return {
			components: { DatePicker },
			setup() {
				return { args, dateRange }
			},
			template: `
				<div style="padding: 20px;">
					<h4 class="mb-4">Sélection de plage de dates avec format personnalisé :</h4>
					<DatePicker
						v-model="dateRange"
						v-bind="args"
					/>
					<div style="margin-top: 10px; font-family: monospace; color: #666;">
						Valeur (dateFormatReturn: 'DD/MM/YYYY') : {{ dateRange }}
					</div>
				</div>
			`,
		}
	},
}

export const WithValidation: Story = {
	parameters: {
		sourceCode: [
			{
				name: 'Template',
				code: `
				<template>
					<DatePicker
						v-model="dateRange"
						format="DD/MM/YYYY"
						label="Période d'hospitalisation"
						help-text="Format attendu : date de début puis date de fin, chacune avec jour en 2 chiffres / mois en 2 chiffres / année en 4 chiffres, séparées par un tiret. Date de début postérieure ou égale au 01/01/1999"
						display-range
						no-calendar
						required
						:customRules="[
							{
								type: 'notBeforeDate',
								options: {
									date: '01/01/1999',
									message: 'La période doit être postérieure ou égale au 01/01/1999',
									fieldIdentifier: 'date',
									},
							},
						]"
					/>
				</template>
				`,
			},
			{
				name: 'Script',
				code: `
				<script setup lang="ts">
					import { ref } from 'vue'
					import { DatePicker } from '@cnamts/synapse'

					const dateRange = ref<string | null>('10/06/1998 - 12/07/1998')
				</script>
				`,
			},
		],
	},
	args: {
		noCalendar: true,
		format: 'DD/MM/YYYY',
		label: 'Période d\'hospitalisation',
		helpText: 'Format attendu : date de début puis date de fin, chacune avec jour en 2 chiffres / mois en 2 chiffres / année en 4 chiffres, séparées par un tiret. Date de début postérieure ou égale au 01/01/1999',
		displayRange: true,
		displayIcon: true,
		isOutlined: true,
		required: true,
		customRules: [
			{
				type: 'notBeforeDate',
				options: {
					date: '01/01/1999',
					message: 'La période doit être postérieure ou égale au 01/01/1999',
					fieldIdentifier: 'date',
				},
			},
		],
	},
	render(args) {
		const dateRange = ref<string | null>('10/06/1998 - 12/07/1998')
		return {
			components: { DatePicker },
			setup() {
				return { args, dateRange }
			},
			template: `
				<div style="padding: 20px;">
					<h4 class="mb-0">Sélection de plage de dates avec validation :</h4>
					<p class="mb-4">La période doit être postérieure ou égale au 01/01/1999</p>
					<DatePicker
						v-model="dateRange"
						v-bind="args"
					/>
					<div style="margin-top: 10px; font-family: monospace; color: #666;">
						Valeur : {{ dateRange }}
					</div>
				</div>
			`,
		}
	},
}
