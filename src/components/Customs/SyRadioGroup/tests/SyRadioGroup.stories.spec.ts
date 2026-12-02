import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { enableAutoUnmount, flushPromises, mount } from '@vue/test-utils'
import { composeStories } from '@storybook/vue3-vite'
import * as stories from '../SyRadioGroup.stories'
import * as validationStories from '../validation/Validation.stories'

const { Required, Readonly } = composeStories(stories)
const { WithSuccess, DisableErrorHandling, VFormVuetifyValidation, SyFormVuetifyValidation } = composeStories(validationStories)

enableAutoUnmount(afterEach)

// Les stories VForm appellent alert() quand le formulaire est valide :
// la fonction n'existe pas dans l'environnement de test.
beforeEach(() => {
	vi.stubGlobal('alert', vi.fn())
})

afterEach(() => {
	vi.unstubAllGlobals()
})

// Régression commune : ces valeurs étaient écrites en dur après v-bind="args",
// le contrôle Storybook correspondant n'avait donc aucun effet. Chaque test
// fait varier l'arg et vérifie que le rendu suit.
describe('SyRadioGroup stories', () => {
	it.each([
		[true, false],
		[false, true],
	])('Required : required=%s → formulaire vide valide=%s', async (required, valid) => {
		const wrapper = mount(Required({ required }), { attachTo: document.body })
		await wrapper.find('form').trigger('submit')
		await flushPromises()

		expect(wrapper.find('[role="status"]').text()).toBe(valid ? 'Formulaire valide !' : '')
	})

	it('Required : affiche le résultat dans la page après une sélection', async () => {
		const wrapper = mount(Required(), { attachTo: document.body })
		await wrapper.find('input[type="radio"]').setValue(true)
		await wrapper.find('form').trigger('submit')
		await flushPromises()

		expect(wrapper.find('[role="status"]').text()).toBe('Formulaire valide !')
	})

	it.each(['Radio en lecture seule', 'Autre libellé'])('Readonly : affiche le label « %s » fourni par les args', async (label) => {
		const wrapper = mount(Readonly({ label }))
		await flushPromises()

		expect(wrapper.text()).toContain(label)
	})

	it.each([
		[true, true],
		[false, false],
	])('WithSuccess : showSuccessMessages=%s → message de succès affiché=%s', async (showSuccessMessages, shown) => {
		const wrapper = mount(WithSuccess({ showSuccessMessages }))
		await flushPromises()

		expect(wrapper.text().includes('Sélection confirmée.')).toBe(shown)
	})

	it.each([
		[true, false],
		[false, true],
	])('DisableErrorHandling : disableErrorHandling=%s → erreur affichée=%s', async (disableErrorHandling, shown) => {
		const wrapper = mount(DisableErrorHandling({ disableErrorHandling }), { attachTo: document.body })
		await wrapper.find('form').trigger('submit')
		await flushPromises()

		expect(wrapper.find('.v-messages__message').exists()).toBe(shown)
	})

	it.each([
		['VFormVuetifyValidation', VFormVuetifyValidation],
		['SyFormVuetifyValidation', SyFormVuetifyValidation],
	])('%s : la règle Vuetify ne s\'applique qu\'avec useVuetifyValidation', async (_name, story) => {
		const withVuetify = mount(story(), { attachTo: document.body })
		await withVuetify.find('form').trigger('submit')
		await flushPromises()
		expect(withVuetify.text()).toContain('Une sélection est requise')

		const withoutVuetify = mount(story({ useVuetifyValidation: false }), { attachTo: document.body })
		await withoutVuetify.find('form').trigger('submit')
		await flushPromises()
		expect(withoutVuetify.text()).not.toContain('Une sélection est requise')
	})
})
