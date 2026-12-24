import { DOMWrapper, mount } from '@vue/test-utils'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { nextTick } from 'vue'
import SyDatePickerComponent from '../SyDatePicker.vue'

async function openMenu(wrapper: Awaited<ReturnType<typeof mount>>) {
	await nextTick()
	await nextTick()

	const toggleBtn = wrapper.find('.sy-date-picker-input__toggle-btn')
	await toggleBtn.trigger('click')
	await nextTick()
}

describe('SyDatePicker range mode', () => {
	afterEach(() => {
		// A failed test stops before its unmount: its menu must not stay in the body,
		// where the next test would find it through document.body.querySelector
		document.body.innerHTML = ''
	})

	it('should render the range input and emit a tuple when a valid range is typed', async () => {
		const wrapper = mount(SyDatePickerComponent, {
			props: {
				label: 'Période',
				mode: 'range',
			},
		})

		const input = wrapper.find('input')
		await input.setValue('03/09/2025 - 10/09/2025')

		expect(wrapper.emitted('update:modelValue')).toEqual([
			[[new Date(2025, 8, 3), new Date(2025, 8, 10)]],
		])
		expect(input.element.value).toBe('03/09/2025 - 10/09/2025')

		wrapper.unmount()
	})

	it('should not crash when the visual calendar opens with a range modelValue', async () => {
		vi.useFakeTimers()
		const wrapper = mount(SyDatePickerComponent, {
			props: {
				label: 'Période',
				mode: 'range',
				modelValue: [new Date(2025, 8, 3), new Date(2025, 8, 10)],
			},
			attachTo: document.body,
		})

		await openMenu(wrapper)

		expect(document.body.querySelector('.sy-date-picker-menu')).toBeTruthy()
		expect(wrapper.find('input').element.value).toBe('03/09/2025 - 10/09/2025')
		expect(wrapper.findComponent({ name: 'Calendar' }).exists()).toBeTruthy()

		wrapper.unmount()
	})

	it('should allow selecting a range through the graphical calendar', async () => {
		vi.useFakeTimers()
		const wrapper = mount(SyDatePickerComponent, {
			props: {
				label: 'Période',
				mode: 'range',
				modelValue: [new Date(2025, 8, 3), new Date(2025, 8, 10)],
			},
			attachTo: document.body,
		})

		await openMenu(wrapper)

		const startDay = wrapper.findComponent({ name: 'Calendar' }).find('[data-date="2025-09-03"]')
		const endDay = wrapper.findComponent({ name: 'Calendar' }).find('[data-date="2025-09-10"]')

		await startDay.trigger('click')
		await endDay.trigger('click')
		await nextTick()

		// The model carries the range in progress, then the complete range
		expect(wrapper.emitted('update:modelValue')).toEqual([
			[[new Date(2025, 8, 3), undefined]],
			[[new Date(2025, 8, 3), new Date(2025, 8, 10)]],
		])
		expect(wrapper.find('input').element.value).toBe('03/09/2025 - 10/09/2025')

		wrapper.unmount()
	})

	it('should work in range mode without a parent ref bound to v-model', async () => {
		vi.useFakeTimers()
		vi.setSystemTime(new Date(2025, 8, 1))
		const wrapper = mount(SyDatePickerComponent, {
			props: {
				label: 'Période',
				mode: 'range',
			},
			attachTo: document.body,
		})

		await openMenu(wrapper)

		const startDay = wrapper.findComponent({ name: 'Calendar' }).find('[data-date="2025-09-03"]')
		const endDay = wrapper.findComponent({ name: 'Calendar' }).find('[data-date="2025-09-10"]')

		await startDay.trigger('click')
		await endDay.trigger('click')
		await nextTick()

		expect(wrapper.emitted('update:modelValue')).toEqual([
			[[new Date(2025, 8, 3), undefined]],
			[[new Date(2025, 8, 3), new Date(2025, 8, 10)]],
		])
		expect(wrapper.find('input').element.value).toBe('03/09/2025 - 10/09/2025')

		wrapper.unmount()
	})

	it('should close the menu on Escape and keep the range in progress', async () => {
		vi.useFakeTimers()
		vi.setSystemTime(new Date(2025, 8, 1))
		const wrapper = mount(SyDatePickerComponent, {
			props: {
				label: 'Période',
				mode: 'range',
			},
			attachTo: document.body,
		})

		await openMenu(wrapper)
		const calendar = wrapper.findComponent({ name: 'Calendar' })
		const selectedDays = () => calendar.findAll('[aria-selected="true"]').map(day => day.attributes('data-date'))

		await calendar.find('[data-date="2025-09-03"]').trigger('click')
		// The picked start is the selection in progress
		expect(selectedDays()).toEqual(['2025-09-03'])

		await calendar.find('[data-date="2025-09-03"]').trigger('keydown', { key: 'Escape' })

		// Escape reaches the menu while a range is pending: it closes the menu
		expect(wrapper.emitted('update:open')?.at(-1)).toEqual([false])

		await openMenu(wrapper)
		// The selection in progress is not cancelled: the picked start is still pending
		expect(selectedDays()).toEqual(['2025-09-03'])
		expect(wrapper.emitted('update:modelValue')).toEqual([
			[[new Date(2025, 8, 3), undefined]],
		])

		await calendar.find('[data-date="2025-09-10"]').trigger('click')
		await nextTick()

		// The next day completes the range started before Escape
		expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual([
			[new Date(2025, 8, 3), new Date(2025, 8, 10)],
		])

		wrapper.unmount()
	})

	it('should start the range with the "today" button and complete it with a calendar day', async () => {
		vi.useFakeTimers()
		vi.setSystemTime(new Date(2025, 8, 1))
		const wrapper = mount(SyDatePickerComponent, {
			props: {
				label: 'Période',
				mode: 'range',
			},
			attachTo: document.body,
		})

		await openMenu(wrapper)
		const calendar = wrapper.findComponent({ name: 'Calendar' })

		await new DOMWrapper(document.body.querySelector('.month-picker-footer__current-month-btn')!).trigger('click')
		const today = calendar.find('[data-date="2025-09-01"]')

		// The range is incomplete: today is the pending start, carried by the model
		expect(today.attributes('aria-selected')).toBe('true')
		expect(wrapper.emitted('update:modelValue')).toEqual([
			[[new Date(2025, 8, 1), undefined]],
		])

		await calendar.find('[data-date="2025-09-10"]').trigger('click')
		await nextTick()

		// The complete range is reported once
		expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual([
			[new Date(2025, 8, 1), new Date(2025, 8, 10)],
		])

		wrapper.unmount()
	})

	it('should report the range started with the "today" button to the model, like a calendar day', async () => {
		// Regression: the start picked with "today" stayed out of the model, unlike a start picked
		// in the calendar: its owner was never told that a selection started
		vi.useFakeTimers()
		vi.setSystemTime(new Date(2025, 8, 1))
		const wrapper = mount(SyDatePickerComponent, {
			props: {
				label: 'Période',
				mode: 'range',
				// The picker opens on October, "today" is in September
				modelValue: [new Date(2025, 9, 1), new Date(2025, 9, 5)],
			},
			attachTo: document.body,
		})

		await openMenu(wrapper)
		const calendar = wrapper.findComponent({ name: 'Calendar' })
		expect(calendar.find('.sy-calendar').attributes('aria-label')).toBe('octobre 2025')

		await new DOMWrapper(document.body.querySelector('.month-picker-footer__current-month-btn')!).trigger('click')
		await nextTick()

		expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual([[new Date(2025, 8, 1), undefined]])
		expect(wrapper.find('input').element.value).toBe('01/09/2025 - ')
		// The calendar follows the range in progress to today's month
		expect(calendar.find('.sy-calendar').attributes('aria-label')).toBe('septembre 2025')
		expect(calendar.find('[data-date="2025-09-01"]').attributes('aria-selected')).toBe('true')

		await calendar.find('[data-date="2025-09-10"]').trigger('click')
		await nextTick()

		expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual([[new Date(2025, 8, 1), new Date(2025, 8, 10)]])

		wrapper.unmount()
	})

	it('should keep the range in progress when the menu is closed without picking the end', async () => {
		vi.useFakeTimers()
		vi.setSystemTime(new Date(2025, 8, 1))
		const wrapper = mount(SyDatePickerComponent, {
			props: {
				label: 'Période',
				mode: 'range',
				modelValue: [new Date(2025, 8, 1), new Date(2025, 8, 5)],
			},
			attachTo: document.body,
		})

		await openMenu(wrapper)
		const calendar = wrapper.findComponent({ name: 'Calendar' })
		const selectedDays = () => calendar.findAll('[aria-selected="true"]').map(day => day.attributes('data-date'))

		await calendar.find('[data-date="2025-09-10"]').trigger('click')
		expect(selectedDays()).toEqual(['2025-09-10'])

		await new DOMWrapper(document.body.querySelector('.sy-date-picker-menu__close-btn')!).trigger('click')
		await openMenu(wrapper)

		// The model carries the range in progress: the start picked before closing is still pending
		expect(selectedDays()).toEqual(['2025-09-10'])
		expect(wrapper.find('input').element.value).toBe('10/09/2025 - ')

		await calendar.find('[data-date="2025-09-12"]').trigger('click')
		await nextTick()

		expect(wrapper.emitted('update:modelValue')).toEqual([
			[[new Date(2025, 8, 10), undefined]],
			[[new Date(2025, 8, 10), new Date(2025, 8, 12)]],
		])

		wrapper.unmount()
	})

	it('should keep the committed range when readonly', async () => {
		vi.useFakeTimers()
		vi.setSystemTime(new Date(2025, 8, 1))
		const wrapper = mount(SyDatePickerComponent, {
			props: {
				label: 'Période',
				mode: 'range',
				readonly: true,
				modelValue: [new Date(2025, 8, 1), new Date(2025, 8, 5)],
			},
			attachTo: document.body,
		})

		await openMenu(wrapper)
		const calendar = wrapper.findComponent({ name: 'Calendar' })

		await calendar.find('[data-date="2025-09-20"]').trigger('click')

		expect(calendar.findAll('[aria-selected="true"]').map(day => day.attributes('data-date'))).toEqual(['2025-09-01', '2025-09-05'])
		expect(wrapper.emitted('update:modelValue')).toBeUndefined()

		wrapper.unmount()
	})
})

describe('SyDatePicker multiple mode', () => {
	it('emits an array when valid dates are typed', async () => {
		const wrapper = mount(SyDatePickerComponent, {
			props: {
				label: 'Dates',
				mode: 'multiple',
				separator: ', ',
			},
		})

		await wrapper.find('input').setValue('03/09/2025, 10/09/2025, 15/09/2025')

		expect(wrapper.emitted('update:modelValue')).toEqual([[
			[new Date(2025, 8, 3), new Date(2025, 8, 10), new Date(2025, 8, 15)],
		]])

		wrapper.unmount()
	})

	it('formats selected dates and toggles their visual selection', async () => {
		vi.useFakeTimers()
		const wrapper = mount(SyDatePickerComponent, {
			props: {
				label: 'Dates',
				mode: 'multiple',
				modelValue: [new Date(2025, 8, 3)],
			},
			attachTo: document.body,
		})

		expect(wrapper.find('input').element.value).toBe('03/09/2025')
		await openMenu(wrapper)

		const calendar = wrapper.findComponent({ name: 'Calendar' })
		await calendar.find('[data-date="2025-09-10"]').trigger('click')
		await nextTick()

		expect(wrapper.emitted('update:modelValue')).toEqual([[
			[new Date(2025, 8, 3), new Date(2025, 8, 10)],
		]])
		expect(document.body.querySelector('.sy-date-picker-menu')).toBeTruthy()

		await wrapper.setProps({ modelValue: [new Date(2025, 8, 3), new Date(2025, 8, 10)] })
		await calendar.find('[data-date="2025-09-03"]').trigger('click')
		await nextTick()

		expect(wrapper.emitted('update:modelValue')).toEqual([[
			[new Date(2025, 8, 3), new Date(2025, 8, 10)],
		], [
			[new Date(2025, 8, 10)],
		]])

		wrapper.unmount()
	})
})
