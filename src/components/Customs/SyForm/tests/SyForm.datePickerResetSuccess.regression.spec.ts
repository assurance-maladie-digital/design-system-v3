import { flushPromises, mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { defineComponent, h, nextTick, ref } from 'vue'
import DatePicker from '@/components/DatePicker/CalendarMode/DatePicker.vue'
import SyForm from '../SyForm.vue'

const successRules = [
	{
		type: 'custom',
		options: {
			validate: () => true,
			successMessage: 'Date valide',
		},
	},
]

/**
 * Tests de régression : SyForm.reset() doit ramener le DatePicker à son aspect initial.
 *
 * Bug : après un reset, le DatePicker effaçait bien ses erreurs mais conservait
 * l'affichage du succès (message par défaut + contour vert) qui vivait dans la couche
 * de validation interne du SyTextField, non nettoyée par le reset.
 */
describe('SyForm.reset avec un DatePicker', () => {
	const mountForm = (datePickerProps: Record<string, unknown>) => {
		const date = ref<string | null>(null)
		const formRef = ref()
		const wrapper = mount(defineComponent({
			setup: () => () => h(SyForm, { ref: formRef }, () => [
				h(DatePicker, {
					'modelValue': date.value,
					'onUpdate:modelValue': (value: string | string[] | null) => {
						date.value = typeof value === 'string' ? value : null
					},
					'label': 'Date',
					'format': 'DD/MM/YYYY',
					'showSuccessMessages': true,
					'customSuccessRules': successRules,
					...datePickerProps,
				}),
			]),
		}), { attachTo: document.body })
		return { wrapper, date, formRef }
	}

	it('mode noCalendar : le reset efface le message de succès', async () => {
		const { wrapper, formRef } = mountForm({ noCalendar: true })

		try {
			await flushPromises()
			const input = wrapper.get('input')
			await input.trigger('focus')
			await input.setValue('15/05/2025')
			await input.trigger('blur')
			await flushPromises()

			expect(wrapper.findAll('.success-field').length).toBeGreaterThan(0)

			await formRef.value.reset()
			await flushPromises()

			expect(wrapper.findAll('.v-messages__message')).toHaveLength(0)
			expect(wrapper.findAll('.success-field')).toHaveLength(0)
		}
		finally {
			wrapper.unmount()
		}
	})

	it('mode calendrier : le reset efface le message de succès', async () => {
		const { wrapper, formRef } = mountForm({})

		try {
			await flushPromises()
			// Sélection via le calendrier puis blur : l'activateur est readonly, la saisie
			// texte ne passe pas par le masque de saisie.
			await wrapper.get('input').trigger('click')
			await nextTick()
			await flushPromises()
			const dayButton = [...document.body.querySelectorAll<HTMLElement>('.v-date-picker-month__day')]
				.find(el => !el.className.includes('--adjacent') && el.textContent?.trim() === '15')
				?.querySelector('button')
			expect(dayButton, 'jour 15 introuvable dans le calendrier').toBeTruthy()
			dayButton?.click()
			await flushPromises()
			await wrapper.get('input').trigger('blur')
			await flushPromises()

			expect(wrapper.findAll('.success-field').length).toBeGreaterThan(0)

			await formRef.value.reset()
			await flushPromises()

			expect(wrapper.findAll('.v-messages__message')).toHaveLength(0)
			expect(wrapper.findAll('.success-field')).toHaveLength(0)
		}
		finally {
			wrapper.unmount()
		}
	})
})
