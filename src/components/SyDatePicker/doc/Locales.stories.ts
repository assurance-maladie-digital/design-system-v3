import SyDatePicker from '../SyDatePicker.vue'
import mainMeta from './SyDatePicker.stories'
import type { Meta, StoryObj } from '@storybook/vue3-vite'
import de from 'dayjs/locale/de'
import en from 'dayjs/locale/en'
import es from 'dayjs/locale/es'
import { locales as defaultLocales } from '../locales'
import type { DeepPartial } from '@/utils/locales/mergeLocales'

const meta: Meta<typeof SyDatePicker> = {
	...mainMeta,
	title: 'Labs/SyDatePicker/Locales',
	parameters: {
		...mainMeta.parameters,
		docs: {
			...mainMeta.parameters?.docs,
			description: {
				component: 'Rendu du composant dans différentes langues : la prop `locale` (tag IETF) pilote les libellés du sélecteur visuel via Intl, la prop `locales.dayjsLocale` fournit les noms de mois utilisés par le champ (tokens `MMMM`/`MMM` de `inputFormat`), et une règle de validation `customRules` adaptée à chaque format rejette les saisies hors norme.',
			},
		},
	},
}

export default meta
type Story = StoryObj<typeof meta>

const englishLocales: DeepPartial<typeof defaultLocales> = {
	monthSelectorLabel: 'Select a month',
	yearSelectorLabel: 'Select a year',
	yearBtnLabelSelected: (selectedYear: string) => `Select a year, the selected year is ${selectedYear}`,
	monthBtnLabelSelected: (selectedMonth: string, abbrMonth: string) => `Select a month, the selected month is ${selectedMonth}${abbrMonth !== selectedMonth ? ` (${abbrMonth})` : ''}`,
	calendarInstructions: 'Use the arrow keys to navigate, Space to select.',
	rangeSelected: (start: string, end: string) => `Range selected from ${start} to ${end}`,
	previousMonthBtnLabel: 'Previous month',
	nextMonthBtnLabel: 'Next month',
	btnLabel: 'Open the date picker',
	headerSelectDay: 'Select a date',
	todayBtnLabel: 'Today',
	todayBtnAriaLabel: 'Select today\'s date',
	closeBtnLabel: 'Close',
	closeBtnAriaLabel: 'Close the date picker',
	fieldRequired: (label?: string) => `${label ? `The field ${label}` : 'This field'} is required.`,
}

const spanishLocales: DeepPartial<typeof defaultLocales> = {
	monthSelectorLabel: 'Seleccionar un mes',
	yearSelectorLabel: 'Seleccionar un año',
	yearBtnLabelSelected: (selectedYear: string) => `Seleccionar un año, el año seleccionado es ${selectedYear}`,
	monthBtnLabelSelected: (selectedMonth: string, abbrMonth: string) => `Seleccionar un mes, el mes seleccionado es ${selectedMonth}${abbrMonth !== selectedMonth ? ` (${abbrMonth})` : ''}`,
	calendarInstructions: 'Use las flechas para navegar, Espacio para seleccionar.',
	rangeSelected: (start: string, end: string) => `Rango seleccionado del ${start} al ${end}`,
	previousMonthBtnLabel: 'Mes anterior',
	nextMonthBtnLabel: 'Mes siguiente',
	btnLabel: 'Abrir el selector de fechas',
	headerSelectDay: 'Seleccionar una fecha',
	todayBtnLabel: 'Hoy',
	todayBtnAriaLabel: 'Seleccionar la fecha de hoy',
	closeBtnLabel: 'Cerrar',
	closeBtnAriaLabel: 'Cerrar el selector de fechas',
	fieldRequired: (label?: string) => `${label ? `El campo ${label}` : 'Este campo'} es obligatorio.`,
}

const germanLocales: DeepPartial<typeof defaultLocales> = {
	monthSelectorLabel: 'Monat auswählen',
	yearSelectorLabel: 'Jahr auswählen',
	yearBtnLabelSelected: (selectedYear: string) => `Ein Jahr auswählen, das ausgewählte Jahr ist ${selectedYear}`,
	monthBtnLabelSelected: (selectedMonth: string, abbrMonth: string) => `Einen Monat auswählen, der ausgewählte Monat ist ${selectedMonth}${abbrMonth !== selectedMonth ? ` (${abbrMonth})` : ''}`,
	calendarInstructions: 'Navigieren Sie mit den Pfeiltasten, wählen Sie mit Leertaste.',
	rangeSelected: (start: string, end: string) => `Ausgewählter Zeitraum vom ${start} bis ${end}`,
	previousMonthBtnLabel: 'Vorheriger Monat',
	nextMonthBtnLabel: 'Nächster Monat',
	btnLabel: 'Datumsauswahl öffnen',
	headerSelectDay: 'Datum auswählen',
	todayBtnLabel: 'Heute',
	todayBtnAriaLabel: 'Heutiges Datum auswählen',
	closeBtnLabel: 'Schließen',
	closeBtnAriaLabel: 'Datumsauswahl schließen',
	fieldRequired: (label?: string) => `${label ? `Das Feld ${label}` : 'Dieses Feld'} ist erforderlich.`,
}

export const French: Story = {
	args: {
		label: 'Date de début',
		modelValue: new Date(2025, 10, 11),
		customRules: [{
			type: 'custom',
			options: {
				validate: (value: string | undefined) => /^(0[1-9]|[12]\d|3[01])\/(0[1-9]|1[0-2])\/\d{4}$/.test(value ?? ''),
				message: 'Le format doit être JJ/MM/AAAA (ex: 25/12/2026).',
			},
		}],
	},
	parameters: {
		docs: {
			description: {
				story: 'Comportement par défaut : `fr-FR` est la langue par défaut du composant, aucune prop n’est nécessaire. La règle de validation suit le format `JJ/MM/AAAA`.',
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

					const selectedDate = ref<Date | null>(new Date(2025, 10, 11))

					const rules = [{
						type: 'custom',
						options: {
							validate: (value: string | undefined) => /^(0[1-9]|[12]\\d|3[01])\\/(0[1-9]|1[0-2])\\/\\d{4}$/.test(value ?? ''),
							message: 'Le format doit être JJ/MM/AAAA (ex: 25/12/2026).',
						},
					}]
				</script>`,
			},
		],
	},
}

export const English: Story = {
	args: {
		label: 'Start date',
		modelValue: new Date(2025, 10, 11),
		locale: 'en-US',
		inputFormat: 'MM/DD/YYYY',
		helpText: 'Format MM/DD/YYYY',
		locales: { ...englishLocales, dayjsLocale: en },
		customRules: [{
			type: 'custom',
			options: {
				validate: (value: string | undefined) => /^(0[1-9]|1[0-2])\/(0[1-9]|[12]\d|3[01])\/\d{4}$/.test(value ?? ''),
				message: 'The format must be MM/DD/YYYY (e.g. 12/25/2026).',
			},
		}],
	},
	parameters: {
		docs: {
			description: {
				story: 'Langue `en-US` : les dates sont formatées et saisies au format américain (MM/JJ/AAAA), les libellés internes sont surchargés via la prop `locales`, et `locales.dayjsLocale` fournit les noms de mois anglais pour les formats à noms de mois (`MMMM`/`MMM`). La règle de validation suit le format `MM/JJ/AAAA`.',
			},
		},
		sourceCode: [
			{
				name: 'Template',
				code: `
				<template>
					<SyDatePicker
						v-model="selectedDate"
						label="Start date"
						locale="en-US"
						input-format="MM/DD/YYYY"
						help-text="Format MM/DD/YYYY"
						:locales="englishLocales"
						:custom-rules="rules"
					/>
				</template>`,
			},
			{
				name: 'Script',
				code: `
				<script setup lang="ts">
					import { SyDatePicker } from '@cnamts/synapse/lab'
					import en from 'dayjs/locale/en'
					import { ref } from 'vue'

					const selectedDate = ref<Date | null>(new Date(2025, 10, 11))

					const englishLocales = {
						dayjsLocale: en,
						monthSelectorLabel: 'Select a month',
						yearSelectorLabel: 'Select a year',
						calendarInstructions: 'Use the arrow keys to navigate, Space to select.',
						rangeSelected: (start: string, end: string) => \`Range selected from \${start} to \${end}\`,
						previousMonthBtnLabel: 'Previous month',
						nextMonthBtnLabel: 'Next month',
						btnLabel: 'Open the date picker',
						headerSelectDay: 'Select a date',
						todayBtnLabel: 'Today',
						closeBtnLabel: 'Close',
						fieldRequired: (label?: string) => label ? \`The field \${label} is required.\` : 'This field is required.',
					}

					const rules = [{
						type: 'custom',
						options: {
							validate: (value: string | undefined) => /^(0[1-9]|1[0-2])\\/(0[1-9]|[12]\\d|3[01])\\/\\d{4}$/.test(value ?? ''),
							message: 'The format must be MM/DD/YYYY (e.g. 12/25/2026).',
						},
					}]
				</script>`,
			},
		],
	},
}

export const Spanish: Story = {
	args: {
		label: 'Fecha de inicio',
		modelValue: new Date(2025, 10, 11),
		locale: 'es-ES',
		helpText: 'Formato DD/MM/AAAA',
		locales: { ...spanishLocales, dayjsLocale: es },
		customRules: [{
			type: 'custom',
			options: {
				validate: (value: string | undefined) => /^(0[1-9]|[12]\d|3[01])\/(0[1-9]|1[0-2])\/\d{4}$/.test(value ?? ''),
				message: 'El formato debe ser DD/MM/AAAA (ej: 25/12/2026).',
			},
		}],
	},
	parameters: {
		docs: {
			description: {
				story: 'Langue `es-ES` : le format de date reste JJ/MM/AAAA, les libellés internes sont surchargés via la prop `locales`, et `locales.dayjsLocale` fournit les noms de mois espagnols pour les formats à noms de mois (`MMMM`/`MMM`). La règle de validation suit le format `JJ/MM/AAAA`.',
			},
		},
		sourceCode: [
			{
				name: 'Template',
				code: `
				<template>
					<SyDatePicker
						v-model="selectedDate"
						label="Fecha de inicio"
						locale="es-ES"
						help-text="Formato DD/MM/AAAA"
						:locales="spanishLocales"
						:custom-rules="rules"
					/>
				</template>`,
			},
			{
				name: 'Script',
				code: `
				<script setup lang="ts">
					import { SyDatePicker } from '@cnamts/synapse/lab'
					import es from 'dayjs/locale/es'
					import { ref } from 'vue'

					const selectedDate = ref<Date | null>(new Date(2025, 10, 11))

					const spanishLocales = {
						dayjsLocale: es,
						monthSelectorLabel: 'Seleccionar un mes',
						yearSelectorLabel: 'Seleccionar un año',
						calendarInstructions: 'Use las flechas para navegar, Espacio para seleccionar.',
						rangeSelected: (start: string, end: string) => \`Rango seleccionado del \${start} al \${end}\`,
						previousMonthBtnLabel: 'Mes anterior',
						nextMonthBtnLabel: 'Mes siguiente',
						btnLabel: 'Abrir el selector de fechas',
						headerSelectDay: 'Seleccionar una fecha',
						todayBtnLabel: 'Hoy',
						closeBtnLabel: 'Cerrar',
						fieldRequired: (label?: string) => label ? \`El campo \${label} es obligatorio.\` : 'Este campo es obligatorio.',
					}

					const rules = [{
						type: 'custom',
						options: {
							validate: (value: string | undefined) => /^(0[1-9]|[12]\\d|3[01])\\/(0[1-9]|1[0-2])\\/\\d{4}$/.test(value ?? ''),
							message: 'El formato debe ser DD/MM/AAAA (ej: 25/12/2026).',
						},
					}]
				</script>`,
			},
		],
	},
}

export const German: Story = {
	args: {
		label: 'Startdatum',
		modelValue: new Date(2025, 10, 11),
		locale: 'de-DE',
		inputFormat: 'DD.MM.YYYY',
		helpText: 'Format TT.MM.JJJJ',
		locales: { ...germanLocales, dayjsLocale: de },
		customRules: [{
			type: 'custom',
			options: {
				validate: (value: string | undefined) => /^(0[1-9]|[12]\d|3[01])\.(0[1-9]|1[0-2])\.\d{4}$/.test(value ?? ''),
				message: 'Das Format muss TT.MM.JJJJ sein (z.B. 25.12.2026).',
			},
		}],
	},
	parameters: {
		docs: {
			description: {
				story: 'Langue `de-DE` : les dates sont formatées et saisies au format allemand (TT.MM.JJJJ), les libellés internes sont surchargés via la prop `locales`, et `locales.dayjsLocale` fournit les noms de mois allemands pour les formats à noms de mois (`MMMM`/`MMM`). La règle de validation suit le format `TT.MM.JJJJ`.',
			},
		},
		sourceCode: [
			{
				name: 'Template',
				code: `
					<template>
						<SyDatePicker
							v-model="selectedDate"
							label="Startdatum"
							locale="de-DE"
							input-format="DD.MM.YYYY"
							help-text="Format TT.MM.JJJJ"
							:locales="germanLocales"
							:custom-rules="rules"
						/>
					</template>`,
			},
			{
				name: 'Script',
				code: `
					<script setup lang="ts">
						import { SyDatePicker } from '@cnamts/synapse/lab'
						import de from 'dayjs/locale/de'
						import { ref } from 'vue'

						const selectedDate = ref<Date | null>(new Date(2025, 10, 11))

						const germanLocales = {
							dayjsLocale: de,
							monthSelectorLabel: 'Monat auswählen',
							yearSelectorLabel: 'Jahr auswählen',
							calendarInstructions: 'Navigieren Sie mit den Pfeiltasten, wählen Sie mit Leertaste.',
							rangeSelected: (start: string, end: string) => \`Ausgewählter Zeitraum vom \${start} bis \${end}\`,
							previousMonthBtnLabel: 'Vorheriger Monat',
							nextMonthBtnLabel: 'Nächster Monat',
							btnLabel: 'Datumsauswahl öffnen',
							headerSelectDay: 'Datum auswählen',
							todayBtnLabel: 'Heute',
							closeBtnLabel: 'Schließen',
							fieldRequired: (label?: string) => label ? \`Das Feld \${label} ist erforderlich.\` : 'Dieses Feld ist erforderlich.',
						}

						const rules = [{
							type: 'custom',
							options: {
								validate: (value: string | undefined) => /^(0[1-9]|[12]\\d|3[01])\\.(0[1-9]|1[0-2])\\.\\d{4}$/.test(value ?? ''),
								message: 'Das Format muss TT.MM.JJJJ sein (z.B. 25.12.2026).',
							},
						}]
					</script>`,
			},
		],
	},
}
