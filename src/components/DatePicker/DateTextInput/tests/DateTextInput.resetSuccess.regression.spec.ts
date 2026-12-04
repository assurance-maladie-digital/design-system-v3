import { flushPromises, mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import DateTextInput from '../DateTextInput.vue'

/**
 * Tests de régression : le reset doit effacer les messages de succès affichés.
 *
 * Bug : le reset d'un formulaire (SyForm.reset → DateTextInput.reset) nettoyait
 * l'état du bridge de validation mais pas celui du validateur interne du SyTextField,
 * qui affichait son propre message de succès par défaut (« Le champ X est valide. »)
 * une fois les messages du bridge effacés.
 */
describe('DateTextInput : reset et messages de succès', () => {
	it('reset() efface le message de succès et l\'état succès', async () => {
		const wrapper = mount(DateTextInput, {
			props: {
				modelValue: '',
				label: 'Date de test',
				format: 'DD/MM/YYYY',
				showSuccessMessages: true,
				customSuccessRules: [{
					type: 'custom',
					options: { validate: () => true, successMessage: 'Date valide' },
				}],
			},
			attachTo: document.body,
		})

		try {
			const input = wrapper.find('input')
			await input.trigger('focus')
			await input.setValue('15/05/2025')
			await input.trigger('blur')
			await flushPromises()

			expect(wrapper.findAll('.v-messages__message').length).toBeGreaterThan(0)
			expect(wrapper.findAll('.success-field').length).toBeGreaterThan(0)

			wrapper.vm.reset()
			await flushPromises()

			expect(wrapper.findAll('.v-messages__message')).toHaveLength(0)
			expect(wrapper.findAll('.success-field')).toHaveLength(0)
		}
		finally {
			wrapper.unmount()
		}
	})

	it('clearValidation() efface aussi l\'état succès résiduel', async () => {
		const wrapper = mount(DateTextInput, {
			props: {
				modelValue: '',
				label: 'Date de test',
				format: 'DD/MM/YYYY',
				showSuccessMessages: true,
				customSuccessRules: [{
					type: 'custom',
					options: { validate: () => true, successMessage: 'Date valide' },
				}],
			},
			attachTo: document.body,
		})

		try {
			const input = wrapper.find('input')
			await input.trigger('focus')
			await input.setValue('15/05/2025')
			await input.trigger('blur')
			await flushPromises()

			expect(wrapper.findAll('.success-field').length).toBeGreaterThan(0)

			wrapper.vm.clearValidation()
			await flushPromises()

			expect(wrapper.findAll('.v-messages__message')).toHaveLength(0)
			expect(wrapper.findAll('.success-field')).toHaveLength(0)
		}
		finally {
			wrapper.unmount()
		}
	})
})
