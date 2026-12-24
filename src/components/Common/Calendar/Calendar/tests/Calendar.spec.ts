/* eslint-disable vue/one-component-per-file */
import { flushPromises, mount, type MountingOptions, type VueWrapper } from '@vue/test-utils'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { defineComponent, nextTick, ref } from 'vue'
import type Calendar from '../Calendar.vue'
import type { RangeSelection } from '../useRangeSelection'

const displayedMonth = new Date(2024, 5, 15, 12)
const today = new Date(2024, 5, 15, 12)
const originalLanguage = Object.getOwnPropertyDescriptor(navigator, 'language')

describe('Calendar', () => {
	let wrapper: VueWrapper<InstanceType<typeof Calendar>> | null = null

	beforeEach(() => {
		vi.useFakeTimers()
		vi.setSystemTime(today)
		Object.defineProperty(navigator, 'language', {
			configurable: true,
			value: 'fr-FR',
		})
	})

	afterEach(() => {
		wrapper?.unmount()
		wrapper = null
		vi.useRealTimers()
		if (originalLanguage) {
			Object.defineProperty(navigator, 'language', originalLanguage)
		}
	})

	async function mountCalendar(
		props: InstanceType<typeof Calendar>['$props'] = {},
		slots?: MountingOptions<InstanceType<typeof Calendar>['$props']>['slots'],
		attachTo?: HTMLElement,
	) {
		const { default: Calendar } = await import('../Calendar.vue')
		wrapper = mount(Calendar, { props, slots, attachTo })
		return wrapper
	}

	it('renders a six-week grid starting on Monday with localized weekday headings', async () => {
		const wrapper = await mountCalendar({ displayedMonth })

		expect(wrapper.find('.sy-calendar').attributes('aria-label')).toBe('juin 2024')
		const instructionsId = wrapper.find('.sy-calendar').attributes('aria-describedby')!
		expect(wrapper.find(`#${instructionsId}`).classes()).toContain('d-sr-only')
		expect(wrapper.find(`#${instructionsId}`).text()).toBe('Utilisez les flèches pour naviguer, Espace pour sélectionner.')
		expect(wrapper.findAll('.sy-calendar__week')).toHaveLength(6)
		expect(wrapper.findAll('.sy-calendar__day')).toHaveLength(42)
		expect(wrapper.findAll('.sy-calendar__week').at(0)?.findAll('.sy-calendar__day').map(day => day.attributes('data-date')))
			.toEqual(['2024-05-27', '2024-05-28', '2024-05-29', '2024-05-30', '2024-05-31', '2024-06-01', '2024-06-02'])
		expect(wrapper.findAll('th').map(heading => ({
			long: heading.find('.d-sr-only').text(),
			short: heading.find('[aria-hidden="true"]').text(),
		}))).toEqual([
			{ long: 'lundi', short: 'L' },
			{ long: 'mardi', short: 'M' },
			{ long: 'mercredi', short: 'M' },
			{ long: 'jeudi', short: 'J' },
			{ long: 'vendredi', short: 'V' },
			{ long: 'samedi', short: 'S' },
			{ long: 'dimanche', short: 'D' },
		])
	})

	it('names every day with its full localized date, including adjacent-month days', async () => {
		const wrapper = await mountCalendar({ displayedMonth })

		expect(wrapper.find('[data-date="2024-06-15"]').attributes('aria-label')).toBe('samedi 15 juin 2024')
		// Overflow day of the previous month: unambiguous full date
		expect(wrapper.find('[data-date="2024-05-27"]').attributes('aria-label')).toBe('lundi 27 mai 2024')
	})

	it('updates the displayed grid when displayedMonth changes', async () => {
		const wrapper = await mountCalendar({ displayedMonth })

		await wrapper.setProps({ displayedMonth: new Date(2024, 11, 15, 12) })
		await nextTick()

		expect(wrapper.find('.sy-calendar').attributes('aria-label')).toBe('décembre 2024')
		expect(wrapper.findAll('.sy-calendar__week').at(0)?.findAll('.sy-calendar__day').map(day => day.attributes('data-date')))
			.toEqual(['2024-11-25', '2024-11-26', '2024-11-27', '2024-11-28', '2024-11-29', '2024-11-30', '2024-12-01'])
		expect(wrapper.find('[data-date="2024-06-15"]').exists()).toBe(false)
		expect(wrapper.find('[data-date="2024-12-15"]').exists()).toBe(true)
	})

	it('falls back to the mocked current month when displayedMonth is undefined', async () => {
		const wrapper = await mountCalendar()

		expect(wrapper.find('.sy-calendar').attributes('aria-label')).toBe('juin 2024')
		expect(wrapper.find('[data-date="2024-06-15"]').exists()).toBe(true)

		await wrapper.setProps({ displayedMonth: undefined })
		await nextTick()

		expect(wrapper.find('.sy-calendar').attributes('aria-label')).toBe('juin 2024')
	})

	it('uses aria-labelledby in preference to the localized accessible name', async () => {
		const wrapper = await mountCalendar({
			ariaLabelledby: 'calendar-heading',
			displayedMonth,
		})

		expect(wrapper.find('.sy-calendar').attributes()).toMatchObject({
			'aria-labelledby': 'calendar-heading',
		})
		expect(wrapper.find('.sy-calendar').attributes('aria-label')).toBeUndefined()
	})

	it('marks today, selected days, range boundaries, and weekends', async () => {
		const wrapper = await mountCalendar({
			displayedMonth,
			selectRange: true,
			selectedDays: [new Date(2024, 5, 10, 12)],
			selectedRange: [new Date(2024, 5, 12, 12), new Date(2024, 5, 14, 12)],
		})

		expect(wrapper.find('[data-date="2024-06-15"]').classes()).toContain('sy-calendar__day--today')
		expect(wrapper.find('[data-date="2024-06-15"]').attributes('aria-current')).toBe('date')
		expect(wrapper.find('[data-date="2024-06-10"]').classes()).toContain('sy-calendar__day--selected')
		expect(wrapper.find('[data-date="2024-06-10"]').attributes('aria-selected')).toBe('true')
		expect(wrapper.find('[data-date="2024-06-12"]').classes()).toContain('sy-calendar__day--start-range')
		expect(wrapper.find('[data-date="2024-06-13"]').classes()).toContain('sy-calendar__day--in-range')
		expect(wrapper.find('[data-date="2024-06-14"]').classes()).toContain('sy-calendar__day--end-range')
		// Regression: a range boundary must not be flagged as in-range, even when
		// the range dates carry a time component (12:00 here) while grid days are midnight
		expect(wrapper.find('[data-date="2024-06-12"]').classes()).not.toContain('sy-calendar__day--in-range')
		expect(wrapper.find('[data-date="2024-06-14"]').classes()).not.toContain('sy-calendar__day--in-range')
		expect(wrapper.find('[data-date="2024-06-01"]').classes()).toContain('sy-calendar__day--weekend')
		expect(wrapper.find('[data-date="2024-05-31"]').classes()).toContain('sy-calendar__day--other-month')
	})

	it('renders a named day slot instead of its default content', async () => {
		const wrapper = await mountCalendar({
			displayedMonth,
		}, {
			'day-2024-06-15': '<button class="custom-day">Jour personnalise</button>',
		})

		expect(wrapper.find('[data-date="2024-06-15"] .custom-day').text()).toBe('Jour personnalise')
		expect(wrapper.find('[data-date="2024-06-15"] .sy-calendar__day-content').exists()).toBe(false)
	})

	it('moves the focused day with arrow keys', async () => {
		const wrapper = await mountCalendar({ displayedMonth })
		// No user interaction yet: the first day of the month is the focused day
		expect(wrapper.find('[data-date="2024-06-01"]').attributes('tabindex')).toBe('0')

		await wrapper.find('[data-date="2024-06-01"]').trigger('keydown', { key: 'ArrowRight' })
		await wrapper.find('[data-date="2024-06-02"]').trigger('keydown', { key: 'ArrowDown' })

		expect(wrapper.find('[data-date="2024-06-01"]').attributes('tabindex')).toBe('-1')
		expect(wrapper.find('[data-date="2024-06-02"]').attributes('tabindex')).toBe('-1')
		expect(wrapper.find('[data-date="2024-06-09"]').attributes('tabindex')).toBe('0')
	})

	it('falls back to the first day when mounting with a selection outside the displayed month', async () => {
		const wrapper = await mountCalendar(
			{
				displayedMonth,
				selectedDays: [new Date(2024, 0, 15)],
				focusDayOnMount: true,
			},
			undefined,
			document.body,
		)

		expect(wrapper.find('[data-date="2024-06-01"]').attributes('tabindex')).toBe('0')
		expect(document.activeElement).toBe(wrapper.find('[data-date="2024-06-01"]').element)
	})

	it('focuses the selected day when mounting in the displayed month', async () => {
		const wrapper = await mountCalendar(
			{
				displayedMonth,
				selectedDays: [new Date(2024, 5, 15)],
				focusDayOnMount: true,
			},
			undefined,
			document.body,
		)

		expect(document.activeElement).toBe(wrapper.find('[data-date="2024-06-15"]').element)
	})

	it('focuses the first day of a selected range when mounting', async () => {
		const wrapper = await mountCalendar(
			{
				displayedMonth,
				selectedRange: [new Date(2024, 5, 12), new Date(2024, 5, 14)],
				selectRange: true,
				focusDayOnMount: true,
			},
			undefined,
			document.body,
		)

		expect(document.activeElement).toBe(wrapper.find('[data-date="2024-06-12"]').element)
	})

	it('displays the next month when the navigation leaves the displayed month', async () => {
		const { default: Calendar } = await import('../Calendar.vue')
		const host = defineComponent({
			components: { Calendar },
			data: () => ({ month: displayedMonth }),
			template: '<Calendar v-model:displayed-month="month" />',
		})
		wrapper = mount(host)

		// Move the focus to the last day of the displayed month
		await wrapper.find('[data-date="2024-06-30"]').trigger('click')
		await wrapper.find('[data-date="2024-06-30"]').trigger('keydown', { key: 'ArrowRight' })

		expect(wrapper.find('.sy-calendar').attributes('aria-label')).toBe('juillet 2024')
		expect(wrapper.find('[data-date="2024-07-01"]').attributes('tabindex')).toBe('0')
	})

	it('displays the previous month when clicking a day from the previous month', async () => {
		const { default: Calendar } = await import('../Calendar.vue')
		const host = defineComponent({
			components: { Calendar },
			data: () => ({ month: displayedMonth }),
			template: '<Calendar v-model:displayed-month="month" />',
		})
		wrapper = mount(host)

		// 2024-05-27 is displayed in the June grid as an overflow day
		await wrapper.find('[data-date="2024-05-27"]').trigger('click')

		expect(wrapper.find('.sy-calendar').attributes('aria-label')).toBe('mai 2024')
		expect(wrapper.find('[data-date="2024-05-27"]').attributes('tabindex')).toBe('0')
	})

	it('reduces its range model to the picked start on the first Space press, without completing it', async () => {
		const wrapper = await mountCalendar({ displayedMonth, selectRange: true })

		// No user interaction yet: the first day of the month is the focused day
		await wrapper.find('[data-date="2024-06-01"]').trigger('keydown', { key: ' ' })

		// The start alone is written to the range model, so that its owner knows a selection started
		expect(wrapper.emitted('update:selectedRange')).toEqual([[[new Date(2024, 5, 1), undefined]]])
		expect(wrapper.find('[data-date="2024-06-01"]').classes()).toContain('sy-calendar__day--preview')
		// Single-day preview: the day is both boundaries of the pending range
		expect(wrapper.find('[data-date="2024-06-01"]').classes()).toContain('sy-calendar__day--preview-start')
		expect(wrapper.find('[data-date="2024-06-01"]').classes()).toContain('sy-calendar__day--preview-end')

		await wrapper.find('[data-date="2024-06-01"]').trigger('keydown', { key: 'ArrowRight' })
		await wrapper.find('[data-date="2024-06-02"]').trigger('keydown', { key: 'ArrowRight' })
		await wrapper.find('[data-date="2024-06-03"]').trigger('keydown', { key: ' ' })

		const emitted = wrapper.emitted('update:selectedRange')
		const { getISODatePart } = await import('../utils')
		expect(emitted).toHaveLength(2)
		expect((emitted![1]![0] as [Date, Date]).map(getISODatePart))
			.toEqual(['2024-06-01', '2024-06-03'])
	})

	it('previews the selection in progress of an incomplete range given through its range model', async () => {
		const wrapper = await mountCalendar({
			displayedMonth,
			selectRange: true,
			selectedRange: [new Date(2024, 5, 10), undefined],
		})

		expect(wrapper.find('[data-date="2024-06-10"]').classes()).toContain('sy-calendar__day--preview-start')
		// An incomplete range is not a committed one
		expect(wrapper.find('.sy-calendar__day--start-range').exists()).toBe(false)
		expect(wrapper.find('.sy-calendar__day--in-range').exists()).toBe(false)

		await wrapper.find('[data-date="2024-06-15"]').trigger('mouseenter')

		expect(wrapper.find('[data-date="2024-06-15"]').classes()).toContain('sy-calendar__day--preview-end')
		// Merely previewing never writes the range model
		expect(wrapper.emitted('update:selectedRange')).toBeUndefined()
	})

	it('keeps its range model on Escape, without completing the selection', async () => {
		const wrapper = await mountCalendar({ displayedMonth, selectRange: true })

		await wrapper.find('[data-date="2024-06-10"]').trigger('click')
		await wrapper.find('[data-date="2024-06-10"]').trigger('keydown', { key: 'Escape' })

		// Escape is left to the host (e.g. to close its menu): the picked start is still the range model
		expect(wrapper.emitted('update:selectedRange')).toEqual([
			[[new Date(2024, 5, 10), undefined]],
		])
		expect(wrapper.find('[data-date="2024-06-10"]').classes()).toContain('sy-calendar__day--preview')
	})

	it('drives the range selection through its two-way range model', async () => {
		const { default: Calendar } = await import('../Calendar.vue')
		const { getISODatePart } = await import('../utils')
		const range = ref<RangeSelection | undefined>()
		const host = defineComponent({
			components: { Calendar },
			setup: () => ({ range }),
			template: '<Calendar v-model:selected-range="range" select-range />',
		})
		wrapper = mount(host)
		const day = (isoDate: string) => wrapper!.find(`[data-date="${isoDate}"]`)

		await day('2024-06-10').trigger('click')
		expect(range.value).toEqual([new Date(2024, 5, 10), undefined])
		expect(day('2024-06-10').classes()).toContain('sy-calendar__day--preview-start')

		await day('2024-06-03').trigger('click')
		expect(range.value?.map(getISODatePart)).toEqual(['2024-06-03', '2024-06-10'])
		expect(day('2024-06-03').classes()).toContain('sy-calendar__day--start-range')
		expect(day('2024-06-10').classes()).toContain('sy-calendar__day--end-range')

		// The owner discards the selection: the calendar follows its range model
		range.value = undefined
		await nextTick()
		expect(day('2024-06-03').classes()).not.toContain('sy-calendar__day--start-range')
	})

	it('keeps the focus on the range start picked in an adjacent month', async () => {
		const { default: Calendar } = await import('../Calendar.vue')
		const range = ref<RangeSelection | undefined>()
		const month = ref<Date | undefined>(displayedMonth)
		const host = defineComponent({
			components: { Calendar },
			setup: () => ({ range, month }),
			template: '<Calendar v-model:selected-range="range" v-model:displayed-month="month" select-range />',
		})
		wrapper = mount(host, { attachTo: document.body })

		// 2024-05-27 is displayed in the June grid as an overflow day
		const start = wrapper.find('[data-date="2024-05-27"]')
		// A mouse click focuses the cell before activating it
		start.element.focus()
		await start.trigger('click')
		await flushPromises()

		expect(range.value).toEqual([new Date(2024, 4, 27), undefined])
		// The leaving grid holds the focused cell: the focus must follow into the displayed month
		expect(document.activeElement).toBe(wrapper.find('[data-date="2024-05-27"]').element)
	})

	it('marks the boundaries of the previewed range', async () => {
		const wrapper = await mountCalendar({ displayedMonth, selectRange: true })

		await wrapper.find('[data-date="2024-06-10"]').trigger('click')
		await wrapper.find('[data-date="2024-06-15"]').trigger('mouseenter')

		expect(wrapper.find('[data-date="2024-06-10"]').classes()).toContain('sy-calendar__day--preview-start')
		expect(wrapper.find('[data-date="2024-06-12"]').classes()).toContain('sy-calendar__day--preview')
		expect(wrapper.find('[data-date="2024-06-12"]').classes()).not.toContain('sy-calendar__day--preview-start')
		expect(wrapper.find('[data-date="2024-06-12"]').classes()).not.toContain('sy-calendar__day--preview-end')
		expect(wrapper.find('[data-date="2024-06-15"]').classes()).toContain('sy-calendar__day--preview-end')
	})

	it('selects the focused day with Space outside range mode, per the APG grid pattern', async () => {
		const wrapper = await mountCalendar({ displayedMonth })

		// No user interaction yet: the first day of the month is the focused day
		await wrapper.find('[data-date="2024-06-01"]').trigger('keydown', { key: ' ' })

		const emitted = wrapper.emitted('click:day')
		const { getISODatePart } = await import('../utils')
		expect(emitted).toHaveLength(1)
		expect(getISODatePart(emitted![0]![0] as Date)).toBe('2024-06-01')
		expect(wrapper.emitted('update:selectedRange')).toBeUndefined()
	})

	it('selects the focused day with Enter, through the shared keyboard interactions', async () => {
		const wrapper = await mountCalendar({ displayedMonth })

		// No user interaction yet: the first day of the month is the focused day
		await wrapper.find('[data-date="2024-06-01"]').trigger('keydown', { key: 'Enter' })

		const emitted = wrapper.emitted('click:day')
		const { getISODatePart } = await import('../utils')
		expect(emitted).toHaveLength(1)
		expect(getISODatePart(emitted![0]![0] as Date)).toBe('2024-06-01')
	})
})
