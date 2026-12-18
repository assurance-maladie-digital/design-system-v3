// @vitest-environment jsdom

import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import { axe } from 'vitest-axe'
import { assertNoA11yViolations } from '@tests/unit/accessibility/axeUtils'
import SyDatePicker from '../SyDatePicker.vue'

describe('SyDatePicker – accessibility (axe)', () => {
	it('has no obvious axe violations modal closed', async () => {
		const wrapper = mount(SyDatePicker, {
			props: {
				label: 'Select a date',
				modelValue: undefined,
			},
			attachTo: document.body,
		})

		const results = await axe(wrapper.element as HTMLElement)
		assertNoA11yViolations(results, 'SyDatePicker – closed')

		wrapper.unmount()
	})

	it('has no obvious axe violations days view open', async () => {
		const wrapper = mount(SyDatePicker, {
			props: {
				label: 'Select a date',
				modelValue: new Date(2023, 2, 3),
			},
			attachTo: document.body,
		})

		await wrapper.vm.$nextTick()
		await wrapper.vm.$nextTick()

		const toggleBtn = wrapper.find('.sy-date-picker-input__toggle-btn')
		await toggleBtn.trigger('click')

		const menu = document.body.querySelector('.sy-date-picker-menu') as HTMLElement
		const results = await axe(menu)
		assertNoA11yViolations(results, 'SyDatePicker – days view')

		wrapper.unmount()
	})

	it('has no obvious axe violations months view open', async () => {
		const wrapper = mount(SyDatePicker, {
			props: {
				label: 'Select a date',
				modelValue: new Date(2023, 2, 3),
				view: 'months',
			},
			attachTo: document.body,
		})

		await wrapper.vm.$nextTick()
		await wrapper.vm.$nextTick()

		const toggleBtn = wrapper.find('.sy-date-picker-input__toggle-btn')
		await toggleBtn.trigger('click')

		const menu = document.body.querySelector('.sy-date-picker-menu') as HTMLElement
		const results = await axe(menu)
		assertNoA11yViolations(results, 'SyDatePicker – months view')

		wrapper.unmount()
	})

	it('has no obvious axe violations years view open', async () => {
		const wrapper = mount(SyDatePicker, {
			props: {
				label: 'Select a date',
				modelValue: new Date(2023, 2, 3),
				view: 'years',
			},
			attachTo: document.body,
		})

		await wrapper.vm.$nextTick()
		await wrapper.vm.$nextTick()

		const toggleBtn = wrapper.find('.sy-date-picker-input__toggle-btn')
		await toggleBtn.trigger('click')

		const menu = document.body.querySelector('.sy-date-picker-menu') as HTMLElement
		const results = await axe(menu)
		assertNoA11yViolations(results, 'SyDatePicker – years view')

		wrapper.unmount()
	})

	it('has a valid dialog name with a custom header slot', async () => {
		const wrapper = mount(SyDatePicker, {
			props: {
				label: 'Select a date',
				modelValue: new Date(2023, 2, 3),
			},
			slots: {
				header: '<template #default="{ titleId }"><div class="custom-header" :id="titleId">Custom header</div></template>',
			},
			attachTo: document.body,
		})

		await wrapper.vm.$nextTick()
		await wrapper.vm.$nextTick()
		await wrapper.find('.sy-date-picker-input__toggle-btn').trigger('click')

		const dialog = document.body.querySelector('[role="dialog"]') as HTMLElement
		const labelledby = dialog.getAttribute('aria-labelledby')
		expect(labelledby).toBeTruthy()
		expect(dialog.querySelector(`#${labelledby}`)?.classList.contains('custom-header')).toBe(true)

		const results = await axe(dialog)
		assertNoA11yViolations(results, 'SyDatePicker – custom header')

		wrapper.unmount()
	})

	it('has a valid dialog name with a custom menu slot', async () => {
		const wrapper = mount(SyDatePicker, {
			props: {
				label: 'Select a date',
				modelValue: new Date(2023, 2, 3),
			},
			slots: {
				menu: '<template #default="{ titleId }"><div class="custom-menu" :id="titleId">Custom menu</div></template>',
			},
			attachTo: document.body,
		})

		await wrapper.vm.$nextTick()
		await wrapper.vm.$nextTick()
		await wrapper.find('.sy-date-picker-input__toggle-btn').trigger('click')

		const dialog = document.body.querySelector('[role="dialog"]') as HTMLElement
		const labelledby = dialog.getAttribute('aria-labelledby')
		expect(labelledby).toBeTruthy()
		expect(dialog.querySelector(`#${labelledby}`)?.classList.contains('custom-menu')).toBe(true)

		const results = await axe(dialog)
		assertNoA11yViolations(results, 'SyDatePicker – custom menu')

		wrapper.unmount()
	})
})
