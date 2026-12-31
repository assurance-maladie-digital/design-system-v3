// @vitest-environment jsdom

import { describe, it, expect } from 'vitest'
import { flushPromises, mount } from '@vue/test-utils'
import { axe } from 'vitest-axe'
import { assertNoA11yViolations } from '@tests/unit/accessibility/axeUtils'
import SyTextField from '../SyTextField.vue'
import { nextTick } from 'vue'

// Scénario d’accessibilité : champ texte requis avec label explicite.

describe('SyTextField – accessibility (axe)', () => {
	it('has no obvious axe violations for required labelled text field', async () => {
		const wrapper = mount(SyTextField, {
			props: {
				label: 'Nom',
				modelValue: '',
				required: true,
				showSuccessMessages: true,
			},
		})

		const results = await axe(wrapper.element as HTMLElement)
		assertNoA11yViolations(results, 'SyTextField – required labelled field', {
			ignoreRules: ['region'],
		})
	})

	it.each([true, false])('keeps readonly semantics accessible with readonlyAppearance=%s', async (readonlyAppearance) => {
		const wrapper = mount(SyTextField, {
			props: { label: 'Nom', modelValue: 'Marie', readonly: true, readonlyAppearance },
		})
		expect(wrapper.get('input').attributes('readonly')).toBeDefined()
		expect(wrapper.get('input').attributes('disabled')).toBeUndefined()
		assertNoA11yViolations(await axe(wrapper.element as HTMLElement), 'SyTextField – readonly', {
			ignoreRules: ['region'],
		})
		wrapper.unmount()
	})

	it('has no obvious axe violations when loading is true', async () => {
		const wrapper = mount(SyTextField, {
			props: {
				label: 'Nom',
				modelValue: '',
				loading: true,
			},
		})

		const results = await axe(wrapper.element as HTMLElement)
		assertNoA11yViolations(results, 'SyTextField – loading state', {
			ignoreRules: ['region'],
		})
	})

	it('has no obvious axe violations for number input', async () => {
		const wrapper = mount(SyTextField, {
			props: {
				label: 'Montant',
				modelValue: '12.5',
				type: 'number',
				helpText: 'Saisissez un montant numerique',
			},
		})

		const results = await axe(wrapper.element as HTMLElement)
		assertNoA11yViolations(results, 'SyTextField – number input', {
			ignoreRules: ['region'],
		})
	})

	it('has no obvious axe violations for number input with spin buttons', async () => {
		const wrapper = mount(SyTextField, {
			props: {
				label: 'Quantité',
				modelValue: '5',
				type: 'number',
				areSpinButtonsHidden: false,
			},
		})

		const results = await axe(wrapper.element as HTMLElement)
		assertNoA11yViolations(results, 'SyTextField – number input with spin buttons', {
			ignoreRules: ['region'],
		})
	})

	it('has no obvious axe violations for number input in error state', async () => {
		const wrapper = mount(SyTextField, {
			props: {
				label: 'Prix',
				modelValue: '',
				type: 'number',
				required: true,
				isValidateOnBlur: true,
			},
		})

		const input = wrapper.find('input')
		await input.trigger('focus')
		await input.trigger('blur')
		await flushPromises()
		await nextTick()
		expect(wrapper.text()).toContain('Le champ Prix est requis.')
		const results = await axe(wrapper.element as HTMLElement)
		assertNoA11yViolations(results, 'SyTextField – number input error state', {
			ignoreRules: ['region'],
		})
	})

	it('has no obvious axe violations for tel input', async () => {
		const wrapper = mount(SyTextField, {
			props: {
				label: 'Telephone',
				modelValue: '+33 1 23 45 67 89',
				type: 'tel',
				helpText: 'Saisissez un numero de telephone',
			},
		})

		const results = await axe(wrapper.element as HTMLElement)
		assertNoA11yViolations(results, 'SyTextField – tel input', {
			ignoreRules: ['region'],
		})
	})

	it('keeps the helpText associated with the input when an error message is shown', async () => {
		const helpText = 'Format attendu : 10 chiffres'
		const wrapper = mount(SyTextField, {
			props: { label: 'Téléphone', helpText, required: true },
			attachTo: document.body,
		})
		await flushPromises()
		const input = wrapper.get('input')
		const describedTexts = () => (input.attributes('aria-describedby') ?? '')
			.split(/\s+/)
			.filter(Boolean)
			.map(id => wrapper.get(`[id="${id}"]`).text())

		// Sans erreur : le helpText occupe la zone de messages, associée au champ
		expect(describedTexts()).toEqual([helpText])

		await input.trigger('focus')
		await input.trigger('blur')
		await flushPromises()

		// Avec erreur : le helpText passe sous le champ et reste associé, après le message d'erreur
		expect(describedTexts()).toEqual(['Le champ Téléphone est requis.', helpText])
		// Il est rendu dans la zone de détails du champ, sous le message : il s'aligne sur le
		// champ, y compris lorsqu'une icône est placée à sa gauche
		expect(wrapper.find('.v-input__details .help-text-below').text()).toBe(helpText)
		assertNoA11yViolations(await axe(wrapper.element as HTMLElement), 'SyTextField – helpText with error', {
			ignoreRules: ['region'],
		})

		wrapper.unmount()
	})
})
