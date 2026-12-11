import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import RatingPicker from '../RatingPicker.vue'

const itemClass: Record<string, string> = {
	stars: '.sy-stars-picker__item',
	number: '.sy-number-picker__item',
	emotion: '.sy-emotion-picker__item',
}

// Les 3 pickers implémentent un pattern radio-group à roving tabindex : chaque option est un
// `role="radio"`, un seul est dans l'ordre de tabulation (`tabindex=0`), les autres `-1`, et la
// navigation se fait aux flèches. Le ring DS est porté par la CSS scoped de chaque picker (inset
// box-shadow pour les étoiles, outline primary pour nombres/émotions), couvert par le visuel. On
// valide ici le contrat de focusabilité.
describe('RatingPicker - Focus', () => {
	it.each(['stars', 'number', 'emotion'])(
		'exposes %s options as a roving-tabindex radio group',
		(type) => {
			const wrapper = mount(RatingPicker, { props: { type } })
			const items = wrapper.findAll(itemClass[type]!)

			expect(items.length).toBeGreaterThan(0)
			items.forEach((item) => {
				expect(item.attributes('role')).toBe('radio')
			})

			// Un seul élément focusable au clavier (tabindex=0), les autres retirés du flux (-1).
			const tabbable = items.filter(i => i.attributes('tabindex') === '0')
			const removed = items.filter(i => i.attributes('tabindex') === '-1')
			expect(tabbable.length).toBe(1)
			expect(removed.length).toBe(items.length - 1)
		},
	)

	// Motif radio (APG) : les flèches déplacent le focus et cochent la radio atteinte.
	describe.each(['stars', 'number', 'emotion'])('%s arrow keys', (type) => {
		it('select the next and previous options when the selection is not locked', async () => {
			const wrapper = mount(RatingPicker, {
				props: { type, lockAfterSelection: false, hideAlert: true },
				attachTo: document.body,
			})
			const items = wrapper.findAll(itemClass[type]!)
			const last = items.length

			await items[0]!.trigger('keydown', { key: 'ArrowRight' })
			expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual([2])
			expect(items[1]!.attributes('aria-checked')).toBe('true')
			expect(items[1]!.attributes('tabindex')).toBe('0')

			await items[1]!.trigger('keydown', { key: 'ArrowDown' })
			expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual([3])

			await items[0]!.trigger('keydown', { key: 'ArrowLeft' })
			expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual([last])
			expect(items[last - 1]!.attributes('aria-checked')).toBe('true')

			await items[last - 1]!.trigger('keydown', { key: 'ArrowUp' })
			expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual([last - 1])

			wrapper.unmount()
		})

		it('only move the focus when the selection is locked', async () => {
			const wrapper = mount(RatingPicker, {
				props: { type },
				attachTo: document.body,
			})
			const items = wrapper.findAll(itemClass[type]!)

			await items[0]!.trigger('keydown', { key: 'ArrowRight' })
			expect(wrapper.emitted('update:modelValue')).toBeUndefined()
			expect(items[1]!.attributes('tabindex')).toBe('0')
			expect(items[1]!.attributes('aria-checked')).toBe('false')

			wrapper.unmount()
		})

		it('do not select anything when readonly', async () => {
			const wrapper = mount(RatingPicker, {
				props: { type, readonly: true, lockAfterSelection: false },
				attachTo: document.body,
			})
			const items = wrapper.findAll(itemClass[type]!)

			await items[0]!.trigger('keydown', { key: 'ArrowRight' })
			expect(wrapper.emitted('update:modelValue')).toBeUndefined()

			wrapper.unmount()
		})
	})
})
