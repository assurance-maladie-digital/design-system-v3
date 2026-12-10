import { mount } from '@vue/test-utils'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { nextTick } from 'vue'
import SyDatePicker from '../SyDatePicker.vue'

describe('SyDatePicker props integration', () => {
	afterEach(() => {
		vi.useRealTimers()
		document.body.innerHTML = ''
	})

	it('forwards root attributes and listeners to the text field only', async () => {
		const onBlur = vi.fn()
		const wrapper = mount(SyDatePicker, {
			props: {
				'label': 'Date',
				'autocomplete': 'bday',
				'data-tracking-id': 'start-date',
				onBlur,
			},
		})

		const input = wrapper.find('input')
		expect(input.attributes('autocomplete')).toBe('bday')
		expect(wrapper.find('[data-tracking-id="start-date"]').exists()).toBe(true)
		expect(wrapper.find('.sy-date-picker').attributes('data-tracking-id')).toBeUndefined()

		await input.trigger('blur')
		expect(onBlur).toHaveBeenCalledTimes(1)

		wrapper.unmount()
	})

	it('uses overridden locales in the input, popup controls and required validation', async () => {
		const wrapper = mount(SyDatePicker, {
			props: {
				label: 'Date de début',
				required: true,
				locales: {
					btnLabel: 'Open calendar',
					previousMonthBtnLabel: 'Previous month',
					closeBtnLabel: 'Close',
					closeBtnAriaLabel: 'Close calendar',
					fieldRequired: (label?: string) => `${label} is mandatory.`,
				},
			},
			attachTo: document.body,
		})

		const input = wrapper.find('input')
		await input.trigger('focus')
		await input.trigger('blur')
		expect(wrapper.find('.v-input__details').text()).toContain('Date de début is mandatory.')

		await nextTick()
		await nextTick()
		const toggle = wrapper.find('.sy-date-picker-input__toggle-btn')
		expect(toggle.attributes('aria-label')).toBe('Open calendar')
		await toggle.trigger('click')
		await nextTick()

		expect(document.body.querySelector('.sy-date-picker-header__nav--prev')?.getAttribute('aria-label')).toBe('Previous month')
		const closeButton = document.body.querySelector('[data-close-picker]')
		expect(closeButton?.textContent).toContain('Close')
		expect(closeButton?.getAttribute('aria-label')).toBe('Close calendar')

		wrapper.unmount()
	})

	it('applies the locales overrides to the days grid (keyboard instructions and range announcement)', async () => {
		vi.useFakeTimers()
		vi.setSystemTime(new Date(2026, 11, 9))
		const wrapper = mount(SyDatePicker, {
			props: {
				label: 'Période',
				mode: 'range',
				locales: {
					calendarInstructions: 'Use the arrow keys to move, Space to select.',
					rangeSelected: (start: string, end: string) => `Range selected: ${start} to ${end}`,
					rangeStartLabel: day => `Start of range, ${day.day} ${day.dayName}`,
				},
			},
			attachTo: document.body,
		})

		await nextTick()
		await nextTick()
		await wrapper.find('.sy-date-picker-input__toggle-btn').trigger('click')
		await nextTick()

		const menu = document.body.querySelector('.sy-date-picker-menu') as HTMLElement
		const grid = menu.querySelector('table') as HTMLElement
		const instructionsId = grid.getAttribute('aria-describedby') as string
		expect(document.getElementById(instructionsId)?.textContent?.trim()).toBe('Use the arrow keys to move, Space to select.')

		;(menu.querySelector('[data-date="2026-12-02"]') as HTMLElement).click()
		await nextTick()
		;(menu.querySelector('[data-date="2026-12-15"]') as HTMLElement).click()
		await nextTick()

		expect(menu.querySelector('[data-date="2026-12-02"]')?.getAttribute('aria-label')).toBe('Start of range, 2 mercredi')
		expect(menu.querySelector('[aria-live]')?.textContent?.trim()).toBe('Range selected: 02/12/2026 to 15/12/2026')

		wrapper.unmount()
	})

	it.each([
		['explicit prop', 'en-US', 'en-US'],
		['design system default', undefined, 'fr-FR'],
	])('exposes the runtime locale in the input slot props (%s)', (_, localeProp, expectedLocale) => {
		const wrapper = mount(SyDatePicker, {
			props: {
				label: 'Date',
				...(localeProp ? { locale: localeProp } : {}),
			},
			slots: {
				// A custom input field receives the runtime locale through inputProps
				input: '<template #input="props"><span class="locale-probe">{{ props.inputProps.locale }}</span></template>',
			},
		})

		expect(wrapper.find('.locale-probe').text()).toBe(expectedLocale)

		wrapper.unmount()
	})

	it('renders the months panel in the language of the locale prop', async () => {
		vi.useFakeTimers()
		vi.setSystemTime(new Date(2025, 8, 1))
		const wrapper = mount(SyDatePicker, {
			props: {
				label: 'Date',
				locale: 'en-US',
			},
			attachTo: document.body,
		})

		await nextTick()
		await nextTick()
		await wrapper.find('.sy-date-picker-input__toggle-btn').trigger('click')
		await nextTick()

		const monthBtn = wrapper.findComponent({ name: 'SyDatePickerHeader' }).find('.visual-picker-month-btn')
		await monthBtn.trigger('click')
		await nextTick()

		const monthSelector = wrapper.findComponent({ name: 'MonthSelector' })
		expect(monthSelector.find('.month-1').text()).toBe('Jan')
		expect(monthSelector.find('.month-1').attributes('aria-label')).toBe('January')

		wrapper.unmount()
	})

	it('updates the header labels when the locale prop changes at runtime', async () => {
		const wrapper = mount(SyDatePicker, {
			props: {
				label: 'Date',
				locale: 'fr-FR',
				modelValue: new Date(2026, 0, 15),
			},
			attachTo: document.body,
		})

		await nextTick()
		await nextTick()
		await wrapper.find('.sy-date-picker-input__toggle-btn').trigger('click')
		await nextTick()

		const header = () => wrapper.findComponent({ name: 'SyDatePickerHeader' })
		expect(header().find('.visual-picker-year-btn').text()).toContain('2026')
		expect(header().find('.visual-picker-month-btn').text()).toContain('janv')

		await wrapper.setProps({ locale: 'en-US' })
		await nextTick()

		expect(header().find('.visual-picker-month-btn').text()).toContain('Jan')
		// The dialog title (full date) follows the locale too
		expect(header().find('.sy-date-picker-header__label').text()).toContain('2026')

		wrapper.unmount()
	})

	it.each(['single', 'multiple', 'range'] as const)('prevents selecting disabled dates visually in $mode mode', async (mode) => {
		vi.useFakeTimers()
		vi.setSystemTime(new Date(2025, 8, 1))
		const disabledDate = new Date(2025, 8, 4)
		const isDateDisabled = (date: Date) => date.getTime() === disabledDate.getTime()
		const wrapper = mount(SyDatePicker, {
			props: {
				label: 'Date',
				mode,
				isDateDisabled,
			},
			attachTo: document.body,
		})

		await nextTick()
		await nextTick()
		await wrapper.find('.sy-date-picker-input__toggle-btn').trigger('click')
		await nextTick()

		const calendar = wrapper.findComponent({ name: 'Calendar' })
		expect(calendar.props('isDateDisabled')).toBe(isDateDisabled)
		const disabledDay = calendar.find('[data-date="2025-09-04"]')
		expect(disabledDay.attributes('aria-disabled')).toBe('true')
		expect(calendar.find('[data-date="2025-09-05"]').attributes('aria-disabled')).toBeUndefined()
		expect(wrapper.find('input').attributes('isdatedisabled')).toBeUndefined()

		await disabledDay.trigger('click')
		expect(wrapper.emitted('update:modelValue')).toBeUndefined()

		wrapper.unmount()
	})
})
