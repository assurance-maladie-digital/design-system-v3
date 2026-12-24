import { describe, expect, it } from 'vitest'
import { nextTick, ref } from 'vue'
import type { SyDatePickerValue } from '../../types'
import { useSyDatePickerSelection } from '../useSyDatePickerSelection'

describe('useSyDatePickerSelection', () => {
	it('should expose the selected date and the selected range in the right format', () => {
		const range: [Date, Date] = [new Date(2026, 8, 4), new Date(2026, 8, 10)]
		const modelValue = ref<SyDatePickerValue>(range)
		const mode = ref<'single' | 'range'>('range')
		const { selectedDate, selectedDateRange, selectedDates } = useSyDatePickerSelection({
			modelValue,
			mode,
		})

		expect(selectedDate.value).toEqual(new Date(2026, 8, 4))
		expect(selectedDateRange.value).toEqual(range)
		expect(selectedDates.value).toEqual(range)
	})

	it('should hand the calendar the incomplete range of its model while a selection is in progress', async () => {
		const start = new Date(2026, 8, 4)
		const end = new Date(2026, 8, 10)
		const modelValue = ref<SyDatePickerValue>([start, undefined])
		const { selectedDateRange, selectedDates, headerDate } = useSyDatePickerSelection({
			modelValue,
			mode: ref('range'),
		})

		// The model carries the pending start: the calendar previews it as a range in progress
		expect(selectedDateRange.value).toEqual([start, undefined])
		expect(selectedDates.value).toEqual([start])

		// The complete range replaces its pending start
		modelValue.value = [start, end]
		await nextTick()
		expect(selectedDateRange.value).toEqual([start, end])
		expect(selectedDates.value).toEqual([start, end])

		// The header follows the model
		expect(headerDate.value).toEqual(start)
	})

	it('should not hand the calendar any range outside range mode, even an incomplete one', () => {
		const start = new Date(2026, 8, 4)
		const { selectedDateRange } = useSyDatePickerSelection({
			modelValue: ref<SyDatePickerValue>([start, undefined]),
			mode: ref('single'),
		})

		expect(selectedDateRange.value).toBeUndefined()
	})
})
