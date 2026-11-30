// @vitest-environment jsdom
import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import SyHeading from '../SyHeading.vue'

export const syHeadingRgaaCriteria = ['9.1'] as const

describe('SyHeading – executable RGAA contracts', () => {
	it('9.1 – renders the requested native heading level', () => {
		const wrapper = mount(SyHeading, { props: { level: 2 }, slots: { default: 'Titre de section' } })
		expect(wrapper.get('h2').text()).toBe('Titre de section')
	})

	it('9.1 – defaults to h2 and exposes no role override', () => {
		const wrapper = mount(SyHeading, { slots: { default: 'Titre' } })
		expect(wrapper.element.tagName).toBe('H2')
		expect(wrapper.attributes('role')).toBeUndefined()
	})

	it.each([1, 2, 3, 4, 5, 6] as const)('9.1 – renders a native h%i', (level) => {
		const wrapper = mount(SyHeading, { props: { level }, slots: { default: 'Titre' } })
		expect(wrapper.element.tagName).toBe(`H${level}`)
	})
})
