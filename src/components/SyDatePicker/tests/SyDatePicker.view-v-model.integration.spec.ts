import { mount } from '@vue/test-utils'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { nextTick } from 'vue'
import SyDatePicker from '../SyDatePicker.vue'

type PickerView = 'days' | 'months' | 'years'

type PickerProps = {
	label: string
	modelValue: Date
	initialView?: PickerView
	view?: PickerView
}

async function mountAndOpen(props: PickerProps) {
	const wrapper = mount(SyDatePicker, {
		props,
		attachTo: document.body,
	})

	await nextTick()
	await nextTick()
	await wrapper.find('.sy-date-picker-input__toggle-btn').trigger('click')

	return wrapper
}

function getElement(selector: string): HTMLElement {
	const element = document.body.querySelector<HTMLElement>(selector)
	expect(element).not.toBeNull()
	return element!
}

describe('SyDatePicker – v-model:view integration', () => {
	afterEach(() => {
		vi.useRealTimers()
		document.body.innerHTML = ''
	})

	it('should default to days view when view prop is not provided', async () => {
		const wrapper = await mountAndOpen({
			label: 'Select a date',
			modelValue: new Date(2026, 11, 15),
		})

		const monthSelector = getElement('.visual-picker-month-btn')
		const yearSelector = getElement('.visual-picker-year-btn')

		// In days view, month and year buttons are visible and have aria-pressed="false"
		expect(monthSelector?.getAttribute('aria-pressed')).toBe('false')
		expect(yearSelector?.getAttribute('aria-pressed')).toBe('false')

		// Calendar grid should be visible
		const calendarGrid = document.body.querySelector('table')
		expect(calendarGrid).not.toBeNull()

		wrapper.unmount()
	})

	it('should start in months view when initialView is set to months', async () => {
		const wrapper = await mountAndOpen({
			label: 'Select a date',
			modelValue: new Date(2026, 11, 15),
			initialView: 'months',
		})

		const monthSelector = getElement('.visual-picker-month-btn')
		expect(monthSelector?.getAttribute('aria-pressed')).toBe('true')

		// Month grid should be visible, not calendar
		const monthGrid = document.body.querySelector('.month-selector')
		expect(monthGrid).not.toBeNull()

		// Calendar grid should not be visible
		const calendarGrid = document.body.querySelector('table')
		expect(calendarGrid).toBeNull()

		wrapper.unmount()
	})

	it('should start in years view when initialView is set to years', async () => {
		const wrapper = await mountAndOpen({
			label: 'Select a date',
			modelValue: new Date(2026, 11, 15),
			initialView: 'years',
		})

		const yearSelector = getElement('.visual-picker-year-btn')
		expect(yearSelector?.getAttribute('aria-pressed')).toBe('true')

		// Year grid should be visible, not calendar or month grid
		const yearGrid = document.body.querySelector('.year-selector')
		expect(yearGrid).not.toBeNull()

		// Calendar grid should not be visible
		const calendarGrid = document.body.querySelector('table')
		expect(calendarGrid).toBeNull()

		wrapper.unmount()
	})

	it('should emit update:view when clicking month selector button', async () => {
		const wrapper = await mountAndOpen({
			label: 'Select a date',
			modelValue: new Date(2026, 11, 15),
		})

		const monthSelector = getElement('.visual-picker-month-btn')
		monthSelector.click()
		await nextTick()

		// Should emit update:view with 'months'
		const emitted = wrapper.emitted('update:view')
		expect(emitted).toBeDefined()
		expect(emitted?.length).toBeGreaterThan(0)
		// The first emission should be to 'months'
		const firstEmit = emitted![0]
		expect(firstEmit).toEqual(['months'])

		// After switching to months, clicking again should return to days
		const monthSelectorAfter = getElement('.visual-picker-month-btn')
		await monthSelectorAfter.click()
		await nextTick()

		// Should emit update:view with 'days' (toggling back)
		expect(wrapper.emitted('update:view')?.length).toBeGreaterThan(1)

		wrapper.unmount()
	})

	it('should emit update:view when clicking year selector button', async () => {
		const wrapper = await mountAndOpen({
			label: 'Select a date',
			modelValue: new Date(2026, 11, 15),
		})

		const yearSelector = getElement('.visual-picker-year-btn')
		yearSelector.click()
		await nextTick()

		// Should emit update:view with 'years'
		const emitted = wrapper.emitted('update:view')
		expect(emitted).toBeDefined()
		expect(emitted?.length).toBeGreaterThan(0)
		const firstEmit = emitted![0]
		expect(firstEmit).toEqual(['years'])

		wrapper.unmount()
	})

	it('should reset to initialView when reopening the picker', async () => {
		const wrapper = await mountAndOpen({
			label: 'Select a date',
			modelValue: new Date(2026, 11, 15),
			initialView: 'months',
			view: 'days',
		})

		// Should start in initialView (months)
		let monthSelector = getElement('.visual-picker-month-btn')
		expect(monthSelector?.getAttribute('aria-pressed')).toBe('true')

		// Switch to years view by clicking year button
		const yearSelectorBtn = getElement('.visual-picker-year-btn')
		yearSelectorBtn.click()
		await nextTick()

		// Now should be in years view
		let yearSelector = getElement('.visual-picker-year-btn')
		expect(yearSelector?.getAttribute('aria-pressed')).toBe('true')

		// Close the picker
		const closeBtn = getElement('[data-close-picker]')
		closeBtn.click()
		await nextTick()

		// Reopen the picker - should reset to initialView (months), not stay in years
		await wrapper.find('.sy-date-picker-input__toggle-btn').trigger('click')
		await nextTick()

		monthSelector = getElement('.visual-picker-month-btn')
		yearSelector = getElement('.visual-picker-year-btn')
		expect(monthSelector?.getAttribute('aria-pressed')).toBe('true')
		expect(yearSelector?.getAttribute('aria-pressed')).toBe('false')

		wrapper.unmount()
	})

	it('should emit update:view with correct value for each view transition', async () => {
		const wrapper = await mountAndOpen({
			label: 'Select a date',
			modelValue: new Date(2026, 11, 15),
		})

		// Click month selector -> should go to months view
		const monthSelector = getElement('.visual-picker-month-btn')
		monthSelector.click()
		await nextTick()

		let emitted = wrapper.emitted('update:view')
		expect(emitted?.length).toBeGreaterThanOrEqual(1)
		expect(emitted?.[0]).toEqual(['months'])

		// From months view, click year selector -> should go to years view
		const yearSelector = getElement('.visual-picker-year-btn')
		yearSelector.click()
		await nextTick()

		emitted = wrapper.emitted('update:view')
		expect(emitted?.length).toBeGreaterThanOrEqual(2)
		expect(emitted?.[1]).toEqual(['years'])

		// From years view, click year selector again -> should return to days view
		yearSelector.click()
		await nextTick()

		emitted = wrapper.emitted('update:view')
		expect(emitted?.length).toBeGreaterThanOrEqual(3)
		expect(emitted?.[2]).toEqual(['days'])

		wrapper.unmount()
	})
})
