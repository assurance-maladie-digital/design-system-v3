import { flushPromises, mount } from '@vue/test-utils'
import { describe, expect, it, vi } from 'vitest'
import DateTextInput from '../DateTextInput.vue'

describe('DateTextInput rapid keyboard input', () => {
	it.each([
		{ displayRange: false, digits: '15062026', expected: '15/06/2026' },
		{ displayRange: true, digits: '1506202620062026', expected: '15/06/2026 - 20/06/2026' },
	])('preserves every digit before the next animation frame (range=$displayRange)', async ({ displayRange, digits, expected }) => {
		// Plusieurs frappes peuvent précéder le prochain rafraîchissement du navigateur.
		const animationFrame = vi.spyOn(globalThis, 'requestAnimationFrame').mockImplementation(() => 0)
		const wrapper = mount(DateTextInput, {
			props: { label: 'Date', format: 'DD/MM/YYYY', displayRange },
		})

		try {
			const input = wrapper.get('input')
			await input.trigger('focus')
			for (const key of digits) {
				await input.trigger('keydown', { key })
				await flushPromises()
			}

			expect(input.element.value).toBe(expected)
			expect(input.element.selectionStart).toBe(expected.length)
			expect(wrapper.emitted('update:model-value')?.at(-1)?.[0]).toEqual(
				displayRange ? ['15/06/2026', '20/06/2026'] : expected,
			)

			const monthStart = displayRange ? 16 : 3
			input.element.setSelectionRange(monthStart, monthStart + 2)
			for (const key of ['Backspace', '0', '8']) {
				await input.trigger('keydown', { key })
				await flushPromises()
			}
			expect(input.element.value).toBe(displayRange ? '15/06/2026 - 20/08/2026' : '15/08/2026')
			expect(input.element.selectionStart).toBe(monthStart + 3)
			expect(wrapper.emitted('update:model-value')?.at(-1)?.[0]).toEqual(
				displayRange ? ['15/06/2026', '20/08/2026'] : '15/08/2026',
			)
		}
		finally {
			wrapper.unmount()
			animationFrame.mockRestore()
		}
	})

	it('keeps the incomplete-date error when blur follows an input update', async () => {
		const wrapper = mount(DateTextInput, { props: { label: 'Date', required: true } })
		try {
			const input = wrapper.get('input')
			await input.trigger('focus')
			await input.setValue('2/')
			await input.trigger('blur')
			await flushPromises()
			expect(input.attributes('aria-invalid')).toBe('true')
		}
		finally {
			wrapper.unmount()
		}
	})
})
