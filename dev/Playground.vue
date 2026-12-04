<script setup lang="ts">
	// Playground de reproduction : reset d'un SyForm contenant des DatePicker.
	//
	// Scénario du bug (correctif à valider) :
	// 1. Saisir une date valide dans un champ (ou la choisir dans le calendrier) → le
	//    champ passe en état « succès » (message + contour vert).
	// 2. Cliquer « Réinitialiser » → le formulaire doit revenir à son aspect initial :
	//    plus aucun message, plus de contour vert/rouge, champs vides.
	// 3. Contre-test : quitter un champ requis vide au blur → « La date est requise. »
	//    doit s'afficher et rester affichée (elle aussi était écrasée par le passé).
	import { ref } from 'vue'
	import SyForm from '@/components/Customs/SyForm/SyForm.vue'
	import DatePicker from '@/components/DatePicker/CalendarMode/DatePicker.vue'

	const form = ref<{ reset: () => void, clearValidation: () => void, validate: () => Promise<boolean> } | null>(null)

	const dateNoCalendar = ref<string | null>(null)
	const dateCalendar = ref<string | null>(null)
	const submitMessage = ref('')

	const successRules = [{
		type: 'custom',
		options: {
			validate: () => true,
			successMessage: 'Date valide (règle de succès)',
		},
	}]

	const errorRules = [{
		type: 'custom',
		options: {
			validate: (value: unknown) => !(value instanceof Date && value.getDate() === 15),
			message: 'Le 15 du mois n\'est pas autorisé',
		},
	}]

	const onReset = () => {
		submitMessage.value = ''
	}

	const onSubmit = async () => {
		const isValid = form.value ? await form.value.validate() : false
		submitMessage.value = isValid ? 'Formulaire valide ✓' : 'Formulaire invalide ✗'
	}

	const resetForm = () => {
		form.value?.reset()
	}

	const clearForm = () => {
		form.value?.clearValidation()
	}
</script>

<template>
	<VMain class="playground">
		<VContainer max-width="720">
			<h1 class="text-h5 mb-2">
				Repro : reset d'un SyForm avec DatePicker
			</h1>
			<p class="text-body-2 text-medium-emphasis mb-6">
				1. Saisissez une date valide (ou choisissez-la dans le calendrier) → état succès.<br>
				2. « Réinitialiser » → aucun message ni contour coloré ne doit subsister.<br>
				3. Contre-test : quittez un champ requis vide au blur → « La date est requise. » doit rester affichée.
			</p>

			<SyForm
				ref="form"
				@submit="onSubmit"
				@reset="onReset"
			>
				<DatePicker
					v-model="dateNoCalendar"
					label="Date (saisie clavier)"
					format="DD/MM/YYYY"
					no-calendar
					required
					show-success-messages
					:custom-success-rules="successRules"
					:custom-rules="errorRules"
				/>

				<DatePicker
					v-model="dateCalendar"
					label="Date (calendrier)"
					format="DD/MM/YYYY"
					required
					show-success-messages
					:custom-success-rules="successRules"
					:custom-rules="errorRules"
				/>

				<VBtn
					type="submit"
					color="primary"
					class="mt-4 mr-2"
				>
					Valider
				</VBtn>
				<VBtn
					type="button"
					variant="outlined"
					class="mt-4 mr-2"
					@click="resetForm"
				>
					Réinitialiser (reset)
				</VBtn>
				<VBtn
					type="button"
					variant="text"
					class="mt-4"
					@click="clearForm"
				>
					Effacer la validation
				</VBtn>

				<p
					v-if="submitMessage"
					class="text-body-2 mt-4"
				>
					{{ submitMessage }}
				</p>
			</SyForm>
		</VContainer>
	</VMain>
</template>
