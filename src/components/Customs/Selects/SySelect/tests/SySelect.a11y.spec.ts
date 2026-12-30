// @vitest-environment jsdom

import { beforeAll, describe, expect, it, vi } from 'vitest'
import { flushPromises, mount } from '@vue/test-utils'
import { axe } from 'vitest-axe'
import { assertNoA11yViolations } from '@tests/unit/accessibility/axeUtils'
import SySelect from '../SySelect.vue'

// Scénario d’accessibilité : select simple requis avec ouverture du menu.

describe('SySelect – accessibility (axe)', () => {
	beforeAll(() => {
		Object.defineProperty(HTMLElement.prototype, 'scrollIntoView', { configurable: true, value: vi.fn() })
	})

	it('n’annonce pas une autocomplétion et parcourt les options par préfixe', async () => {
		const wrapper = mount(SySelect, {
			props: { label: 'Pays', items: ['Banane', 'Belgique', 'Espagne'] },
			attachTo: document.body,
		})

		try {
			const input = wrapper.get('input')
			input.element.focus()
			expect(input.attributes('readonly')).toBeDefined()
			expect(input.attributes('aria-autocomplete')).toBeUndefined()
			await input.trigger('keydown', { key: 'b' })
			await flushPromises()
			const first = document.querySelector<HTMLElement>('[role="option"].keyboard-focused')
			expect(first?.textContent).toContain('Banane')
			await input.trigger('keydown', { key: 'e' })
			await flushPromises()
			const activeId = input.attributes('aria-activedescendant')
			expect(activeId && document.getElementById(activeId)?.textContent).toContain('Belgique')
			expect(document.activeElement).toBe(input.element)
			expect(document.getElementById(activeId ?? '')?.getAttribute('role')).toBe('option')

			// La listbox est ouverte : on couvre aussi cet état avec axe.
			const results = await axe(document.body)
			assertNoA11yViolations(results, 'SySelect – navigation clavier par préfixe', { ignoreRules: ['region'] })
		}
		finally {
			wrapper.unmount()
		}
	})

	it('does not reference a missing label when only aria-label is provided', async () => {
		const wrapper = mount(SySelect, {
			props: { label: '', items: ['5', '10'] },
			attrs: { 'aria-label': 'Lignes par page' },
			attachTo: document.body,
		})

		try {
			const input = wrapper.get('input')
			expect(input.attributes('aria-labelledby')).toBeUndefined()
			expect(input.attributes('aria-label')).toBe('Lignes par page')
			await input.trigger('keydown', { key: 'ArrowDown' })
			const list = document.querySelector('[role="listbox"]')
			expect(list).not.toBeNull()
			expect(list?.getAttribute('aria-labelledby')).toBeNull()
			expect(list?.getAttribute('aria-label')).toBe('Lignes par page')
			const results = await axe(document.body)
			assertNoA11yViolations(results, 'SySelect – external aria-label', { ignoreRules: ['region'] })
		}
		finally {
			wrapper.unmount()
		}
	})

	it('has no obvious axe violations for required select with opened menu', async () => {
		const items = [
			{ text: 'Option 1', value: '1' },
			{ text: 'Option 2', value: '2' },
		]

		const wrapper = mount(SySelect, {
			props: {
				items,
				label: 'Choisissez une option',
				required: true,
			},
			attachTo: document.body,
		})

		// Ouvrir le menu pour inclure la liste déroulante dans l’analyse axe
		const activator = wrapper.get('input')
		await activator.trigger('keydown', { key: 'ArrowDown' })
		await flushPromises()

		const input = wrapper.get('input')
		const labelId = input.attributes('aria-labelledby')
		expect(labelId).toBeTruthy()
		if (!labelId) throw new Error('Missing aria-labelledby on SySelect')
		expect(document.getElementById(labelId)?.textContent).toContain('Choisissez une option')
		expect(document.querySelector('[role="listbox"]')?.getAttribute('aria-labelledby')).toBe(labelId)

		const results = await axe(document.body)
		assertNoA11yViolations(results, 'SySelect – required select with menu open', {
			ignoreRules: ['region'],
		})

		wrapper.unmount()
	})

	// Le rôle combobox doit précéder l'aria-expanded de VMenu dès le premier rendu.
	it('exposes the combobox role on the first render', async () => {
		const wrapper = mount(SySelect, {
			props: { label: 'Choisissez une option', items: ['1', '2'] },
			attachTo: document.body,
		})

		// Le clone fige le DOM avant tout nextTick ou setTimeout du composant.
		const firstRender = wrapper.element.cloneNode(true) as HTMLElement
		wrapper.unmount()

		const input = firstRender.querySelector('input')
		expect(input?.getAttribute('role')).toBe('combobox')
		expect(input?.getAttribute('aria-expanded')).toBe('false')
		expect(input?.getAttribute('aria-haspopup')).toBe('listbox')
		expect(input?.hasAttribute('aria-owns')).toBe(false)

		document.body.appendChild(firstRender)
		try {
			const results = await axe(firstRender)
			assertNoA11yViolations(results, 'SySelect – first render', { ignoreRules: ['region'] })
		}
		finally {
			firstRender.remove()
		}
	})

	it('keeps the combobox state in sync once VMenu attributes are no longer rendered', async () => {
		const wrapper = mount(SySelect, {
			props: { label: 'Choisissez une option', items: ['1', '2'] },
			attachTo: document.body,
		})

		try {
			const input = wrapper.get('input')
			await input.trigger('keydown', { key: 'ArrowDown' })
			await flushPromises()

			const listbox = document.querySelector('[role="listbox"]')
			expect(input.attributes('aria-expanded')).toBe('true')
			expect(input.attributes('aria-controls')).toBe(listbox?.id)
			expect(input.attributes('aria-owns')).toBeUndefined()
		}
		finally {
			wrapper.unmount()
		}
	})
})
