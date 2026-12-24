import { describe, expect, it, vi } from 'vitest'
import { ref } from 'vue'
import type { SyDatePickerRange, SyDatePickerValue } from '../../types'
import { useSyDatePickerDateSelection, type UseSyDatePickerDateSelectionParams } from '../useSyDatePickerDateSelection'

function setup(overrides: Partial<UseSyDatePickerDateSelectionParams> = {}) {
	const onUpdateModelValue = vi.fn()
	const close = vi.fn()
	const params: UseSyDatePickerDateSelectionParams = {
		mode: ref('single'),
		modelValue: ref<SyDatePickerValue>(null),
		readonly: ref(false),
		disabled: ref(false),
		isDateDisabled: ref(undefined),
		selectedDateRange: ref<SyDatePickerRange>(),
		onUpdateModelValue,
		close,
		...overrides,
	}
	return { ...useSyDatePickerDateSelection(params), onUpdateModelValue, close, params }
}

describe('useSyDatePickerDateSelection', () => {
	it('should update the selected date then close the dialog', () => {
		const selectedDate = new Date(2026, 8, 11)
		const { setDay, onUpdateModelValue, close } = setup()

		setDay(selectedDate)

		expect(onUpdateModelValue).toHaveBeenCalledWith(selectedDate)
		expect(close).toHaveBeenCalledOnce()
	})

	it('should not select a disabled day, even when reached without the calendar guard', () => {
		const { setDay, onUpdateModelValue, close } = setup({ isDateDisabled: ref(() => true) })

		setDay(new Date(2026, 8, 11))

		expect(onUpdateModelValue).not.toHaveBeenCalled()
		expect(close).not.toHaveBeenCalled()
	})

	it('should toggle the date without closing the dialog in multiple mode', () => {
		const modelValue = ref<Date[]>([new Date(2026, 8, 11)])
		const onUpdateModelValue = vi.fn((value: SyDatePickerValue) => {
			if (Array.isArray(value)) modelValue.value = value
		})
		const close = vi.fn()
		const { setDay } = setup({ mode: ref('multiple'), modelValue, onUpdateModelValue, close })

		setDay(new Date(2026, 8, 18))
		expect(onUpdateModelValue).toHaveBeenCalledWith([new Date(2026, 8, 11), new Date(2026, 8, 18)])

		setDay(new Date(2026, 8, 11))
		expect(onUpdateModelValue).toHaveBeenLastCalledWith([new Date(2026, 8, 18)])

		expect(close).not.toHaveBeenCalled()
	})

	it('should toggle by day regardless of the time component in multiple mode', () => {
		const close = vi.fn()
		const modelValue = ref<Date[]>([new Date(2026, 8, 11, 14, 30)])
		const onUpdateModelValue = vi.fn((value: SyDatePickerValue) => {
			if (Array.isArray(value)) modelValue.value = value
		})
		const { setDay } = setup({ mode: ref('multiple'), modelValue, onUpdateModelValue, close })

		// A click on the day cell (midnight) toggles off the same day selected at 14:30
		setDay(new Date(2026, 8, 11))
		expect(onUpdateModelValue).toHaveBeenLastCalledWith([])
	})

	it('should write the pending start of a range to the model, then the complete range and close', () => {
		const start = new Date(2026, 8, 11)
		const end = new Date(2026, 8, 18)
		const { handleRangeSelected, onUpdateModelValue, close } = setup({ mode: ref('range') })

		handleRangeSelected([start, undefined])

		// The model carries the range in progress: the picker stays open
		expect(onUpdateModelValue).toHaveBeenCalledExactlyOnceWith([start, undefined])
		expect(close).not.toHaveBeenCalled()

		handleRangeSelected([start, end])

		expect(onUpdateModelValue).toHaveBeenLastCalledWith([start, end])
		expect(onUpdateModelValue).toHaveBeenCalledTimes(2)
		expect(close).toHaveBeenCalledOnce()
	})

	it('should leave the range untouched when the calendar reports an empty value', () => {
		const { handleRangeSelected, onUpdateModelValue, close } = setup({ mode: ref('range') })

		handleRangeSelected(undefined)

		expect(onUpdateModelValue).not.toHaveBeenCalled()
		expect(close).not.toHaveBeenCalled()
	})

	it.each(['readonly', 'disabled'] as const)('should leave the range untouched when %s', (state) => {
		const { handleRangeSelected, onUpdateModelValue, close } = setup({ mode: ref('range'), [state]: ref(true) })

		handleRangeSelected([new Date(2026, 8, 11), undefined])
		handleRangeSelected([new Date(2026, 8, 11), new Date(2026, 8, 18)])

		expect(onUpdateModelValue).not.toHaveBeenCalled()
		expect(close).not.toHaveBeenCalled()
	})

	it('should start a range with "today", then complete it with a calendar day', () => {
		const today = new Date(2026, 8, 11)
		const { handleRangeSelected, setDayFromFooter, params, onUpdateModelValue, close } = setup({ mode: ref('range') })

		setDayFromFooter(today)

		// Regression: the range in progress goes to the model like a calendar day would, and the picker stays open
		expect(onUpdateModelValue).toHaveBeenCalledExactlyOnceWith([today, undefined])
		expect(params.selectedDateRange.value).toBeUndefined()
		expect(close).not.toHaveBeenCalled()

		// The calendar reports the range it built from this start
		handleRangeSelected([today, new Date(2026, 8, 18)])

		expect(onUpdateModelValue).toHaveBeenLastCalledWith([today, new Date(2026, 8, 18)])
		expect(close).toHaveBeenCalledOnce()
	})

	it('should complete a pending range with "today", ordered', () => {
		const start = new Date(2026, 8, 18)
		const today = new Date(2026, 8, 11)
		const { setDayFromFooter, params, onUpdateModelValue, close } = setup({ mode: ref('range') })

		// The start picked in the calendar is reported back by the model
		params.selectedDateRange.value = [start, undefined]
		setDayFromFooter(today)

		expect(onUpdateModelValue).toHaveBeenCalledExactlyOnceWith([today, start])
		expect(close).toHaveBeenCalledOnce()
	})

	it('should select a single-day range when "today" is picked twice', () => {
		const today = new Date(2026, 8, 11)
		const { setDayFromFooter, params, onUpdateModelValue, close } = setup({ mode: ref('range') })

		setDayFromFooter(today)
		// The pending start is reported back by the model
		params.selectedDateRange.value = [today, undefined]
		setDayFromFooter(today)

		expect(onUpdateModelValue).toHaveBeenLastCalledWith([today, today])
		expect(close).toHaveBeenCalledOnce()
	})

	it('should ignore "today" in range mode when it is a disabled day', () => {
		const { setDayFromFooter, params, onUpdateModelValue } = setup({ mode: ref('range'), isDateDisabled: ref(() => true) })

		setDayFromFooter(new Date(2026, 8, 11))

		expect(params.selectedDateRange.value).toBeUndefined()
		expect(onUpdateModelValue).not.toHaveBeenCalled()
	})

	it('should not update the model in range mode through setDay', () => {
		const { setDay, onUpdateModelValue, close } = setup({ mode: ref('range') })

		setDay(new Date(2026, 8, 11))

		expect(onUpdateModelValue).not.toHaveBeenCalled()
		expect(close).not.toHaveBeenCalled()
	})
})
