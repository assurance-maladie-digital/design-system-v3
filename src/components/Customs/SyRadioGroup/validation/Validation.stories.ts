import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { onMounted, ref } from 'vue'
import SyRadioGroup from '../SyRadioGroup.vue'
import SyForm from '../../SyForm/SyForm.vue'
import { VBtn, VForm } from 'vuetify/components'

const meta: Meta<typeof SyRadioGroup> = {
	title: 'Composants/Formulaires/SyRadioGroup/Validation',
	component: SyRadioGroup,
	parameters: {
		design: { url: 'https://www.figma.com/design/m2tWjSODYdgi5POFx0cmJr/Synapse?node-id=22777-56588' },
		docs: {
			description: {
				component: 'Stories démontrant les différents cas de validation avec SyRadioGroup.',
			},
		},
	},
	argTypes: {
		label: { control: 'text', description: 'Label du groupe' },
		options: { control: 'object', description: 'Liste des options' },
		required: { control: 'boolean', description: 'Champ requis' },
		disabled: { control: 'boolean', description: 'Désactivé' },
		readonly: { control: 'boolean', description: 'Lecture seule' },
		useVuetifyValidation: { control: 'boolean', description: 'Validation Vuetify native' },
		showSuccessMessages: { control: 'boolean', description: 'Afficher les messages de succès' },
		disableErrorHandling: { control: 'boolean', description: 'Désactiver toute la validation (erreurs, warnings, succès)' },
		customRules: { control: false },
		customWarningRules: { control: false },
		customSuccessRules: { control: false },
		rules: { control: false },
	},
	args: {
		label: 'Choisissez une option',
		options: [
			{ label: 'Option A', value: 'a' },
			{ label: 'Option B', value: 'b' },
		],
		required: true,
	},
}

export default meta
type Story = StoryObj<typeof SyRadioGroup>

/**
 * Validation avec customRules (règles personnalisées Synapse)
 * Utilise le système de validation personnalisé du design system
 */
export const WithError: Story = {
	args: {
		label: 'Sélectionnez l\'option A',
	},
	parameters: {
		docs: {
			description: {
				story: `
### Validation avec customRules
Utilise les **customRules** pour définir des règles de validation personnalisées.
L'option B, invalide, est présélectionnée et la validation est déclenchée au chargement pour afficher l'erreur.

**Caractéristiques :**
- Règles de type ValidationRule (Synapse)
- Support des messages d'erreur, warning, success
- Validation programmatique via validateOnSubmit
				`,
			},
		},
		sourceCode: [
			{
				name: 'Template',
				code: `
<template>
	<SyForm @submit="onSubmit">
		<SyRadioGroup
			ref="radioGroupRef"
			v-model="selected"
			label="Sélectionnez l'option A"
			:options="options"
			:custom-rules="customRules"
			required
		/>
		<VBtn type="submit" color="primary">Valider</VBtn>
		<p role="status" class="mt-2">{{ submitMessage }}</p>
	</SyForm>
</template>`,
			},
			{
				name: 'Script',
				code: `<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { SyRadioGroup, SyForm } from '@cnamts/synapse'
import { VBtn } from 'vuetify/components'

const selected = ref<string | null>('b')
const submitMessage = ref('')
const radioGroupRef = ref<InstanceType<typeof SyRadioGroup> | null>(null)

const options = [
	{ label: 'Option A', value: 'a' },
	{ label: 'Option B', value: 'b' },
]

const customRules = [
	{
		type: 'custom',
		options: {
			validate: (value: unknown) => value === 'a',
			message: "Vous devez sélectionner l'option A",
			fieldIdentifier: 'Option',
		},
	},
]

const onSubmit = (event: { isValid: boolean }) => {
	submitMessage.value = event.isValid ? 'Formulaire valide !' : ''
}

onMounted(() => {
	radioGroupRef.value?.validateOnSubmit()
})
</script>`,
			},
		],
	},

	render: args => ({
		components: { SyRadioGroup, SyForm, VBtn },
		setup() {
			const selected = ref<string | null>('b')
			const submitMessage = ref('')
			const radioGroupRef = ref<{ validateOnSubmit: () => Promise<boolean> } | null>(null)

			const customRules = [
				{
					type: 'custom',
					options: {
						validate: (value: unknown) => value === 'a',
						message: 'Vous devez sélectionner l\'option A',
						fieldIdentifier: 'Option',
					},
				},
			]

			const onSubmit = (event: { isValid: boolean }) => {
				submitMessage.value = event.isValid ? 'Formulaire valide !' : ''
			}

			onMounted(() => {
				radioGroupRef.value?.validateOnSubmit()
			})

			return { args, selected, radioGroupRef, customRules, onSubmit, submitMessage }
		},
		template: `
			<SyForm @submit="onSubmit">
				<SyRadioGroup
					ref="radioGroupRef"
					v-model="selected"
					v-bind="args"
					:custom-rules="customRules"
				/>
				<VBtn type="submit" class="mt-2" color="primary">Valider</VBtn>
				<p role="status" class="mt-2">{{ submitMessage }}</p>
			</SyForm>
		`,
	}),
}

/**
 * Validation avec customWarningRules (règles d'avertissement Synapse)
 * La soumission est autorisée malgré le warning
 */
export const WithWarning: Story = {
	parameters: {
		docs: {
			description: {
				story: `
### Validation avec customWarningRules
Utilise les **customWarningRules** pour afficher un avertissement non bloquant.

**Caractéristiques :**
- Le warning n'empêche pas la soumission du formulaire
- Affiché avec la couleur warning (orange)
- Utile pour des conseils ou recommandations
				`,
			},
		},
		sourceCode: [
			{
				name: 'Template',
				code: `
<template>
	<SyForm @submit="onSubmit">
		<SyRadioGroup
			ref="radioGroupRef"
			v-model="selected"
			label="Choisissez une option"
			:options="options"
			required
			:custom-warning-rules="customWarningRules"
		/>
		<VBtn type="submit" color="primary">Valider</VBtn>
		<p role="status" class="mt-2">{{ submitMessage }}</p>
	</SyForm>
</template>`,
			},
			{
				name: 'Script',
				code: `<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { SyRadioGroup, SyForm } from '@cnamts/synapse'
import { VBtn } from 'vuetify/components'

const selected = ref<string | null>('b')
const submitMessage = ref('')
const radioGroupRef = ref<InstanceType<typeof SyRadioGroup> | null>(null)

const options = [
	{ label: 'Option A', value: 'a' },
	{ label: 'Option B', value: 'b' },
]

const customWarningRules = [
	{
		type: 'custom',
		options: {
			validate: (value: unknown) => value === 'a',
			warningMessage: "L'option A est recommandée",
			fieldIdentifier: 'Option',
		},
	},
]

const onSubmit = () => {
	submitMessage.value = 'Formulaire soumis (les warnings ne bloquent pas la soumission)'
}

// Affiche l'état dès le chargement
onMounted(() => {
	radioGroupRef.value?.validateOnSubmit()
})
</script>`,
			},
		],
	},

	render: args => ({
		components: { SyRadioGroup, SyForm, VBtn },
		setup() {
			const selected = ref<string | null>('b')
			const submitMessage = ref('')
			const radioGroupRef = ref<{ validateOnSubmit: () => Promise<boolean> } | null>(null)

			const customWarningRules = [
				{
					type: 'custom',
					options: {
						validate: (value: unknown) => value === 'a',
						warningMessage: 'L\'option A est recommandée',
						fieldIdentifier: 'Option',
					},
				},
			]

			const onSubmit = () => {
				submitMessage.value = 'Formulaire soumis (les warnings ne bloquent pas la soumission)'
			}

			onMounted(() => {
				radioGroupRef.value?.validateOnSubmit()
			})

			return { args, selected, radioGroupRef, customWarningRules, onSubmit, submitMessage }
		},
		template: `
			<SyForm @submit="onSubmit">
				<SyRadioGroup
					ref="radioGroupRef"
					v-model="selected"
					v-bind="args"
					:custom-warning-rules="customWarningRules"
				/>
				<VBtn type="submit" class="mt-2" color="primary">Valider</VBtn>
				<p role="status" class="mt-2">{{ submitMessage }}</p>
			</SyForm>
		`,
	}),
}

/**
 * Validation avec customSuccessRules (règles de succès Synapse)
 * Affiche un message de succès quand une option valide est sélectionnée
 */
export const WithSuccess: Story = {
	args: {
		showSuccessMessages: true,
	},
	parameters: {
		docs: {
			description: {
				story: 'Une option valide est présélectionnée et déclenche la confirmation de succès au chargement.',
			},
		},
		sourceCode: [
			{
				name: 'Template',
				code: `
<template>
	<SyForm @submit="onSubmit">
		<SyRadioGroup
			ref="radioGroupRef"
			v-model="selected"
			label="Choisissez une option"
			:options="options"
			required
			show-success-messages
			:custom-success-rules="customSuccessRules"
		/>
		<VBtn type="submit" color="primary">Valider</VBtn>
		<p role="status" class="mt-2">{{ submitMessage }}</p>
	</SyForm>
</template>`,
			},
			{
				name: 'Script',
				code: `<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { SyRadioGroup, SyForm } from '@cnamts/synapse'
import { VBtn } from 'vuetify/components'

const selected = ref<string | null>('a')
const submitMessage = ref('')
const radioGroupRef = ref<InstanceType<typeof SyRadioGroup> | null>(null)

const options = [
	{ label: 'Option A', value: 'a' },
	{ label: 'Option B', value: 'b' },
]

const customSuccessRules = [
	{
		type: 'custom',
		options: {
			validate: (value: unknown) => value !== null && value !== undefined,
			successMessage: 'Sélection confirmée.',
		},
	},
]

const onSubmit = (event: { isValid: boolean }) => {
	submitMessage.value = event.isValid ? 'Formulaire valide !' : ''
}

// Affiche l'état dès le chargement
onMounted(() => {
	radioGroupRef.value?.validateOnSubmit()
})
</script>`,
			},
		],
	},

	render: args => ({
		components: { SyRadioGroup, SyForm, VBtn },
		setup() {
			const selected = ref<string | null>('a')
			const submitMessage = ref('')
			const radioGroupRef = ref<{ validateOnSubmit: () => Promise<boolean> } | null>(null)

			const customSuccessRules = [
				{
					type: 'custom',
					options: {
						validate: (value: unknown) => value !== null && value !== undefined,
						successMessage: 'Sélection confirmée.',
					},
				},
			]

			const onSubmit = (event: { isValid: boolean }) => {
				submitMessage.value = event.isValid ? 'Formulaire valide !' : ''
			}

			onMounted(() => {
				radioGroupRef.value?.validateOnSubmit()
			})

			return { args, selected, radioGroupRef, customSuccessRules, onSubmit, submitMessage }
		},
		template: `
			<SyForm @submit="onSubmit">
				<SyRadioGroup
					ref="radioGroupRef"
					v-model="selected"
					v-bind="args"
					:custom-success-rules="customSuccessRules"
				/>
				<VBtn type="submit" class="mt-2" color="primary">Valider</VBtn>
				<p role="status" class="mt-2">{{ submitMessage }}</p>
			</SyForm>
		`,
	}),
}

/**
 * disableErrorHandling: true — la validation est complètement désactivée
 */
export const DisableErrorHandling: Story = {
	args: {
		disableErrorHandling: true,
	},
	parameters: {
		docs: {
			description: {
				story: `
### disableErrorHandling à true
Avec **disableErrorHandling: true**, toute la validation est désactivée : aucun message d'erreur, warning ou succès ne s'affiche, quelle que soit la valeur.

**Caractéristiques :**
- Aucune règle n'est évaluée
- Le champ ne passe jamais dans un état d'erreur visuel
- Utile pour des champs en lecture contrôlée par le parent
				`,
			},
		},
		sourceCode: [
			{
				name: 'Template',
				code: `
<template>
	<SyForm>
		<SyRadioGroup
			v-model="selected"
			label="Choisissez une option"
			:options="options"
			disable-error-handling
			required
		/>
		<VBtn type="submit" color="primary">Valider (aucune erreur)</VBtn>
	</SyForm>
</template>`,
			},
			{
				name: 'Script',
				code: `<script setup lang="ts">
import { ref } from 'vue'
import { SyRadioGroup, SyForm } from '@cnamts/synapse'
import { VBtn } from 'vuetify/components'

const selected = ref<string | null>(null)

const options = [
	{ label: 'Option A', value: 'a' },
	{ label: 'Option B', value: 'b' },
]
</script>`,
			},
		],
	},

	render: args => ({
		components: { SyRadioGroup, SyForm, VBtn },
		setup() {
			const selected = ref<string | null>(null)
			return { args, selected }
		},
		template: `
			<SyForm>
				<SyRadioGroup
					v-model="selected"
					v-bind="args"
				/>
				<VBtn type="submit" class="mt-2" color="primary">Valider (aucune erreur)</VBtn>
			</SyForm>
		`,
	}),
}

/**
 * Validation avec SyForm (composant formulaire du design system)
 * Utilise le système de validation unifié avec useValidation et useValidatable
 */
export const SyFormValidation: Story = {
	parameters: {
		docs: {
			description: {
				story: `
### Validation avec SyForm
Utilise le composant **SyForm** du design system qui intègre le système de validation unifié.

**Caractéristiques :**
- Validation automatique à la soumission
- Gestion des erreurs via le composable useValidation
- Support des customRules, warningRules, successRules
- Messages de validation traduits
				`,
			},
		},
		sourceCode: [
			{
				name: 'Template',
				code: `
<template>
	<SyForm @submit="onSubmit">
		<SyRadioGroup
			v-model="selected"
			label="Choisissez une option"
			:options="options"
			required
		/>
		<VBtn type="submit" color="primary">Valider</VBtn>
		<p role="status" class="mt-2">{{ submitMessage }}</p>
	</SyForm>
</template>`,
			},
			{
				name: 'Script',
				code: `<script setup lang="ts">
import { ref } from 'vue'
import { SyRadioGroup, SyForm } from '@cnamts/synapse'
import { VBtn } from 'vuetify/components'

const selected = ref<string | null>(null)
const submitMessage = ref('')

const options = [
	{ label: 'Option A', value: 'a' },
	{ label: 'Option B', value: 'b' },
]

const onSubmit = (event: { isValid: boolean }) => {
	submitMessage.value = event.isValid ? 'Formulaire valide !' : ''
}
</script>`,
			},
		],
	},

	render: args => ({
		components: { SyRadioGroup, SyForm, VBtn },
		setup() {
			const selected = ref<string | null>(null)
			const submitMessage = ref('')

			const onSubmit = (event: { isValid: boolean }) => {
				submitMessage.value = event.isValid ? 'Formulaire valide !' : ''
			}

			return { args, selected, onSubmit, submitMessage }
		},
		template: `
			<SyForm @submit="onSubmit">
				<SyRadioGroup
					v-model="selected"
					v-bind="args"
				/>
				<VBtn type="submit" class="mt-2" color="primary">Valider</VBtn>
				<p role="status" class="mt-2">{{ submitMessage }}</p>
			</SyForm>
		`,
	}),
}

/**
 * Validation avec VForm natif (sans useVuetifyValidation)
 * Utilise VForm de Vuetify avec la validation Synapse
 */
export const VFormValidation: Story = {
	parameters: {
		docs: {
			description: {
				story: `
### Validation avec VForm natif
Intégration avec **VForm** natif Vuetify en conservant la validation Synapse. La soumission appelle **validateOnSubmit()** manuellement sur le composant pour déclencher la validation.

**Caractéristiques :**
- Validation Synapse (customRules, required, etc.)
- Pas de useVuetifyValidation
- Appel manuel de validateOnSubmit() sur le ref du composant
				`,
			},
		},
		sourceCode: [
			{
				name: 'Template',
				code: `
<template>
	<VForm @submit.prevent="onSubmit">
		<SyRadioGroup
			ref="radioRef"
			v-model="selected"
			label="Choisissez une option"
			:options="options"
			required
		/>
		<VBtn type="submit" class="mt-2" color="primary">Valider</VBtn>
		<p role="status" class="mt-2">{{ submitMessage }}</p>
	</VForm>
</template>`,
			},
			{
				name: 'Script',
				code: `<script setup lang="ts">
import { ref } from 'vue'
import { SyRadioGroup } from '@cnamts/synapse'
import { VBtn, VForm } from 'vuetify/components'

const selected = ref<string | null>(null)
const submitMessage = ref('')
const radioRef = ref<InstanceType<typeof SyRadioGroup> | null>(null)

const options = [
	{ label: 'Option A', value: 'a' },
	{ label: 'Option B', value: 'b' },
]

async function onSubmit() {
	const isValid = await radioRef.value?.validateOnSubmit()
	if (isValid) {
		submitMessage.value = 'Formulaire valide : ' + JSON.stringify(selected.value)
	} else {
		submitMessage.value = 'Formulaire invalide : veuillez choisir une option.'
	}
}
</script>`,
			},
		],
	},

	render: args => ({
		components: { SyRadioGroup, VForm, VBtn },
		setup() {
			const selected = ref<string | null>(null)
			const submitMessage = ref('')
			const radioRef = ref<{ validateOnSubmit: () => Promise<boolean> } | null>(null)

			async function onSubmit() {
				const isValid = await radioRef.value?.validateOnSubmit()
				if (isValid) {
					submitMessage.value = `Formulaire valide : ${JSON.stringify(selected.value)}`
				}
				else {
					submitMessage.value = 'Formulaire invalide : veuillez choisir une option.'
				}
			}

			return { args, selected, radioRef, onSubmit, submitMessage }
		},
		template: `
			<VForm @submit.prevent="onSubmit">
				<SyRadioGroup
					ref="radioRef"
					v-model="selected"
					v-bind="args"
				/>
				<VBtn type="submit" class="mt-2" color="primary">Valider</VBtn>
				<p role="status" class="mt-2">{{ submitMessage }}</p>
			</VForm>
		`,
	}),
}

/**
 * Validation avec VForm (composant natif Vuetify) + useVuetifyValidation
 * Utilise la validation native de Vuetify
 */
export const VFormVuetifyValidation: Story = {
	args: {
		useVuetifyValidation: true,
	},
	parameters: {
		docs: {
			description: {
				story: `
### Validation avec VForm et useVuetifyValidation
Utilise le composant natif **VForm** de Vuetify avec la prop **useVuetifyValidation**.

**Caractéristiques :**
- Validation native Vuetify via les props :rules
- Compatible avec VForm de Vuetify
- Pas de messages de succès (Vuetify ne les gère pas)
- Validation côté template avec fonctions
				`,
			},
		},
		sourceCode: [
			{
				name: 'Template',
				code: `
<template>
	<VForm ref="form" @submit.prevent="submit">
		<SyRadioGroup
			v-model="selected"
			label="Choisissez une option"
			:options="options"
			:rules="rules"
			use-vuetify-validation
			required
		/>
		<VBtn type="submit" color="primary">Valider</VBtn>
		<p role="status" class="mt-2">{{ submitMessage }}</p>
	</VForm>
</template>`,
			},
			{
				name: 'Script',
				code: `<script setup lang="ts">
import { ref } from 'vue'
import { SyRadioGroup } from '@cnamts/synapse'
import { VBtn, VForm } from 'vuetify/components'

const selected = ref<string | null>(null)
const submitMessage = ref('')
const form = ref<InstanceType<typeof VForm> | null>(null)

const options = [
	{ label: 'Option A', value: 'a' },
	{ label: 'Option B', value: 'b' },
]

const rules = [
	(v: string | null) => !!v || 'Une sélection est requise',
	(v: string | null) => v === 'a' || "Vous devez sélectionner l'option A",
]

const submit = async () => {
	const { valid } = await form.value?.validate() || { valid: false }
	submitMessage.value = valid ? 'Formulaire valide !' : ''
}
</script>`,
			},
		],
	},

	render: args => ({
		components: { SyRadioGroup, VForm, VBtn },
		setup() {
			const selected = ref<string | null>(null)
			const submitMessage = ref('')
			const form = ref<InstanceType<typeof VForm> | null>(null)

			const rules = [
				(v: string | null) => !!v || 'Une sélection est requise',
				(v: string | null) => v === 'a' || 'Vous devez sélectionner l\'option A',
			]

			const submit = async () => {
				const { valid } = await form.value?.validate() || { valid: false }
				submitMessage.value = valid ? 'Formulaire valide !' : ''
			}

			return { args, selected, form, rules, submit, submitMessage }
		},
		template: `
			<VForm ref="form" @submit.prevent="submit">
				<SyRadioGroup
					v-model="selected"
					v-bind="args"
					:rules="rules"
				/>
				<VBtn type="submit" class="mt-2" color="primary">Valider</VBtn>
				<p role="status" class="mt-2">{{ submitMessage }}</p>
			</VForm>
		`,
	}),
}

/**
 * Validation avec SyForm et useVuetifyValidation
 * Combine le SyForm avec la validation Vuetify native
 */
export const SyFormVuetifyValidation: Story = {
	args: {
		useVuetifyValidation: true,
	},
	parameters: {
		docs: {
			description: {
				story: `
### Validation avec SyForm et useVuetifyValidation
Combine **SyForm** avec la prop **useVuetifyValidation** pour utiliser les règles Vuetify.

**Caractéristiques :**
- SyForm gère la soumission
- useVuetifyValidation active la validation native Vuetify
- Les règles sont passées via la prop :rules
				`,
			},
		},
		sourceCode: [
			{
				name: 'Template',
				code: `
<template>
	<SyForm @submit="onSubmit">
		<SyRadioGroup
			v-model="selected"
			label="Choisissez une option"
			:options="options"
			:rules="rules"
			use-vuetify-validation
			required
		/>
		<VBtn type="submit" color="primary">Valider</VBtn>
		<p role="status" class="mt-2">{{ submitMessage }}</p>
	</SyForm>
</template>`,
			},
			{
				name: 'Script',
				code: `<script setup lang="ts">
import { ref } from 'vue'
import { SyRadioGroup, SyForm } from '@cnamts/synapse'
import { VBtn } from 'vuetify/components'

const selected = ref<string | null>(null)
const submitMessage = ref('')

const options = [
	{ label: 'Option A', value: 'a' },
	{ label: 'Option B', value: 'b' },
]

const rules = [
	(v: string | null) => !!v || 'Une sélection est requise',
]

const onSubmit = (event: { isValid: boolean }) => {
	submitMessage.value = event.isValid ? 'Formulaire valide !' : ''
}
</script>`,
			},
		],
	},

	render: args => ({
		components: { SyRadioGroup, SyForm, VBtn },
		setup() {
			const selected = ref<string | null>(null)
			const submitMessage = ref('')

			const rules = [
				(v: string | null) => !!v || 'Une sélection est requise',
			]

			const onSubmit = (event: { isValid: boolean }) => {
				submitMessage.value = event.isValid ? 'Formulaire valide !' : ''
			}

			return { args, selected, rules, onSubmit, submitMessage }
		},
		template: `
			<SyForm @submit="onSubmit">
				<SyRadioGroup
					v-model="selected"
					v-bind="args"
					:rules="rules"
				/>
				<VBtn type="submit" class="mt-2" color="primary">Valider</VBtn>
				<p role="status" class="mt-2">{{ submitMessage }}</p>
			</SyForm>
		`,
	}),
}
