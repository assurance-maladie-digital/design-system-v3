import { describe, it, expect, vi, afterEach, beforeEach } from 'vitest'
import { mount, shallowMount } from '@vue/test-utils'
import { defineComponent, h } from 'vue'

import CopyBtn from '../CopyBtn.vue'

describe('CopyBtn', () => {
	const copy = vi.fn()

	beforeEach(() => {
		const navigator = {
			clipboard: {
				writeText: copy,
			},
		} as unknown as Navigator

		vi.spyOn(window, 'navigator', 'get').mockReturnValue(navigator)

		vi.useFakeTimers()
	})

	afterEach(() => {
		vi.restoreAllMocks()
	})

	it('renders correctly', () => {
		const wrapper = shallowMount(CopyBtn, {
			propsData: {
				ariaLabel: 'test',
				textToCopy: 'test',
			},
		})

		expect(wrapper.html()).toMatchSnapshot()
	})

	it('copies the text to the clipboard', async () => {
		const wrapper = mount(CopyBtn, {
			propsData: {
				ariaLabel: 'test',
				textToCopy: 'test',
			},
		})

		await wrapper.find('[data-test-id="copy-btn"]').trigger('click')

		expect(copy).toHaveBeenCalledWith('test')

		await wrapper.setProps({
			textToCopy: () => 'function test',
		})

		await wrapper.find('[data-test-id="copy-btn"]').trigger('click')

		expect(copy).toHaveBeenCalledWith('function test')
	})

	it('shows a tooltip when the text is copied', async () => {
		const wrapper = mount(CopyBtn, {
			propsData: {
				ariaLabel: 'test',
				textToCopy: 'test',
				tooltipDuration: 100,
			},
		})

		await wrapper.find('[data-test-id="copy-btn"]').trigger('click')

		expect(wrapper.vm.tooltip).toBeTruthy()

		vi.advanceTimersByTime(101) // tooltipDuration + 1ms pour être sûr

		expect(wrapper.vm.tooltip).toBeFalsy()
	})

	it('does not show a tooltip when the text is copied but hide-tooltip is true', async () => {
		const wrapper = mount(CopyBtn, {
			propsData: {
				ariaLabel: 'test',
				textToCopy: 'test',
				hideTooltip: true,
			},
		})

		await wrapper.find('[data-test-id="copy-btn"]').trigger('click')

		expect(wrapper.vm.tooltip).toBeFalsy()
	})

	it('removes spaces in the text', async () => {
		const wrapper = mount(CopyBtn, {
			propsData: {
				ariaLabel: 'test',
				textToCopy: 'text with spaces',
				separatorsToRemove: ' ',
			},
		})

		await wrapper.find('[data-test-id="copy-btn"]').trigger('click')

		expect(copy).toHaveBeenCalledWith('textwithspaces')
	})

	it('removes all types of whitespace', async () => {
		const wrapper = mount(CopyBtn, {
			propsData: {
				ariaLabel: 'test',
				textToCopy: 'text with\tspaces\nand\rtabs',
				separatorsToRemove: ' ',
			},
		})

		await wrapper.find('[data-test-id="copy-btn"]').trigger('click')

		expect(copy).toHaveBeenCalledWith('textwithspacesandtabs')
	})

	it('removes specified separator when separatorsToRemove is a string', async () => {
		const wrapper = mount(CopyBtn, {
			propsData: {
				ariaLabel: 'test',
				textToCopy: 'FR76-3000-4000-0300',
				separatorsToRemove: '-',
			},
		})

		await wrapper.find('[data-test-id="copy-btn"]').trigger('click')

		expect(copy).toHaveBeenCalledWith('FR76300040000300')
	})

	it('removes multiple separators when separatorsToRemove is an array', async () => {
		const wrapper = mount(CopyBtn, {
			propsData: {
				ariaLabel: 'test',
				textToCopy: '+33 (0)6.12.34.56',
				separatorsToRemove: ['+', '(', ')', '.'],
			},
		})

		await wrapper.find('[data-test-id="copy-btn"]').trigger('click')

		expect(copy).toHaveBeenCalledWith('3306123456')
	})

	it('handles special regex characters in separators correctly', async () => {
		const wrapper = mount(CopyBtn, {
			propsData: {
				ariaLabel: 'test',
				textToCopy: 'text.with*special[chars]',
				separatorsToRemove: ['.', '*', '[', ']'],
			},
		})

		await wrapper.find('[data-test-id="copy-btn"]').trigger('click')

		expect(copy).toHaveBeenCalledWith('textwithspecialchars')
	})

	it('removes separators', async () => {
		const wrapper = mount(CopyBtn, {
			propsData: {
				ariaLabel: 'test',
				textToCopy: 'FR76-3000-4000',
				separatorsToRemove: '-',
			},
		})

		await wrapper.find('[data-test-id="copy-btn"]').trigger('click')

		expect(copy).toHaveBeenCalledWith('FR7630004000')
	})

	// RGAA : deux instances posées sur le même écran ne doivent pas partager l'id
	// du conteneur. useId() étant propre à chaque app, les deux instances sont
	// montées dans le même composant hôte pour reproduire le cas réel.
	it('generates a unique container id per instance', () => {
		const wrapper = mount(defineComponent({
			setup: () => () => [
				h(CopyBtn, { textToCopy: 'a' }),
				h(CopyBtn, { textToCopy: 'b' }),
			],
		}))

		const ids = wrapper.findAll('.sy-copy-btn').map(el => el.attributes('id'))
		expect(ids).toHaveLength(2)
		expect(ids.every(id => id?.startsWith('copy-btn-'))).toBe(true)
		expect(new Set(ids).size).toBe(2)

		wrapper.unmount()
	})
})

// Le ring de focus vient de l'override global (_btns.scss) : jsdom ne calcule pas
// :focus-visible, on vérifie le prérequis — un <button> natif focusable.
describe('CopyBtn - focus', () => {
	it('renders a native <button> so the global focus ring applies', () => {
		const wrapper = mount(CopyBtn, { props: { textToCopy: 'Texte' } })
		expect(wrapper.get('.v-btn').element.tagName).toBe('BUTTON')
		wrapper.unmount()
	})

	it('is focusable', () => {
		const wrapper = mount(CopyBtn, { props: { textToCopy: 'Texte' }, attachTo: document.body })
		const button = wrapper.get('.v-btn').element as HTMLButtonElement
		button.focus()
		expect(document.activeElement).toBe(button)
		wrapper.unmount()
	})
})
