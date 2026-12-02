import { afterEach, describe, expect, it, vi } from 'vitest'
import { enableAutoUnmount, flushPromises, mount } from '@vue/test-utils'
import { composeStories } from '@storybook/vue3-vite'
import * as stories from '../SyRadioGroup.stories'
import * as validationStories from '../validation/Validation.stories'

const { Required, Readonly } = composeStories(stories)
const { WithSuccess, DisableErrorHandling, VFormVuetifyValidation, SyFormVuetifyValidation } = composeStories(validationStories)

enableAutoUnmount(afterEach)

afterEach(() => {
	vi.unstubAllGlobals()
	vi.restoreAllMocks()
})

describe('SyRadioGroup stories', () => {
	it('Required pilote required via args et soumet avec un gestionnaire défini', async () => {
		// Regression: the static `required` attribute was redundant with args and the
		// onSubmit handler was referenced in the template without being declared.
		expect(Required.args.required).toBe(true)

		const alertSpy = vi.fn()
		vi.stubGlobal('alert', alertSpy)
		const wrapper = mount(Required())
		await flushPromises()

		await wrapper.find('input[type="radio"]').setValue(true)
		await wrapper.find('form').trigger('submit')
		await flushPromises()

		expect(alertSpy).toHaveBeenCalledWith('Formulaire valide !')
	})

	it('Readonly affiche le label piloté par les args', async () => {
		// Regression: the label was hardcoded after v-bind="args", so the label control had no effect.
		expect(Readonly.args.label).toBe('Radio en lecture seule')

		const wrapper = mount(Readonly())
		await flushPromises()
		expect(wrapper.text()).toContain('Radio en lecture seule')
	})

	it('WithSuccess pilote show-success-messages via args et affiche le message de succès', async () => {
		// Regression: show-success-messages was hardcoded after v-bind="args", so the control had no effect.
		expect(WithSuccess.args.showSuccessMessages).toBe(true)

		const wrapper = mount(WithSuccess())
		await flushPromises()
		expect(wrapper.text()).toContain('Sélection confirmée.')
	})

	it('DisableErrorHandling pilote disable-error-handling via args et n\'affiche aucune erreur à la soumission', async () => {
		// Regression: disable-error-handling was hardcoded after v-bind="args", so the control had no effect.
		expect(DisableErrorHandling.args.disableErrorHandling).toBe(true)

		const wrapper = mount(DisableErrorHandling(), { attachTo: document.body })
		await wrapper.find('form').trigger('submit')
		await flushPromises()

		expect(wrapper.find('.v-messages__message').exists()).toBe(false)
		expect(wrapper.find('.error-field').exists()).toBe(false)
	})

	it.each([
		['VFormVuetifyValidation', VFormVuetifyValidation],
		['SyFormVuetifyValidation', SyFormVuetifyValidation],
	])('%s pilote use-vuetify-validation via args et affiche l\'erreur Vuetify à la soumission', async (_name, story) => {
		// Regression: use-vuetify-validation was hardcoded after v-bind="args", so the control had no effect.
		expect(story.args.useVuetifyValidation).toBe(true)

		const wrapper = mount(story(), { attachTo: document.body })
		await wrapper.find('form').trigger('submit')
		await flushPromises()

		expect(wrapper.text()).toContain('Une sélection est requise')
	})
})
