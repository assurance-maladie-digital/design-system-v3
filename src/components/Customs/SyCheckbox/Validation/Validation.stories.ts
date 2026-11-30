import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { computed, onMounted, ref } from 'vue'
import SyCheckbox from '../SyCheckbox.vue'
import SyForm from '../../SyForm/SyForm.vue'
import { VBtn, VForm } from 'vuetify/components'
import { fn } from 'storybook/test'
import { getValidationDocumentation } from '@/composables/unifyValidation/documentationValidationProps'

const validationDoc = getValidationDocumentation()

const meta: Meta<typeof SyCheckbox> = {
	title: 'Composants/Formulaires/SyCheckbox/Validation',
	component: SyCheckbox,
	decorators: [
		() => ({ template: '<div class="pa-5"><story/></div>' }),
	],
	parameters: {
		design: { url: 'https://www.figma.com/design/m2tWjSODYdgi5POFx0cmJr/Synapse?node-id=22777-56125' },
		layout: 'fullscreen',
		docs: {
			description: {
				component: 'Stories démontrant les différents cas de validation de SyCheckbox (système unifié). Pour une case unique, « required » signifie que la case doit être cochée.',
			},
		},
	},
	argTypes: {
		...validationDoc,
		label: { control: 'text', description: 'Label de la case' },
	},
	args: {
		label: 'J\'accepte les conditions générales',
		required: true,
	},
}

export default meta
type Story = StoryObj<typeof SyCheckbox>

/**
 * Champ requis : la case doit être cochée, sinon une erreur s'affiche à la validation.
 */
export const WithError: Story = {
	parameters: {
		sourceCode: [
			{
				name: 'Template',
				code: `
<template>
	<SyCheckbox
		ref="checkboxRef"
		v-model="accepted"
		label="J'accepte les conditions générales"
		required
	/>
</template>`,
			},
			{
				name: 'Script',
				code: `<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { SyCheckbox } from '@cnamts/synapse'

const accepted = ref(false)
const checkboxRef = ref<InstanceType<typeof SyCheckbox> | null>(null)

// Affiche l'état dès le chargement
onMounted(() => checkboxRef.value?.validateOnSubmit())
</script>`,
			},
		],
	},
	render: args => ({
		components: { SyCheckbox },
		setup() {
			const accepted = ref(false)
			const checkboxRef = ref<{ validateOnSubmit: () => Promise<boolean> } | null>(null)
			onMounted(() => checkboxRef.value?.validateOnSubmit())
			return { args, accepted, checkboxRef }
		},
		template: `<SyCheckbox ref="checkboxRef" v-model="accepted" v-bind="args" />`,
	}),
}

/**
 * Avertissement (customWarningRules) : non bloquant.
 */
export const WithWarning: Story = {
	args: {
		required: false,
		customWarningRules: [{
			type: 'custom',
			options: {
				validate: (value: unknown) => value === true,
				warningMessage: 'Il est recommandé de cocher cette case.',
			},
		}],
	},
	parameters: {
		sourceCode: [
			{
				name: 'Template',
				code: `
<template>
	<SyCheckbox
		ref="checkboxRef"
		v-model="accepted"
		label="J'accepte les conditions générales"
		:custom-warning-rules="warningRules"
	/>
</template>`,
			},
			{
				name: 'Script',
				code: `<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { SyCheckbox } from '@cnamts/synapse'

const accepted = ref(false)
const checkboxRef = ref<InstanceType<typeof SyCheckbox> | null>(null)

const warningRules = [{
	type: 'custom',
	options: {
		validate: (value: unknown) => value === true,
		warningMessage: 'Il est recommandé de cocher cette case.',
	},
}]

// Affiche l'état dès le chargement
onMounted(() => checkboxRef.value?.validateOnSubmit())
</script>`,
			},
		],
	},
	render: args => ({
		components: { SyCheckbox },
		setup() {
			const accepted = ref(false)
			const checkboxRef = ref<{ validateOnSubmit: () => Promise<boolean> } | null>(null)
			onMounted(() => checkboxRef.value?.validateOnSubmit())
			return { args, accepted, checkboxRef }
		},
		template: `<SyCheckbox ref="checkboxRef" v-model="accepted" v-bind="args" />`,
	}),
}

/**
 * Message de succès (customSuccessRules + showSuccessMessages).
 */
export const WithSuccess: Story = {
	args: {
		required: false,
		showSuccessMessages: true,
		customSuccessRules: [{
			type: 'custom',
			options: {
				validate: (value: unknown) => value === true,
				successMessage: 'Merci d\'avoir accepté.',
			},
		}],
	},
	parameters: {
		sourceCode: [
			{
				name: 'Template',
				code: `
<template>
	<SyCheckbox
		ref="checkboxRef"
		v-model="accepted"
		label="J'accepte les conditions générales"
		:custom-success-rules="successRules"
		show-success-messages
	/>
</template>`,
			},
			{
				name: 'Script',
				code: `<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { SyCheckbox } from '@cnamts/synapse'

const accepted = ref(true)
const checkboxRef = ref<InstanceType<typeof SyCheckbox> | null>(null)

const successRules = [{
	type: 'custom',
	options: {
		validate: (value: unknown) => value === true,
		successMessage: 'Merci d\\'avoir accepté.',
	},
}]

// Affiche l'état dès le chargement
onMounted(() => checkboxRef.value?.validateOnSubmit())
</script>`,
			},
		],
	},
	render: args => ({
		components: { SyCheckbox },
		setup() {
			const accepted = ref(true)
			const checkboxRef = ref<{ validateOnSubmit: () => Promise<boolean> } | null>(null)
			onMounted(() => checkboxRef.value?.validateOnSubmit())
			return { args, accepted, checkboxRef }
		},
		template: `<SyCheckbox ref="checkboxRef" v-model="accepted" v-bind="args" />`,
	}),
}

/**
 * Règle personnalisée (customRules) avec validation **contextuelle** : ici la case ne peut être
 * cochée que si un prérequis est validé. C'est un vrai cas d'usage de `customRules`, distinct de
 * `required` (qui se contente d'exiger que la case soit cochée).
 */
export const WithCustomRules: Story = {
	args: {
		'label': 'J\'accepte (uniquement si le prérequis est validé)',
		'required': false,
		'isValidateOnBlur': false,
		'onUpdate:modelValue': fn(),
	},
	argTypes: {
		customRules: {
			...validationDoc.customRules,
			control: { disable: true },
			description: `${validationDoc.customRules.description} Dans cette démo, les règles sont recalculées à chaque changement du prérequis : le control est désactivé pour ne pas les remplacer.`,
		},
		modelValue: {
			control: { disable: true },
			description: 'Piloté par le `v-model` de la démo : cochez la case directement.',
		},
		useVuetifyValidation: {
			...validationDoc.useVuetifyValidation,
			control: { disable: true },
			description: `${validationDoc.useVuetifyValidation.description} Désactivé dans cette démo : en mode Vuetify, les \`customRules\` ne s'appliquent pas et la règle du prérequis serait ignorée.`,
		},
	},
	parameters: {
		docs: {
			description: {
				story: 'La règle dépend d\'un état externe (le prérequis). Cocher la case sans valider le prérequis déclenche une erreur. Cocher ensuite le prérequis retire immédiatement l\'erreur, le décocher la fait réapparaître : les règles sont recalculées à chaque changement du prérequis, ce qui relance la validation de la case. Les controls `customRules`, `modelValue` et `useVuetifyValidation` sont désactivés car pilotés par la démo.',
			},
		},
		sourceCode: [
			{
				name: 'Template',
				code: `
<template>
	<div class="d-flex flex-column ga-2">
		<SyCheckbox v-model="prerequisite" label="Prérequis : j'ai lu le document" hide-details />
		<SyCheckbox
			v-model="accepted"
			label="J'accepte (uniquement si le prérequis est validé)"
			:custom-rules="customRules"
			:is-validate-on-blur="false"
		/>
	</div>
</template>`,
			},
			{
				name: 'Script',
				code: `<script setup lang="ts">
import { computed, ref } from 'vue'
import { SyCheckbox } from '@cnamts/synapse'

const prerequisite = ref(false)
const accepted = ref(false)

const customRules = computed(() => {
	// Lu dans le corps du computed : les règles sont recréées (et la validation
	// relancée) à chaque changement du prérequis.
	const prerequisiteChecked = prerequisite.value
	return [{
		type: 'custom',
		options: {
			// Valide tant que la case n'est pas cochée, ou que le prérequis est rempli
			validate: (value: unknown) => value !== true || prerequisiteChecked,
			message: 'Vous devez d\\'abord valider le prérequis avant de cocher cette case.',
		},
	}]
})
</script>`,
			},
		],
	},
	render: args => ({
		components: { SyCheckbox },
		setup() {
			const prerequisite = ref(false)
			const accepted = ref(false)

			const customRules = computed(() => {
				// Lu dans le corps du computed : les règles sont recréées (et la validation
				// relancée) à chaque changement du prérequis.
				const prerequisiteChecked = prerequisite.value
				return [{
					type: 'custom',
					options: {
						validate: (value: unknown) => value !== true || prerequisiteChecked,
						message: 'Vous devez d\'abord valider le prérequis avant de cocher cette case.',
					},
				}]
			})

			return { args, prerequisite, accepted, customRules }
		},
		template: `
			<div class="d-flex flex-column ga-2">
				<SyCheckbox v-model="prerequisite" label="Prérequis : j'ai lu le document" hide-details />
				<SyCheckbox
					v-bind="args"
					v-model="accepted"
					:custom-rules="customRules"
				/>
			</div>
		`,
	}),
}

/**
 * Messages externes : l'état d'erreur est piloté par la prop errorMessages.
 */
export const ExternalMessages: Story = {
	args: {
		required: false,
		hasError: true,
		errorMessages: ['Cette case est invalide (message externe).'],
	},
	parameters: {
		sourceCode: [
			{
				name: 'Template',
				code: `
<template>
	<SyCheckbox
		v-model="accepted"
		label="J'accepte les conditions générales"
		:has-error="true"
		:error-messages="errorMessages"
	/>
</template>`,
			},
			{
				name: 'Script',
				code: `<script setup lang="ts">
import { ref } from 'vue'
import { SyCheckbox } from '@cnamts/synapse'

const accepted = ref(false)
const errorMessages = ['Cette case est invalide (message externe).']
</script>`,
			},
		],
	},
	render: args => ({
		components: { SyCheckbox },
		setup() {
			const accepted = ref(false)
			return { args, accepted }
		},
		template: `<SyCheckbox v-model="accepted" v-bind="args" />`,
	}),
}

/**
 * Avec `disableErrorHandling: true`, les règles sont ignorées visuellement : aucune erreur ne
 * s'affiche même si la case requise reste décochée (utile quand la validation est pilotée ailleurs).
 */
export const DisableErrorHandling: Story = {
	args: {
		required: true,
		disableErrorHandling: true,
	},
	parameters: {
		sourceCode: [
			{
				name: 'Template',
				code: `
<template>
	<SyCheckbox
		ref="checkboxRef"
		v-model="accepted"
		label="J'accepte les conditions générales"
		required
		disable-error-handling
	/>
</template>`,
			},
			{
				name: 'Script',
				code: `<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { SyCheckbox } from '@cnamts/synapse'

const accepted = ref(false)
const checkboxRef = ref<InstanceType<typeof SyCheckbox> | null>(null)

// Même en déclenchant la validation, aucune erreur ne s'affiche
onMounted(() => checkboxRef.value?.validateOnSubmit())
</script>`,
			},
		],
	},
	render: args => ({
		components: { SyCheckbox },
		setup() {
			const accepted = ref(false)
			const checkboxRef = ref<{ validateOnSubmit: () => Promise<boolean> } | null>(null)
			onMounted(() => checkboxRef.value?.validateOnSubmit())
			return { args, accepted, checkboxRef }
		},
		template: `<SyCheckbox ref="checkboxRef" v-model="accepted" v-bind="args" />`,
	}),
}

/**
 * Intégration avec SyForm : la case s'enregistre automatiquement (useValidatable)
 * et est validée à la soumission du formulaire.
 */
export const SyFormValidation: Story = {
	parameters: {
		docs: {
			description: {
				story: 'Il faut privilégier l\'utilisation de `SyForm`, qui valide automatiquement les composants enregistrés via `useValidatable`.',
			},
		},
		sourceCode: [
			{
				name: 'Template',
				code: `
<template>
	<SyForm @submit="onSubmit">
		<SyCheckbox v-model="accepted" label="J'accepte les conditions générales" required />
		<VBtn type="submit" color="primary" class="mt-4">Valider</VBtn>
	</SyForm>
</template>`,
			},
			{
				name: 'Script',
				code: `<script setup lang="ts">
import { ref } from 'vue'
import { SyCheckbox, SyForm } from '@cnamts/synapse'
import { VBtn } from 'vuetify/components'

const accepted = ref(false)

function onSubmit(e: { isValid: boolean }) {
	alert(e.isValid ? 'Formulaire valide !' : 'Veuillez cocher la case.')
}
</script>`,
			},
		],
	},
	render: args => ({
		components: { SyCheckbox, SyForm, VBtn },
		setup() {
			const accepted = ref(false)
			function onSubmit(e: { isValid: boolean }) {
				alert(e.isValid ? 'Formulaire valide !' : 'Veuillez cocher la case.')
			}
			return { args, accepted, onSubmit }
		},
		template: `
			<SyForm @submit="onSubmit">
				<SyCheckbox v-model="accepted" v-bind="args" />
				<VBtn type="submit" color="primary" class="mt-4">Valider</VBtn>
			</SyForm>
		`,
	}),
}

/**
 * Intégration avec un VForm Vuetify natif : la validation est déclenchée manuellement via la ref
 * du composant (`validateOnSubmit`). Il est toutefois recommandé d'utiliser `SyForm` pour
 * l'intégration automatique.
 */
export const VFormValidation: Story = {
	parameters: {
		docs: {
			description: {
				story: 'Avec un `VForm` natif, la case n\'est pas auto-enregistrée : on appelle `validateOnSubmit()` via une ref. Préférez `SyForm` (cf. story SyFormValidation).',
			},
		},
		sourceCode: [
			{
				name: 'Template',
				code: `
<template>
	<VForm @submit.prevent="handleSubmit">
		<SyCheckbox
			ref="checkboxRef"
			v-model="accepted"
			label="J'accepte les conditions générales"
			required
		/>
		<VBtn type="submit" color="primary" class="mt-4">Valider</VBtn>
	</VForm>
</template>`,
			},
			{
				name: 'Script',
				code: `<script setup lang="ts">
import { ref } from 'vue'
import { SyCheckbox } from '@cnamts/synapse'
import { VBtn, VForm } from 'vuetify/components'

const accepted = ref(false)
const checkboxRef = ref<InstanceType<typeof SyCheckbox> | null>(null)

async function handleSubmit() {
	const isValid = await checkboxRef.value?.validateOnSubmit()
	alert(isValid ? 'Formulaire valide !' : 'Veuillez cocher la case.')
}
</script>`,
			},
		],
	},
	render: args => ({
		components: { SyCheckbox, VForm, VBtn },
		setup() {
			const accepted = ref(false)
			const checkboxRef = ref<{ validateOnSubmit: () => Promise<boolean> } | null>(null)

			async function handleSubmit() {
				const isValid = await checkboxRef.value?.validateOnSubmit()
				alert(isValid ? 'Formulaire valide !' : 'Veuillez cocher la case.')
			}

			return { args, accepted, checkboxRef, handleSubmit }
		},
		template: `
			<VForm @submit.prevent="handleSubmit">
				<SyCheckbox ref="checkboxRef" v-model="accepted" v-bind="args" />
				<VBtn type="submit" color="primary" class="mt-4">Valider</VBtn>
			</VForm>
		`,
	}),
}

/**
 * Mode de validation natif Vuetify (`useVuetifyValidation`) intégré à `SyForm`.
 * Les règles sont de simples fonctions `(value) => true | 'message'`, comme la prop `rules` de Vuetify.
 */
export const SyFormVuetifyValidation: Story = {
	parameters: {
		docs: {
			description: {
				story: 'Avec `use-vuetify-validation`, la case délègue sa validation à Vuetify via la prop `rules` (fonctions natives), tout en restant intégrée à `SyForm`.',
			},
		},
		sourceCode: [
			{
				name: 'Template',
				code: `<template>
	<SyForm @submit="handleSubmit">
		<SyCheckbox
			v-model="accepted"
			label="J'accepte les conditions générales"
			:use-vuetify-validation="true"
			:rules="vuetifyRules"
		/>
		<VBtn type="submit" color="primary" class="mt-4">Valider</VBtn>
	</SyForm>
</template>`,
			},
			{
				name: 'Script',
				code: `<script setup lang="ts">
import { ref } from 'vue'
import { SyCheckbox, SyForm } from '@cnamts/synapse'
import { VBtn } from 'vuetify/components'

const accepted = ref(false)

const vuetifyRules = [
	(value: boolean | null) => value === true || 'Vous devez cocher cette case.',
]

function handleSubmit(e: { isValid: boolean }) {
	alert(e.isValid ? 'Formulaire valide !' : 'Veuillez cocher la case.')
}
</script>`,
			},
		],
	},
	render: args => ({
		components: { SyCheckbox, SyForm, VBtn },
		setup() {
			const accepted = ref(false)

			const vuetifyRules = [
				(value: boolean | null) => value === true || 'Vous devez cocher cette case.',
			]

			function handleSubmit(e: { isValid: boolean }) {
				alert(e.isValid ? 'Formulaire valide !' : 'Veuillez cocher la case.')
			}

			return { args, accepted, vuetifyRules, handleSubmit }
		},
		template: `
			<SyForm @submit="handleSubmit">
				<SyCheckbox
					v-bind="args"
					v-model="accepted"
					:use-vuetify-validation="true"
					:rules="vuetifyRules"
				/>
				<VBtn type="submit" color="primary" class="mt-4">Valider</VBtn>
			</SyForm>
		`,
	}),
}

/**
 * Mode de validation natif Vuetify (`useVuetifyValidation`) dans un `VForm` Vuetify.
 */
export const VFormVuetifyValidation: Story = {
	parameters: {
		docs: {
			description: {
				story: 'Validation déléguée à Vuetify (`use-vuetify-validation` + `rules`) dans un `VForm` natif.',
			},
		},
		sourceCode: [
			{
				name: 'Template',
				code: `<template>
	<VForm @submit.prevent="handleSubmit">
		<SyCheckbox
			v-model="accepted"
			label="J'accepte les conditions générales"
			:use-vuetify-validation="true"
			:rules="vuetifyRules"
		/>
		<VBtn type="submit" color="primary" class="mt-4">Valider</VBtn>
	</VForm>
</template>`,
			},
			{
				name: 'Script',
				code: `<script setup lang="ts">
import { ref } from 'vue'
import { SyCheckbox } from '@cnamts/synapse'
import { VBtn, VForm } from 'vuetify/components'

const accepted = ref(false)

const vuetifyRules = [
	(value: boolean | null) => value === true || 'Vous devez cocher cette case.',
]

async function handleSubmit(e: Promise<{ valid: boolean }>) {
	const { valid } = await e
	alert(valid ? 'Formulaire valide !' : 'Veuillez cocher la case.')
}
</script>`,
			},
		],
	},
	render: args => ({
		components: { SyCheckbox, VForm, VBtn },
		setup() {
			const accepted = ref(false)

			const vuetifyRules = [
				(value: boolean | null) => value === true || 'Vous devez cocher cette case.',
			]

			async function handleSubmit(e: Promise<{ valid: boolean }>) {
				const { valid } = await e
				alert(valid ? 'Formulaire valide !' : 'Veuillez cocher la case.')
			}

			return { args, accepted, vuetifyRules, handleSubmit }
		},
		template: `
			<VForm @submit.prevent="handleSubmit">
				<SyCheckbox
					v-bind="args"
					v-model="accepted"
					:use-vuetify-validation="true"
					:rules="vuetifyRules"
				/>
				<VBtn type="submit" color="primary" class="mt-4">Valider</VBtn>
			</VForm>
		`,
	}),
}
