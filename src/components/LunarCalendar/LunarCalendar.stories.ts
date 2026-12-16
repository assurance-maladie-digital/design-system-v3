import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { onMounted, ref, watch } from 'vue'
import LunarCalendar from './LunarCalendar.vue'
import { getValidationDocumentation } from '@/composables/unifyValidation/documentationValidationProps'
import { createInfoNoticeDecorator } from '@/stories/InfoNotice/InfoNotice'

const meta = {
	title: 'Composants/Formulaires/LunarCalendar',
	component: LunarCalendar,
	decorators: [
		() => ({
			template: '<div style="padding: 20px;"><story/></div>',
		}),
	],
	parameters: {
		design: null, // pas de maquette Figma pour ce composant
		layout: 'fullscreen',
	},
	argTypes: {
		...getValidationDocumentation('date'),
		locales: {
			description: 'Surcharge des chaînes affichées à l\'utilisateur (messages de validation). Les valeurs par défaut sont définies dans le fichier `locales.ts` du composant. La prop accepte un objet partiel : seules les clés renseignées surchargent les valeurs par défaut, le reste est conservé.',
			control: 'object',
			table: {
				type: { summary: 'object', detail: `{
	invalidDate: string,
	yearBetween: (min: number | string, max: number | string) => string,
	yearMin: (min: number | string) => string,
	yearMax: (max: number | string) => string,
	requiredField: (label: string) => string,
}` },
				category: 'props',
			},
		},
		modelValue: {
			description: 'La valeur du calendrier lunaire au format JJ/MM/AAAA',
			control: { type: 'text' },
			table: {
				type: { summary: 'string' },
				category: 'props',
			},
		},
		minYear: {
			description: 'Année minimale autorisée',
			control: { type: 'number' },
		},
		maxYear: {
			description: 'Année maximale autorisée',
			control: { type: 'number' },
		},
		placeholder: {
			description: 'Texte affiché lorsque le champ est vide',
			control: { type: 'text' },
		},
		isClearable: {
			description: 'Indique si le champ peut être effacé',
			control: { type: 'boolean' },
		},
		displayPrependIcon: {
			description: 'Affiche une icône calendrier au début du champ',
			control: { type: 'boolean' },
		},
		displayAppendIcon: {
			description: 'Affiche une icône calendrier à la fin du champ',
			control: { type: 'boolean' },
		},
		helpText: {
			description: 'Texte d\'aide affiché sous le champ',
			control: { type: 'text' },
		},
		noIcon: {
			description: 'Désactive les icônes du champ',
			control: { type: 'boolean' },
		},
		displayAsterisk: {
			description: 'Affiche l\'astérisque pour les champs requis',
			control: { type: 'boolean' },
		},
		variantStyle: {
			description: 'Style visuel du champ',
			control: { type: 'select' },
			options: ['outlined', 'plain', 'underlined', 'filled', 'solo', 'solo-inverted', 'solo-filled'],
		},
		color: {
			description: 'Couleur du champ',
			control: { type: 'select' },
			options: ['primary', 'secondary', 'success', 'info', 'warning', 'error'],
		},
		density: {
			description: 'Densité du champ',
			control: { type: 'select' },
			options: ['default', 'comfortable', 'compact'],
		},
		loading: {
			description: 'État de chargement du champ',
			control: { type: 'boolean' },
		},
		hint: {
			description: 'Indice affiché sous le champ',
			control: { type: 'text' },
		},
		bgColor: {
			description: 'Couleur de fond du champ',
			control: { type: 'text' },
		},
		counter: {
			description: 'Compteur de caractères. Accepte un booléen (activer/désactiver), un nombre (longueur maximale) ou une chaîne (texte du compteur). Le control ne permet de tester que le booléen.',
			control: { type: 'boolean' },
			table: {
				type: { summary: 'string | number | boolean' },
				category: 'props',
			},
		},
	},
	args: {
		label: 'Date de naissance',
		modelValue: '',
		required: false,
		readonly: false,
		disabled: false,
		isValidateOnBlur: true,
	},
} satisfies Meta<typeof LunarCalendar>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
	parameters: {
		sourceCode: [
			{
				name: 'Template',
				code: `<template>
	<LunarCalendar
		label="Date de naissance"
		v-model="dateValue"
	/>
</template>`,
			},
			{
				name: 'Script',
				code: `<script setup lang="ts">
import { ref } from 'vue'
import { LunarCalendar } from '@cnamts/synapse'

const dateValue = ref('')
</script>`,
			},
		],
	},
	args: {
		modelValue: '',
	},
	render: (args) => {
		return {
			components: { LunarCalendar },
			setup() {
				const value = ref(args.modelValue)
				watch(() => args.modelValue, (newValue) => {
					value.value = newValue
				})
				return { args, value }
			},
			template: `
				<div class="d-flex flex-wrap align-center">
					<LunarCalendar v-bind="args" v-model="value" />
				</div>
			`,
		}
	},
}

export const Required: Story = {
	parameters: {
		sourceCode: [
			{
				name: 'Template',
				code: `<template>
	<LunarCalendar
		label="Date de naissance"
		v-model="dateValue"
		required
	/>
</template>`,
			},
			{
				name: 'Script',
				code: `<script setup lang="ts">
import { ref } from 'vue'
import { LunarCalendar } from '@cnamts/synapse'

const dateValue = ref('')
</script>`,
			},
		],
	},
	args: {
		modelValue: '',
		required: true,
	},
	render: (args) => {
		return {
			components: { LunarCalendar },
			setup() {
				const value = ref(args.modelValue)
				watch(() => args.modelValue, (newValue) => {
					value.value = newValue
				})
				return { args, value }
			},
			template: `
				<div class="d-flex flex-wrap align-center">
					<LunarCalendar v-bind="args" v-model="value" />
				</div>
			`,
		}
	},
}

export const DisplayAsterisk: Story = {
	parameters: {
		sourceCode: [
			{
				name: 'Template',
				code: `<template>
	<LunarCalendar
		label="Date de naissance"
		v-model="dateValue"
		required
		display-asterisk
	/>
</template>`,
			},
			{
				name: 'Script',
				code: `<script setup lang="ts">
import { ref } from 'vue'
import { LunarCalendar } from '@cnamts/synapse'

const dateValue = ref('')
</script>`,
			},
		],
	},
	args: {
		modelValue: '',
		required: true,
		displayAsterisk: true,
	},
	render: (args) => {
		return {
			components: { LunarCalendar },
			setup() {
				const value = ref(args.modelValue)
				watch(() => args.modelValue, (newValue) => {
					value.value = newValue
				})
				return { args, value }
			},
			template: `
				<div class="d-flex flex-wrap align-center">
					<LunarCalendar v-bind="args" v-model="value" />
				</div>
			`,
		}
	},
}

export const WithClearable: Story = {
	parameters: {
		sourceCode: [
			{
				name: 'Template',
				code: `<template>
	<LunarCalendar
		label="Date de naissance"
		v-model="dateValue"
		placeholder="21/12/1442"
		is-clearable
	/>
</template>`,
			},
			{
				name: 'Script',
				code: `<script setup lang="ts">
import { ref } from 'vue'
import { LunarCalendar } from '@cnamts/synapse'

const dateValue = ref('12/12/1564')
</script>`,
			},
		],
	},
	args: {
		modelValue: '12/12/1564',
		placeholder: '21/12/1442',
		isClearable: true,
	},
	render: (args) => {
		return {
			components: { LunarCalendar },
			setup() {
				const value = ref(args.modelValue)
				watch(() => args.modelValue, (newValue) => {
					value.value = newValue
				})
				return { args, value }
			},
			template: `
				<div class="d-flex flex-wrap align-center">
					<LunarCalendar v-bind="args" v-model="value" />
				</div>
			`,
		}
	},
}

/**
 * Recommandation RGAA 10.4 (reflow, petits écrans) : avec un intitulé long, masquer le bouton d'effacement (`:is-clearable="false"`)
 * pour libérer de la place et fournir un `help-text` qui complète l'intitulé.
 */
export const MobileAccessibilityGuideline: Story = {
	...Default,
	decorators: [
		() => ({
			template: '<div style="max-width: 320px;"><story/></div>',
		}),
		createInfoNoticeDecorator(`
			<code>help-text</code> est lié au champ via <code>aria-describedby</code> : y répéter l'intitulé
			le ferait lire deux fois par le lecteur d'écran. Utilisez-le pour compléter l'intitulé
			(format attendu, précision), pas pour le copier.
		`),
	],
	parameters: {
		sourceCode: [
			{
				name: 'Template',
				code: `<template>
	<LunarCalendar
		v-model="dateValue"
		label="Date de naissance figurant sur votre acte de naissance"
		help-text="Format attendu : JJ/MM/AAAA"
	/>
</template>`,
			},
			{
				name: 'Script',
				code: `<script setup lang="ts">
import { ref } from 'vue'
import { LunarCalendar } from '@cnamts/synapse'

const dateValue = ref('')
</script>`,
			},
		],
	},
	args: {
		modelValue: '',
		label: 'Date de naissance figurant sur votre acte de naissance',
		helpText: 'Format attendu : JJ/MM/AAAA',
		isClearable: false,
	},
}

export const HelpText: Story = {
	parameters: {
		sourceCode: [
			{
				name: 'Template',
				code: `<template>
	<LunarCalendar
		label="Date de naissance"
		v-model="dateValue"
		help-text="Format attendu : JJ/MM/AAAA"
	/>
</template>`,
			},
			{
				name: 'Script',
				code: `<script setup lang="ts">
import { ref } from 'vue'
import { LunarCalendar } from '@cnamts/synapse'

const dateValue = ref('')
</script>`,
			},
		],
	},
	args: {
		modelValue: '',
		helpText: 'Format attendu : JJ/MM/AAAA',
	},
	render: (args) => {
		return {
			components: { LunarCalendar },
			setup() {
				const value = ref(args.modelValue)
				watch(() => args.modelValue, (newValue) => {
					value.value = newValue
				})
				return { args, value }
			},
			template: `
				<div class="d-flex flex-wrap align-center">
					<LunarCalendar v-bind="args" v-model="value" />
				</div>
			`,
		}
	},
}

export const WithLoading: Story = {
	parameters: {
		sourceCode: [
			{
				name: 'Template',
				code: `<template>
	<LunarCalendar
		label="Date de naissance"
		v-model="dateValue"
		loading
	/>
</template>`,
			},
			{
				name: 'Script',
				code: `<script setup lang="ts">
import { ref } from 'vue'
import { LunarCalendar } from '@cnamts/synapse'

const dateValue = ref('12/12/1445')
</script>`,
			},
		],
	},
	args: {
		modelValue: '12/12/1445',
		loading: true,
	},
	render: (args) => {
		return {
			components: { LunarCalendar },
			setup() {
				const value = ref(args.modelValue)
				watch(() => args.modelValue, (newValue) => {
					value.value = newValue
				})
				return { args, value }
			},
			template: `
				<div class="d-flex flex-wrap align-center">
					<LunarCalendar v-bind="args" v-model="value" />
				</div>
			`,
		}
	},
}

export const Disabled: Story = {
	parameters: {
		sourceCode: [
			{
				name: 'Template',
				code: `<template>
	<LunarCalendar
		label="Date de naissance"
		v-model="dateValue"
		disabled
	/>
</template>`,
			},
			{
				name: 'Script',
				code: `<script setup lang="ts">
import { ref } from 'vue'
import { LunarCalendar } from '@cnamts/synapse'

const dateValue = ref('12/12/1445')
</script>`,
			},
		],
	},
	args: {
		modelValue: '12/12/1445',
		disabled: true,
	},
	render: (args) => {
		return {
			components: { LunarCalendar },
			setup() {
				const value = ref(args.modelValue)
				watch(() => args.modelValue, (newValue) => {
					value.value = newValue
				})
				return { args, value }
			},
			template: `
				<div class="d-flex flex-wrap align-center">
					<LunarCalendar v-bind="args" v-model="value" />
				</div>
			`,
		}
	},
}

export const Readonly: Story = {
	parameters: {
		sourceCode: [
			{
				name: 'Template',
				code: `<template>
	<LunarCalendar
		label="Date de naissance"
		v-model="dateValue"
		readonly
	/>
</template>`,
			},
			{
				name: 'Script',
				code: `<script setup lang="ts">
import { ref } from 'vue'
import { LunarCalendar } from '@cnamts/synapse'

const dateValue = ref('12/12/1445')
</script>`,
			},
		],
	},
	args: {
		modelValue: '12/12/1445',
		readonly: true,
	},
	render: (args) => {
		return {
			components: { LunarCalendar },
			setup() {
				const value = ref(args.modelValue)
				watch(() => args.modelValue, (newValue) => {
					value.value = newValue
				})
				return { args, value }
			},
			template: `
				<div class="d-flex flex-wrap align-center">
					<LunarCalendar v-bind="args" v-model="value" />
				</div>
			`,
		}
	},
}

export const WithCustomRules: Story = {
	parameters: {
		sourceCode: [
			{
				name: 'Template',
				code: `<template>
	<LunarCalendar
		ref="fieldRef"
		label="Date de naissance"
		v-model="dateValue"
		:custom-rules="customRules"
	/>
</template>`,
			},
			{
				name: 'Script',
				code: `<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { LunarCalendar } from '@cnamts/synapse'

const dateValue = ref('12/12/1390')
const fieldRef = ref<InstanceType<typeof LunarCalendar> | null>(null)

const customRules = [
	{
		type: 'matchPattern',
		options: {
			pattern: /^\\d{2}\\/\\d{2}\\/14\\d{2}$/,
			message: "L'année doit être comprise entre 1400 et 1499.",
		},
	},
]

onMounted(() => {
	fieldRef.value?.validateOnSubmit()
})
</script>`,
			},
		],
	},
	args: {
		modelValue: '12/12/1390',
		customRules: [
			{
				type: 'matchPattern',
				options: {
					pattern: /^\d{2}\/\d{2}\/14\d{2}$/,
					message: 'L\'année doit être comprise entre 1400 et 1499.',
				},
			},
		],
	},
	render: (args) => {
		return {
			components: { LunarCalendar },
			setup() {
				const value = ref(args.modelValue)
				const fieldRef = ref<{ validateOnSubmit: () => Promise<boolean> } | null>(null)
				watch(() => args.modelValue, (newValue) => {
					value.value = newValue
				})
				onMounted(() => {
					fieldRef.value?.validateOnSubmit()
				})
				return { args, value, fieldRef }
			},
			template: `
				<div class="d-flex flex-wrap align-center">
					<LunarCalendar ref="fieldRef" v-bind="args" v-model="value" />
				</div>
			`,
		}
	},
}
