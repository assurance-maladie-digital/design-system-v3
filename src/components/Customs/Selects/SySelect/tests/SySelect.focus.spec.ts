import { beforeAll, describe, it, expect, vi } from 'vitest'
import { flushPromises, mount } from '@vue/test-utils'
import SySelect from '../SySelect.vue'

const items = [
	{ text: 'Option A', value: 'a' },
	{ text: 'Option B', value: 'b' },
]

// jsdom ne calcule pas `:focus-visible` : SySelect est un combobox. Le focus reste sur l'input
// (SyTextField, bordure primary) ; l'option active au clavier reçoit la classe `keyboard-focused`
// (ring DS primary, sans fond). Le seul focusable propre non couvert est le bouton clear
// (`<button>` natif). On vérifie ici ses prérequis structurels ; le rendu est couvert par le visuel.
describe('SySelect - Focus', () => {
	beforeAll(() => {
		Object.defineProperty(HTMLElement.prototype, 'scrollIntoView', { configurable: true, value: vi.fn() })
	})

	it('keeps DOM focus on the combobox while the active option changes', async () => {
		const wrapper = mount(SySelect, { props: { items, label: 'Option' }, attachTo: document.body })
		try {
			const input = wrapper.get('input')
			input.element.focus()
			await input.trigger('keydown', { key: 'ArrowDown' })
			await flushPromises()
			const listbox = document.querySelector<HTMLElement>('[role="listbox"]')
			expect(document.activeElement).toBe(input.element)
			expect(input.attributes('aria-controls')).toBe(listbox?.id)
			expect(document.getElementById(input.attributes('aria-activedescendant') ?? '')?.textContent).toContain('Option A')
			expect(listbox?.querySelectorAll('[role="option"][tabindex="-1"]')).toHaveLength(2)

			await input.trigger('keydown', { key: 'ArrowDown' })
			await flushPromises()
			expect(document.activeElement).toBe(input.element)
			expect(document.getElementById(input.attributes('aria-activedescendant') ?? '')?.textContent).toContain('Option B')
			expect(listbox?.querySelector('.keyboard-focused')?.textContent).toContain('Option B')
			expect(wrapper.emitted('update:modelValue')).toBeUndefined()

			await input.trigger('keydown', { key: 'Enter' })
			await flushPromises()
			expect(wrapper.emitted('update:modelValue')?.[0]).toEqual(['b'])
			expect(document.activeElement).toBe(input.element)
			expect(input.attributes('aria-activedescendant')).toBeUndefined()
		}
		finally {
			wrapper.unmount()
		}
	})

	it('commits on Tab without returning focus to the combobox', async () => {
		const next = document.createElement('button')
		document.body.append(next)
		const wrapper = mount(SySelect, { props: { items, label: 'Option' }, attachTo: document.body })
		try {
			const input = wrapper.get('input')
			input.element.focus()
			await input.trigger('keydown', { key: 'ArrowDown' })
			await input.trigger('keydown', { key: 'ArrowDown' })
			input.element.dispatchEvent(new KeyboardEvent('keydown', { key: 'Tab', bubbles: true }))
			next.focus()
			await flushPromises()
			expect(wrapper.emitted('update:modelValue')?.[0]).toEqual(['b'])
			expect(document.activeElement).toBe(next)
		}
		finally {
			wrapper.unmount()
			next.remove()
		}
	})

	it('closes on Escape without committing the active option', async () => {
		const wrapper = mount(SySelect, { props: { items, label: 'Option', modelValue: 'a' }, attachTo: document.body })
		try {
			const input = wrapper.get('input')
			input.element.focus()
			await input.trigger('keydown', { key: 'ArrowDown' })
			await input.trigger('keydown', { key: 'ArrowDown' })
			await input.trigger('keydown', { key: 'Escape' })
			await flushPromises()
			expect(input.attributes('aria-expanded')).toBe('false')
			expect(input.attributes('aria-activedescendant')).toBeUndefined()
			expect(document.activeElement).toBe(input.element)
			expect(wrapper.emitted('update:modelValue')).toBeUndefined()
		}
		finally {
			wrapper.unmount()
		}
	})

	it('does not toggle a selection on Tab in multiple mode', async () => {
		const wrapper = mount(SySelect, {
			props: { items, label: 'Options', multiple: true, modelValue: [] },
			attachTo: document.body,
		})
		try {
			const input = wrapper.get('input')
			input.element.focus()
			await input.trigger('keydown', { key: 'ArrowDown' })
			await input.trigger('keydown', { key: 'Tab' })
			await flushPromises()
			expect(wrapper.emitted('update:modelValue')).toBeUndefined()
			expect(input.attributes('aria-expanded')).toBe('false')
		}
		finally {
			wrapper.unmount()
		}
	})

	it('closes the open list on Escape from the clear button', async () => {
		const wrapper = mount(SySelect, {
			props: { items, label: 'Option', clearable: true, modelValue: 'a' },
			attachTo: document.body,
		})
		try {
			const input = wrapper.get('input')
			input.element.focus()
			await input.trigger('keydown', { key: 'ArrowDown' })
			await flushPromises()
			expect(input.attributes('aria-expanded')).toBe('true')

			const clear = wrapper.get<HTMLButtonElement>('.sy-select__clear-button')
			clear.element.focus()
			clear.element.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }))
			await flushPromises()
			expect(input.attributes('aria-expanded')).toBe('false')
			expect(wrapper.emitted('update:modelValue')).toBeUndefined()
		}
		finally {
			wrapper.unmount()
		}
	})

	it('commits the active option on Tab from the clear button', async () => {
		const next = document.createElement('button')
		document.body.append(next)
		const wrapper = mount(SySelect, {
			props: { items, label: 'Option', clearable: true, modelValue: 'a' },
			attachTo: document.body,
		})
		try {
			const input = wrapper.get('input')
			input.element.focus()
			await input.trigger('keydown', { key: 'ArrowDown' })
			await input.trigger('keydown', { key: 'ArrowDown' })

			const clear = wrapper.get<HTMLButtonElement>('.sy-select__clear-button')
			clear.element.focus()
			clear.element.dispatchEvent(new KeyboardEvent('keydown', { key: 'Tab', bubbles: true }))
			next.focus()
			await flushPromises()
			expect(wrapper.emitted('update:modelValue')?.[0]).toEqual(['b'])
			expect(input.attributes('aria-expanded')).toBe('false')
			expect(document.activeElement).toBe(next)
		}
		finally {
			wrapper.unmount()
			next.remove()
		}
	})

	it('renders the clear button as a focusable native button when clearable with a selection', () => {
		const wrapper = mount(SySelect, {
			props: { items, clearable: true, modelValue: 'a', label: 'Option' },
		})
		const clear = wrapper.find('.sy-select__clear-button')

		expect(clear.exists()).toBe(true)
		expect(clear.element.tagName).toBe('BUTTON')
		expect(clear.attributes('tabindex')).not.toBe('-1')
	})

	it('exposes a focusable combobox input (primary field border)', () => {
		const wrapper = mount(SySelect, {
			props: { items, label: 'Option' },
		})
		const input = wrapper.find('input')

		expect(input.exists()).toBe(true)
		expect(input.attributes('tabindex')).not.toBe('-1')
	})
})
