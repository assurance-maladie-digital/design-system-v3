import { defineComponent, h, ref } from 'vue'
import SyForm from '@/components/Customs/SyForm/SyForm.vue'
import DatePicker from '../../DatePicker.vue'
import type { DateModelValue } from '@/composables/date/useDateInitializationDayjs'

export const createDatePickerResetForm = (mode: Record<string, boolean> = { useCombinedMode: true }) => defineComponent({
	setup() {
		const start = ref<DateModelValue>()
		const end = ref<DateModelValue>()
		const firstDatePicker = ref<InstanceType<typeof DatePicker>>()
		const secondDatePicker = ref<InstanceType<typeof DatePicker>>()
		const form = ref<InstanceType<typeof SyForm>>()
		return () => h(SyForm, { ref: form, validateOnSubmit: true, onReset: () => form.value?.clearValidation() }, {
			default: ({ clear, reset }: { clear: () => void, reset: () => void }) => [
				h(DatePicker, {
					'ref': firstDatePicker,
					...mode,
					'modelValue': start.value,
					'onUpdate:modelValue': value => start.value = value,
					'label': 'Date de début',
					'required': true,
					'showSuccessMessages': false,
					'displayAsterisk': false,
					'format': 'DD/MM/YYYY',
					'dateFormatReturn': 'DD/MM/YYYY',
				}),
				h(DatePicker, {
					'ref': secondDatePicker,
					...mode,
					'modelValue': end.value,
					'onUpdate:modelValue': value => end.value = value,
					'label': 'Date de fin',
					'required': true,
					'showSuccessMessages': false,
				}),
				h('button', { type: 'button', onClick: clear }, 'Clear validation'),
				h('button', { type: 'button', onClick: () => {
					firstDatePicker.value?.clearValidation()
					secondDatePicker.value?.clearValidation()
				} }, 'Clear date'),
				h('button', { type: 'button', onClick: () => {
					firstDatePicker.value?.reset()
					secondDatePicker.value?.reset()
				} }, 'Reset date'),
				h('button', { type: 'button', onClick: reset }, 'Reset form'),
				h('button', { type: 'reset' }, 'Native reset'),
				h('button', { type: 'submit' }, 'Submit'),
				h('output', { 'data-testid': 'start-model' }, JSON.stringify(start.value)),
			],
		})
	},
})
