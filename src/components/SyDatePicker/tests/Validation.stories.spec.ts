import { enableAutoUnmount, flushPromises, mount } from '@vue/test-utils'
import { composeStories } from '@storybook/vue3-vite'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { nextTick } from 'vue'
import * as validationStories from '../doc/Validation.stories'

// Vitest can't compile MDX: the docs page attached to the main meta is stubbed
vi.mock('../doc/Accessibility.mdx', () => ({ default: {} }))

/**
 * Régression : la story NoValidateOnBlur ne gérait pas de modèle local. La valeur saisie
 * n'était jamais réinjectée dans le composant, le calendrier restait donc figé sur la
 * valeur initiale et une date choisie dans le calendrier ne mettait pas à jour le champ.
 */

const { NoValidateOnBlur } = composeStories(validationStories)

enableAutoUnmount(afterEach)

// The visual picker relies on timers (opening transition, "today")
beforeEach(() => {
	vi.useFakeTimers()
	vi.setSystemTime(new Date(2025, 8, 1))
})

afterEach(() => {
	vi.useRealTimers()
	document.body.innerHTML = ''
})

describe('SyDatePicker validation stories', () => {
	it('NoValidateOnBlur : une date saisie au clavier est reportée dans le calendrier', async () => {
		const wrapper = mount(NoValidateOnBlur(), { attachTo: document.body })
		const input = wrapper.find('input')

		await input.trigger('focus')
		await input.setValue('04/09/2020')
		await vi.runAllTimersAsync()
		await flushPromises()

		await nextTick()
		await nextTick()
		await wrapper.find('.sy-date-picker-input__toggle-btn').trigger('click')
		await nextTick()

		expect(wrapper.findComponent({ name: 'Calendar' }).find('[data-date="2020-09-04"]').exists()).toBe(true)
	})

	it('NoValidateOnBlur : une date choisie dans le calendrier met à jour le champ', async () => {
		const wrapper = mount(NoValidateOnBlur(), { attachTo: document.body })

		await vi.runAllTimersAsync()
		await flushPromises()
		await nextTick()
		await nextTick()
		await wrapper.find('.sy-date-picker-input__toggle-btn').trigger('click')
		await nextTick()

		await wrapper.findComponent({ name: 'Calendar' }).find('[data-date="2025-09-10"]').trigger('click')
		await vi.runAllTimersAsync()
		await flushPromises()

		expect(wrapper.find('input').element.value).toBe('10/09/2025')
	})
})
