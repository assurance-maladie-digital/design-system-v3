import type { Meta, StoryObj } from '@storybook/vue3-vite'
import DatePicker from '@/components/DatePicker/CalendarMode/DatePicker.vue'
import { ref } from 'vue'
import { fn } from 'storybook/test'

const meta: Meta<typeof DatePicker> = {
	title: 'Composants/Formulaires/DatePicker/DateInput/GestionDesFormats',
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
	},
	args: {
		'onUpdate:modelValue': fn(),
	},
}

export default meta

type Story = StoryObj<typeof meta>

export const EuropeanFormat: Story = {
	parameters: {
		sourceCode: [
			{
				name: 'Template',
				code: `
				<template>
					<div style="padding: 20px;">
						<h4 class="mb-4">Format européen avec règles de base (format de date valide) :</h4>
						<DatePicker
							v-model="date"
							v-bind="args"
						/>
						<div style="margin-top: 10px; font-family: monospace; color: #666;">
							Valeur (dateFormatReturn: 'YYYY/MM/DD') : {{ date }}
						</div>
					</div>
				</template>
				`,
			},
			{
				name: 'Script',
				code: `
				<script setup lang="ts">
					import { ref } from 'vue'
					import { DatePicker } from '@cnamts/synapse'

					const date = ref<string | null>(null)
					const args = {
						noCalendar: true,
						format: 'DD/MM/YYYY',
						dateFormatReturn: 'YYYY/MM/DD',
						placeholder: 'JJ/MM/AAAA',
						label: 'Date de la consultation',
						helpText: 'Format attendu : jour en 2 chiffres / mois en 2 chiffres / année en 4 chiffres',
						required: true,
						noIcon: true,
					}
				</script>
				`,
			},
		],
	},
	args: {
		'noCalendar': true,
		'format': 'DD/MM/YYYY',
		'dateFormatReturn': 'YYYY/MM/DD',
		'placeholder': 'JJ/MM/AAAA',
		'label': 'Date de la consultation',
		'helpText': 'Format attendu : jour en 2 chiffres / mois en 2 chiffres / année en 4 chiffres',
		'required': true,
		'noIcon': true,
		'onUpdate:modelValue': fn(),
		'onFocus': fn(),
		'onBlur': fn(),
	},
	render(args) {
		const date = ref<string | null>(null)
		return {
			components: { DatePicker },
			setup() {
				return { args, date }
			},
			template: `
				<div style="padding: 20px;">
					<h4 class="mb-4">Format européen avec règles de base (format de date valide) :</h4>
					<DatePicker
						v-model="date"
						v-bind="args"
					/>
					<div style="margin-top: 10px; font-family: monospace; color: #666;">
						Valeur (dateFormatReturn: 'YYYY/MM/DD') : {{ date }}
					</div>
				</div>
			`,
		}
	},
}

export const AutoClampFeature: Story = {
	parameters: {
		controls: { exclude: ['modelValue', 'format', 'label', 'placeholder', 'dateFormatReturn', 'displayRange'] },
		sourceCode: [
			{
				name: 'Template',
				code: `
        <template>
          <div class="d-flex flex-column">
            <h3>Démonstration de l'auto clamp dans DateTextInput</h3>
            
            <h4 class="mt-4">Format JJ/MM/AAAA (séparateur /)</h4>
            <DatePicker
              v-model="dateSlash"
              placeholder="JJ/MM/AAAA"
              label="Date de la consultation" help-text="Format attendu : jour en 2 chiffres / mois en 2 chiffres / année en 4 chiffres"
              format="DD/MM/YYYY"
              noCalendar
              autoClamp
            />
            
            <h4 class="mt-4">Format JJ-MM-AAAA (séparateur -)</h4>
            <DatePicker
              v-model="dateDash"
              placeholder="JJ-MM-AAAA"
              label="Date de naissance" help-text="Format attendu : jour en 2 chiffres / mois en 2 chiffres / année en 4 chiffres"
              format="DD-MM-YYYY"
              noCalendar
              autoClamp

            />
            
            <h4 class="mt-4">Format YYYY.MM.DD (séparateur .)</h4>
            <DatePicker
              v-model="dateDot"
              placeholder="AAAA.MM.JJ"
              label="Date de l'ordonnance" help-text="Format attendu : année en 4 chiffres / mois en 2 chiffres / jour en 2 chiffres"
              format="YYYY.MM.DD"
              noCalendar
              autoClamp
            />
            
            <h4 class="mt-4">Mode plage de dates (séparateur /)</h4>
            <DatePicker
              v-model="dateRange"
              placeholder="JJ/MM/AAAA - JJ/MM/AAAA"
              label="Période d'hospitalisation" help-text="Format attendu : date de début puis date de fin, chacune avec jour en 2 chiffres / mois en 2 chiffres / année en 4 chiffres, séparées par un tiret"
              format="DD/MM/YYYY"
              displayRange
              noCalendar
              autoClamp
            />
          </div>
        </template>
        `,
			},
			{
				name: 'Script',
				code: `
        <script setup lang="ts">
          import { ref } from 'vue'
          import { DatePicker } from '@cnamts/synapse'
          
          const dateSlash = ref('')
          const dateDash = ref('')
          const dateDot = ref('')
          const dateRange = ref('')
        </script>
        `,
			},
		],
	},
	args: {
		noCalendar: true,
		autoClamp: true,
		required: false,
		noIcon: false,
	},
	render: (args) => {
		return {
			components: { DatePicker },
			setup() {
				const dateSlash = ref('')
				const dateDash = ref('')
				const dateDot = ref('')
				const dateRange = ref('')
				return { args, dateSlash, dateDash, dateDot, dateRange }
			},
			template: `
        <div class="d-flex flex-column pa-4">
          <h3>Démonstration de l'auto clamp dans DateTextInput</h3>
          <div class="mb-4 mt-2">Saisissez uniquement des chiffres - les séparateurs seront ajoutés automatiquement selon le format défini</div>
          
          <h4 class="mb-2">Format JJ/MM/AAAA (séparateur /)</h4>
          <DatePicker
            v-bind="args"
            v-model="dateSlash"
            placeholder="JJ/MM/AAAA"
            label="Date de la consultation" help-text="Format attendu : jour en 2 chiffres / mois en 2 chiffres / année en 4 chiffres"
            format="DD/MM/YYYY"
          />
          <div class="caption mb-4">Valeur actuelle: {{ dateSlash || 'aucune date saisie' }}</div>
          
          <h4 class="mb-2">Format JJ-MM-AAAA (séparateur -)</h4>
          <DatePicker
            v-bind="args"
            v-model="dateDash"
            placeholder="JJ-MM-AAAA"
            label="Date de naissance" help-text="Format attendu : jour en 2 chiffres / mois en 2 chiffres / année en 4 chiffres"
            format="DD-MM-YYYY"
          />
          <div class="caption mb-4">Valeur actuelle: {{ dateDash || 'aucune date saisie' }}</div>
          
          <h4 class="mb-2">Format AAAA.MM.JJ (séparateur .)</h4>
          <DatePicker
            v-bind="args"
            v-model="dateDot"
            placeholder="AAAA.MM.JJ"
            label="Date de l'ordonnance" help-text="Format attendu : année en 4 chiffres / mois en 2 chiffres / jour en 2 chiffres"
            format="YYYY.MM.DD"
          />
          <div class="caption mb-4">Valeur actuelle: {{ dateDot || 'aucune date saisie' }}</div>
          
          <h4 class="mb-2">Mode plage de dates (séparateur /)</h4>
          <DatePicker
            v-bind="args"
            v-model="dateRange"
            placeholder="JJ/MM/AAAA - JJ/MM/AAAA"
            label="Période d'hospitalisation" help-text="Format attendu : date de début puis date de fin, chacune avec jour en 2 chiffres / mois en 2 chiffres / année en 4 chiffres, séparées par un tiret"
            format="DD/MM/YYYY"
            display-range
          />
          <div class="caption mb-4">Valeur actuelle: {{ dateRange || 'aucune plage saisie' }}</div>
        </div>
      `,
		}
	},
}

export const DifferentFormats: Story = {
	parameters: {
		controls: { exclude: ['modelValue', 'format', 'label', 'placeholder', 'dateFormatReturn'] },
		sourceCode: [
			{
				name: 'Template',
				code: `
				<template>
					<div class="d-flex flex-column gap-4">
						<DatePicker
							v-model="value1"
							placeholder="JJ/MM/AAAA"
							label="Date de la consultation" help-text="Format attendu : jour en 2 chiffres / mois en 2 chiffres / année en 4 chiffres"
							format="DD/MM/YYYY"
							no-calendar
						/>
						<DatePicker
							v-model="value2"
							placeholder="MM/JJ/AAAA"
							label="Date de l'examen" help-text="Format attendu : mois en 2 chiffres / jour en 2 chiffres / année en 4 chiffres"
							format="MM/DD/YYYY"
							no-calendar
						/>
						<DatePicker
							v-model="value3"
							placeholder="AAAA-MM-JJ"
							label="Date de la prescription" help-text="Format attendu : année en 4 chiffres / mois en 2 chiffres / jour en 2 chiffres"
							format="YYYY-MM-DD"
							no-calendar
						/>
						<DatePicker
							v-model="value4"
							placeholder="JJ-MM-AA"
							label="Date de délivrance" help-text="Format attendu : jour en 2 chiffres / mois en 2 chiffres / année en 2 chiffres"
							format="DD-MM-YY"
							no-calendar
						/>
						<DatePicker
							v-model="value5"
							placeholder="JJ.MM.AAAA"
							label="Date de sortie" help-text="Format attendu : jour en 2 chiffres / mois en 2 chiffres / année en 4 chiffres"
							format="DD.MM.YYYY"
							no-calendar
						/>
					</div>
				</template>
				`,
			},
			{
				name: 'Script',
				code: `
				<script setup lang="ts">
					import { ref } from 'vue'
					import { DatePicker } from '@cnamts/synapse'
					
				const value1 = ref('24/12/2025')
				const value2 = ref('12/24/2025')
				const value3 = ref('2025-12-24')
				const value4 = ref('24-12-25')
				const value5 = ref('24.12.2025')
				</script>
				`,
			},
		],
	},
	args: {
		noCalendar: true,
		required: false,
		noIcon: false,
	},
	render: (args) => {
		return {
			components: { DatePicker: DatePicker },
			setup() {
				const value1 = ref('24/12/2025')
				const value2 = ref('12/24/2025')
				const value3 = ref('2025-12-24')
				const value4 = ref('24-12-25')
				const value5 = ref('24.12.2025')
				return { args, value1, value2, value3, value4, value5 }
			},
			template: `
              <div class="d-flex flex-column gap-4 pa-4">
                <DatePicker
                    v-bind="args"
                    v-model="value1"
                    placeholder="JJ/MM/AAAA"
					label="Date de la consultation" help-text="Format attendu : jour en 2 chiffres / mois en 2 chiffres / année en 4 chiffres"
                    format="DD/MM/YYYY"
                    class="py-4"
                />
                <DatePicker
                    v-bind="args"
                    v-model="value2"
                    placeholder="MM/JJ/AAAA"
					label="Date de l'examen" help-text="Format attendu : mois en 2 chiffres / jour en 2 chiffres / année en 4 chiffres"
                    format="MM/DD/YYYY"
					class="py-4"
                />
                <DatePicker
                    v-bind="args"
                    v-model="value3"
                    placeholder="AAAA-MM-JJ"
					label="Date de la prescription" help-text="Format attendu : année en 4 chiffres / mois en 2 chiffres / jour en 2 chiffres"
                    format="YYYY-MM-DD"
					class="py-4"
                />
                <DatePicker
                    v-bind="args"
                    v-model="value4"
                    placeholder="JJ-MM-AA"
					label="Date de délivrance" help-text="Format attendu : jour en 2 chiffres / mois en 2 chiffres / année en 2 chiffres"
                    format="DD-MM-YY"
					class="py-4"
                />
                <DatePicker
                    v-bind="args"
                    v-model="value5"
                    placeholder="JJ.MM.AAAA"
					label="Date de sortie" help-text="Format attendu : jour en 2 chiffres / mois en 2 chiffres / année en 4 chiffres"
                    format="DD.MM.YYYY"
					class="py-4"
                />
              </div>
            `,
		}
	},
}
