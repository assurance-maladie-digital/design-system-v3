import type { Meta, StoryObj } from '@storybook/vue3-vite'
import SySelect from '../SySelect.vue'
import SyForm from '../../../SyForm/SyForm.vue'
import { computed, ref, onMounted, nextTick } from 'vue'
import { fn } from 'storybook/test'
import { VBtn, VForm } from 'vuetify/components'

const meta: Meta<typeof SySelect> = {
	title: 'Composants/Formulaires/Selects/SySelect/Validation',
	component: SySelect,
	parameters: {
		design: { url: 'https://www.figma.com/design/m2tWjSODYdgi5POFx0cmJr/Synapse?node-id=6523-17198' },
		layout: 'fullscreen',
	},
	args: {
		'onUpdate:modelValue': fn(),
	},
}

export default meta

type Story = StoryObj<typeof meta>

const items = [
	{ text: 'Option 1', value: '1' },
	{ text: 'Option 2', value: '2' },
	{ text: 'Option 3', value: '3' },
]
const requiredRule = (value: unknown): boolean | string => Boolean(value) || 'Ce champ est requis'

export const WithError: Story = {
	parameters: {
		docs: {
			description: {
				story: '« Option 1 » est présélectionnée et déclenche une erreur bloquante au chargement.',
			},
		},
		sourceCode: [
			{
				name: 'Template',
				code: `
<template>
  <SySelect
    ref="selectRef"
    v-model="value"
    :items="items"
    label="Option"
    :customRules="[
      {
        type: 'custom',
        options: {
          validate: (v: string | null) => v !== '1',
          message: 'Option 1 n\\'est pas autorisée, choisissez Option 2 ou 3.'
        }
      }
    ]"
  />
</template>`,
			},
			{
				name: 'Script',
				code: `
<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { SySelect } from '@cnamts/synapse'
const value = ref('1')
const items = [
  { text: 'Option 1', value: '1' },
  { text: 'Option 2', value: '2' },
  { text: 'Option 3', value: '3' },
]

const selectRef = ref<{ validateOnSubmit: () => Promise<boolean> } | null>(null)

onMounted(() => {
  selectRef.value?.validateOnSubmit()
})
</script>`,
			},
		],
	},
	args: {
		'items': items,
		'label': 'Option',
		'onUpdate:modelValue': fn(),
	},
	render: args => ({
		components: { SySelect },
		setup() {
			const value = ref('1')
			const selectRef = ref<{ validateOnSubmit: () => Promise<boolean> } | null>(null)

			onMounted(() => {
				selectRef.value?.validateOnSubmit()
			})

			return { args, value, selectRef }
		},
		template: `
			<div class="pa-4">
				<SySelect
					ref="selectRef"
					v-model="value"
					v-bind="args"
					:customRules="[
						{
							type: 'custom',
							options: {
								validate: (v) => v !== '1',
								message: 'Option 1 n\\'est pas autorisée, choisissez Option 2 ou 3.'
							}
						}
					]"
				/>
			</div>
		`,
	}),
}

export const WithWarning: Story = {
	parameters: {
		docs: {
			description: {
				story: '« Option 1 » est présélectionnée et déclenche un avertissement (non bloquant) au chargement.',
			},
		},
		sourceCode: [
			{
				name: 'Template',
				code: `
<template>
  <SySelect
    ref="selectRef"
    v-model="value"
    :items="items"
    label="Option"
    :customWarningRules="[
      {
        type: 'custom',
        options: {
          validate: (v: string | null) => v !== '1',
          warningMessage: 'Option 1 est dépréciée, préférez Option 2 ou 3.'
        }
      }
    ]"
  />
</template>`,
			},
			{
				name: 'Script',
				code: `
<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { SySelect } from '@cnamts/synapse'

const value = ref<string | null>('1')
const items = [
  { text: 'Option 1', value: '1' },
  { text: 'Option 2', value: '2' },
  { text: 'Option 3', value: '3' },
]

const selectRef = ref<{ validateOnSubmit: () => Promise<boolean> } | null>(null)

onMounted(() => {
  selectRef.value?.validateOnSubmit()
})
</script>`,
			},
		],
	},
	args: {
		'items': items,
		'label': 'Option',
		'onUpdate:modelValue': fn(),
	},
	render: args => ({
		components: { SySelect },
		setup() {
			const value = ref('1')
			const selectRef = ref<{ validateOnSubmit: () => Promise<boolean> } | null>(null)

			onMounted(() => {
				selectRef.value?.validateOnSubmit()
			})

			return { args, value, selectRef }
		},
		template: `
			<div class="pa-4">
				<SySelect
					ref="selectRef"
					v-model="value"
					v-bind="args"
					:customWarningRules="[
						{
							type: 'custom',
							options: {
								validate: (v) => v !== '1',
								warningMessage: 'Option 1 est dépréciée, préférez Option 2 ou 3.'
							}
						}
					]"
				/>
			</div>
		`,
	}),
}

export const WithSuccess: Story = {
	parameters: {
		docs: {
			description: {
				story: 'Une option est présélectionnée et déclenche la confirmation de succès au chargement.',
			},
		},
		sourceCode: [
			{
				name: 'Template',
				code: `
<template>
  <SySelect
    ref="selectRef"
    v-model="value"
    :items="items"
    label="Option"
    show-success-messages
    :customSuccessRules="[
      {
        type: 'custom',
        options: {
          validate: (v: string | null) => v !== null,
          successMessage: 'Option sélectionnée avec succès.'
        }
      }
    ]"
  />
</template>`,
			},
			{
				name: 'Script',
				code: `
<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { SySelect } from '@cnamts/synapse'

const value = ref<string | null>('1')
const items = [
  { text: 'Option 1', value: '1' },
  { text: 'Option 2', value: '2' },
  { text: 'Option 3', value: '3' },
]

const selectRef = ref<{ validateOnSubmit: () => Promise<boolean> } | null>(null)

onMounted(() => {
  selectRef.value?.validateOnSubmit()
})
</script>`,
			},
		],
	},
	args: {
		'items': items,
		'label': 'Option',
		'showSuccessMessages': true,
		'onUpdate:modelValue': fn(),
	},
	render: args => ({
		components: { SySelect },
		setup() {
			const value = ref('1')
			const selectRef = ref<{ validateOnSubmit: () => Promise<boolean> } | null>(null)

			onMounted(() => {
				selectRef.value?.validateOnSubmit()
			})

			return { args, value, selectRef }
		},
		template: `
			<div class="pa-4">
				<SySelect
					ref="selectRef"
					v-model="value"
					v-bind="args"
					:customSuccessRules="[
						{
							type: 'custom',
							options: {
								validate: (v) => v !== null,
								successMessage: 'Option sélectionnée avec succès.'
							}
						}
					]"
				/>
			</div>
		`,
	}),
}

export const NoValidateOnBlur: Story = {
	parameters: {
		docs: {
			description: {
				story: 'Dans cette story, une sélection directe garde le composant dans un état neutre. Seuls les boutons activent un scénario de validation visible.',
			},
		},
		sourceCode: [
			{
				name: 'Template',
				code: `
<template>
  <div class="d-flex flex-column ga-4 pa-4">
    <SySelect
      ref="selectRef"
      :model-value="value"
      :items="items"
      label="Option"
      :is-validate-on-blur="false"
      :show-success-messages="true"
      :custom-rules="customRules"
      :custom-success-rules="customSuccessRules"
      @update:model-value="handleManualChange"
    />
    <div class="d-flex ga-4 mt-2">
      <VBtn color="primary" class="mr-1" @mousedown.prevent @click="applyButtonValue('1')">Définir une valeur invalide</VBtn>
      <VBtn color="primary" class="mr-1" @mousedown.prevent @click="applyButtonValue('2')">Définir une valeur valide</VBtn>
      <VBtn @mousedown.prevent @click="applyButtonValue(null)">Réinitialiser</VBtn>
    </div>
  </div>
</template>`,
			},
			{
				name: 'Script',
				code: `
<script setup lang="ts">
import { computed, nextTick, ref } from 'vue'
import { SySelect } from '@cnamts/synapse'
import { VBtn } from 'vuetify/components'

const value = ref<string | null>(null)
const selectRef = ref<{ validateOnSubmit: () => Promise<boolean>, clearValidation: () => void } | null>(null)
const validationMode = ref<'neutral' | 'invalid' | 'valid'>('neutral')
const items = [
  { text: 'Option 1', value: '1' },
  { text: 'Option 2', value: '2' },
  { text: 'Option 3', value: '3' },
]

const customRules = computed(() => validationMode.value === 'invalid'
  ? [{
      type: 'custom',
      options: {
        validate: (v: string | null) => v !== '1',
        message: "Option 1 n'est pas autorisée."
      }
    }]
  : [])

const customSuccessRules = computed(() => {
  if (validationMode.value === 'neutral') {
    return [{
      type: 'custom',
      options: {
        validate: () => false
      }
    }]
  }

  if (validationMode.value === 'valid') {
    return [{
      type: 'custom',
      options: {
        validate: (v: string | null) => v !== null,
        successMessage: 'Option sélectionnée avec succès.'
      }
    }]
  }

  return []
})

const handleManualChange = async (newValue: string | null) => {
  validationMode.value = 'neutral'
  value.value = newValue
  await nextTick()
  selectRef.value?.clearValidation()
}

const applyButtonValue = async (newValue: string | null) => {
  if (newValue === null) {
    validationMode.value = 'neutral'
    value.value = null
    await nextTick()
    selectRef.value?.clearValidation()
    return
  }

  validationMode.value = newValue === '1' ? 'invalid' : newValue ? 'valid' : 'neutral'
  value.value = newValue
  await nextTick()
  await selectRef.value?.validateOnSubmit()
}
</script>`,
			},
		],
	},
	args: {
		items,
		label: 'Option',
		isValidateOnBlur: false,
		showSuccessMessages: true,
	},
	render: (args) => {
		return {
			components: { SySelect, VBtn },
			setup() {
				const value = ref<string | null>(null)
				const selectRef = ref<{ validateOnSubmit: () => Promise<boolean>, clearValidation: () => void } | null>(null)
				const validationMode = ref<'neutral' | 'invalid' | 'valid'>('neutral')

				const customRules = computed(() => validationMode.value === 'invalid'
					? [{
							type: 'custom',
							options: {
								validate: (v: string | null) => v !== '1',
								message: 'Option 1 n\'est pas autorisée.',
							},
						}]
					: [])

				const customSuccessRules = computed(() => {
					if (validationMode.value === 'neutral') {
						return [{
							type: 'custom',
							options: {
								validate: () => false,
							},
						}]
					}

					if (validationMode.value === 'valid') {
						return [{
							type: 'custom',
							options: {
								validate: (v: string | null) => v !== null,
								successMessage: 'Option sélectionnée avec succès.',
							},
						}]
					}

					return []
				})

				const handleManualChange = async (newValue: string | null) => {
					validationMode.value = 'neutral'
					value.value = newValue
					await nextTick()
					selectRef.value?.clearValidation()
				}

				const applyButtonValue = async (newValue: string | null) => {
					if (newValue === null) {
						validationMode.value = 'neutral'
						value.value = null
						await nextTick()
						selectRef.value?.clearValidation()
						return
					}

					validationMode.value = newValue === '1' ? 'invalid' : newValue ? 'valid' : 'neutral'
					value.value = newValue
					await nextTick()
					await selectRef.value?.validateOnSubmit()
				}

				return { args, value, selectRef, customRules, customSuccessRules, handleManualChange, applyButtonValue }
			},
			template: `
				<div class="d-flex flex-column ga-4 pa-4">
					<SySelect
						ref="selectRef"
						:model-value="value"
						v-bind="args"
						:custom-rules="customRules"
						:custom-success-rules="customSuccessRules"
						@update:model-value="handleManualChange"
					/>
					<div class="d-flex ga-4 mt-2">
						<VBtn color="primary" class="mr-1" @mousedown.prevent @click="applyButtonValue('1')">Définir une valeur invalide</VBtn>
						<VBtn color="primary" class="mr-1" @mousedown.prevent @click="applyButtonValue('2')">Définir une valeur valide</VBtn>
						<VBtn @mousedown.prevent @click="applyButtonValue(null)">Réinitialiser</VBtn>
					</div>
				</div>
			`,
		}
	},
}

export const DisableErrorHandling: Story = {
	parameters: {
		sourceCode: [
			{
				name: 'Template',
				code: `
<template>
	<div class="d-flex flex-column ga-4">
		<SySelect
			v-model="value1"
			:items="items"
			label="Avec validation interne (défaut)"
			required
		/>

		<SySelect
			v-model="value2"
			:items="items"
			label="Validation interne désactivée"
			required
			disable-error-handling
		/>
	</div>
</template>`,
			},
			{
				name: 'Script',
				code: `
<script setup lang="ts">
import { ref } from 'vue'
import { SySelect } from '@cnamts/synapse'

const items = [
	{ text: 'Option 1', value: '1' },
	{ text: 'Option 2', value: '2' },
	{ text: 'Option 3', value: '3' },
]

const value1 = ref<string | null>(null)
const value2 = ref<string | null>(null)
</script>`,
			},
		],
	},
	args: {
		items,
	},
	render: (args) => {
		return {
			components: { SySelect },
			setup() {
				const value1 = ref<string | null>(null)
				const value2 = ref<string | null>(null)
				return { args, value1, value2 }
			},
			template: `
				<div class="pa-4 d-flex flex-column ga-4">
					<SySelect
						v-model="value1"
						v-bind="args"
						label="Avec validation interne (défaut)"
						required
					/>
					<SySelect
						v-model="value2"
						v-bind="args"
						label="Validation interne désactivée"
						required
						disable-error-handling
					/>
				</div>
			`,
		}
	},
}

export const SyFormValidation: Story = {
	parameters: {
		docs: {
			description: {
				story: 'Exemple d\'utilisation du SySelect dans un formulaire.',
			},
		},
		sourceCode: [
			{
				name: 'Template',
				code: `
<template>
  <SyForm @submit="onSubmit">
    <SySelect
      v-model="formData.option"
      :items="options"
      label="Option"
      required
      display-asterisk
      class="mb-4"
    />
    <VBtn
      type="submit"
      color="primary"
      class="mt-4"
    >
      Soumettre
    </VBtn>
  </SyForm>
</template>
        `,
			},
			{
				name: 'Script',
				code: `
<script setup lang="ts">
import { ref } from 'vue'
import { SySelect, SyForm } from '@cnamts/synapse'
import { VBtn } from 'vuetify/components'

const formData = ref({
  option: ''
})

const options = [
  { text: 'Option 1', value: '1' },
  { text: 'Option 2', value: '2' },
  { text: 'Option 3', value: '3' },
]

const onSubmit = (event: { isValid: boolean }) => {
  if (event.isValid) {
    alert('Formulaire valide : ' + JSON.stringify(formData.value))
  } else {
    alert('Formulaire invalide : veuillez choisir une option.')
  }
}
</script>
        `,
			},
		],
	},
	args: {
		'items': items,
		'label': 'Option',
		'required': true,
		'displayAsterisk': true,
		'onUpdate:modelValue': fn(),
	},
	render: (args) => {
		return {
			components: { SySelect, SyForm, VBtn },
			setup() {
				const formData = ref({
					option: '',
				})

				const onSubmit = (event: { isValid: boolean }) => {
					if (event.isValid) {
						alert(`Formulaire valide : ${JSON.stringify(formData.value)}`)
					}
					else {
						alert('Formulaire invalide : veuillez choisir une option.')
					}
				}

				return { args, formData, onSubmit }
			},
			template: `
				<div class="pa-4">
					<SyForm @submit="onSubmit">
						<SySelect
							v-model="formData.option"
							v-bind="args"
							class="mb-4"
						/>
						<VBtn
							type="submit"
							color="primary"
							class="mt-4"
						>
							Soumettre
						</VBtn>
					</SyForm>
				</div>
			`,
		}
	},
}

export const VFormValidation: Story = {
	parameters: {
		docs: {
			description: {
				story: 'Intégration avec `VForm` natif Vuetify en conservant la validation Synapse. La soumission appelle `validateOnSubmit()` manuellement sur le champ pour déclencher la validation.',
			},
		},
		sourceCode: [
			{
				name: 'Template',
				code: `
<template>
  <VForm @submit.prevent="onSubmit">
    <SySelect
      ref="selectRef"
      v-model="value"
      :items="items"
      label="Option obligatoire"
      required
      display-asterisk
      class="mb-4"
    />
    <VBtn type="submit" color="primary">Soumettre</VBtn>
  </VForm>
</template>`,
			},
			{
				name: 'Script',
				code: `
<script setup lang="ts">
import { ref } from 'vue'
import { SySelect } from '@cnamts/synapse'
import { VBtn, VForm } from 'vuetify/components'

const value = ref<string | null>('')
const selectRef = ref<{ validateOnSubmit: () => Promise<boolean> } | null>(null)
const items = [
  { text: 'Option 1', value: '1' },
  { text: 'Option 2', value: '2' },
  { text: 'Option 3', value: '3' },
]

async function onSubmit() {
  const isValid = await selectRef.value?.validateOnSubmit()
  if (isValid) {
    alert('Formulaire valide : ' + JSON.stringify(value.value))
  } else {
    alert('Formulaire invalide : veuillez choisir une option.')
  }
}
</script>`,
			},
		],
	},
	args: {
		items,
		label: 'Option obligatoire',
		required: true,
		displayAsterisk: true,
	},
	render: (args) => {
		return {
			components: { SySelect, VBtn, VForm },
			setup() {
				const value = ref('')
				const selectRef = ref<{ validateOnSubmit: () => Promise<boolean> } | null>(null)

				async function onSubmit() {
					const isValid = await selectRef.value?.validateOnSubmit()
					if (isValid) {
						alert(`Formulaire valide : ${JSON.stringify(value.value)}`)
					}
					else {
						alert('Formulaire invalide : veuillez choisir une option.')
					}
				}

				return { args, value, selectRef, onSubmit }
			},
			template: `
				<div class="pa-4">
					<VForm @submit.prevent="onSubmit">
						<p>Il faut privilégier l'utilisation de <code>SyForm</code> pour bénéficier de l'intégration.</p>
						<SySelect
							ref="selectRef"
							v-model="value"
							v-bind="args"
							class="mb-4"
						/>
						<VBtn type="submit" color="primary">Soumettre</VBtn>
					</VForm>
				</div>
			`,
		}
	},
}

export const SyFormVuetifyValidation: Story = {
	parameters: {
		docs: {
			description: {
				story: 'Exemple d\'utilisation de la validation native Vuetify via la prop `useVuetifyValidation`. Les règles sont définies au format Vuetify : des fonctions retournant `true` ou un message d\'erreur. Soumettez le formulaire pour déclencher la validation.',
			},
		},
		sourceCode: [
			{
				name: 'Template',
				code: `
<template>
  <SyForm @submit="onSubmit">
    <SySelect
      v-model="value"
      :items="items"
      label="Option"
      use-vuetify-validation
      :show-success-messages="false"
      :rules="[requiredRule]"
    />
    <VBtn type="submit" color="primary" class="mt-4">
      Soumettre
    </VBtn>
  </SyForm>
</template>`,
			},
			{
				name: 'Script',
				code: `
<script setup lang="ts">
import { ref } from 'vue'
import { SySelect, SyForm } from '@cnamts/synapse'
import { VBtn } from 'vuetify/components'

const value = ref<string | null>(null)
const items = [
  { text: 'Option 1', value: '1' },
  { text: 'Option 2', value: '2' },
  { text: 'Option 3', value: '3' },
]
const requiredRule = (value: unknown): boolean | string => Boolean(value) || 'Ce champ est requis'

function onSubmit(event: { isValid: boolean }) {
  if (event.isValid) {
    alert('Formulaire valide : ' + value.value)
  } else {
    alert('Formulaire invalide : veuillez choisir une option.')
  }
}
</script>`,
			},
		],
	},
	args: {
		'items': items,
		'label': 'Option',
		'useVuetifyValidation': true,
		'showSuccessMessages': false,
		'onUpdate:modelValue': fn(),
	},
	render: args => ({
		components: { SySelect, SyForm, VBtn },
		setup() {
			const value = ref<string | null>(null)

			function onSubmit(event: { isValid: boolean }) {
				if (event.isValid) {
					alert(`Formulaire valide : ${value.value}`)
				}
				else {
					alert('Formulaire invalide : veuillez choisir une option.')
				}
			}

			return { args, value, requiredRule, onSubmit }
		},
		template: `
			<div class="pa-4">
				<SyForm @submit="onSubmit">
					<SySelect
						v-model="value"
						v-bind="args"
						:rules="[requiredRule]"
					/>
					<VBtn
						type="submit"
						color="primary"
						class="mt-4"
					>
						Soumettre
					</VBtn>
				</SyForm>
			</div>
		`,
	}),
}

export const VFormAndVuetifyValidation: Story = {
	parameters: {
		docs: {
			description: {
				story: 'Validation native Vuetify (`useVuetifyValidation`) intégrée dans un `VForm` natif (sans SyForm). La soumission du formulaire déclenche la validation via `form.validate()`.',
			},
		},
		sourceCode: [
			{
				name: 'Template',
				code: `
<template>
  <VForm ref="formRef" @submit.prevent="onSubmit">
    <SySelect
      v-model="value"
      :items="items"
      label="Option"
      use-vuetify-validation
      :rules="[requiredRule]"
    />
    <VBtn type="submit" color="primary" class="mt-4">
      Soumettre
    </VBtn>
  </VForm>
</template>`,
			},
			{
				name: 'Script',
				code: `
<script setup lang="ts">
import { ref } from 'vue'
import { SySelect } from '@cnamts/synapse'
import { VBtn, VForm } from 'vuetify/components'

const value = ref<string | null>(null)
const formRef = ref<InstanceType<typeof VForm> | null>(null)
const items = [
  { text: 'Option 1', value: '1' },
  { text: 'Option 2', value: '2' },
  { text: 'Option 3', value: '3' },
]
const requiredRule = (value: unknown): boolean | string => Boolean(value) || 'Ce champ est requis'

async function onSubmit() {
  const result = await formRef.value?.validate()
  if (result?.valid) {
    alert('Formulaire valide : ' + value.value)
  } else {
    alert('Formulaire invalide : veuillez choisir une option.')
  }
}
</script>`,
			},
		],
	},
	args: {
		'items': items,
		'label': 'Option',
		'useVuetifyValidation': true,
		'onUpdate:modelValue': fn(),
	},
	render: args => ({
		components: { SySelect, VBtn, VForm },
		setup() {
			const value = ref<string | null>(null)
			const formRef = ref<InstanceType<typeof VForm> | null>(null)

			async function onSubmit() {
				const result = await formRef.value?.validate()
				if (result?.valid) {
					alert(`Formulaire valide : ${value.value}`)
				}
				else {
					alert('Formulaire invalide : veuillez choisir une option.')
				}
			}

			return { args, value, formRef, requiredRule, onSubmit }
		},
		template: `
			<div class="pa-4">
				<VForm ref="formRef" @submit.prevent="onSubmit">
					<SySelect
						v-model="value"
						v-bind="args"
						:rules="[requiredRule]"
					/>
					<VBtn
						type="submit"
						color="primary"
						class="mt-4"
					>
						Soumettre
					</VBtn>
				</VForm>
			</div>
		`,
	}),
}
