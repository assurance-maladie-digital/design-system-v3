import type { Ref } from 'vue'
import type { SyDatePickerMode, SyDatePickerMultiple, SyDatePickerRange, SyDatePickerValue } from '../types'

export interface UseSyDatePickerDateSelectionParams {
	mode: Ref<SyDatePickerMode>
	modelValue: Ref<SyDatePickerValue>
	readonly: Ref<boolean>
	disabled: Ref<boolean>
	isDateDisabled: Ref<((date: Date) => boolean) | undefined>
	selectedDateRange: Ref<SyDatePickerRange | undefined>
	onUpdateModelValue: (value: SyDatePickerValue) => void
	close: () => void
}

export function useSyDatePickerDateSelection({
	mode,
	modelValue,
	readonly,
	disabled,
	isDateDisabled,
	selectedDateRange,
	onUpdateModelValue,
	close,
}: UseSyDatePickerDateSelectionParams) {
	function setDay(value: Date) {
		if (readonly.value || disabled.value) return
		if (mode.value === 'range') return
		if (isDateDisabled?.value && isDateDisabled.value(value)) return

		else if (mode.value === 'multiple') {
			const selectedDates = Array.isArray(modelValue.value) ? modelValue.value as SyDatePickerMultiple : []
			const existingDateIndex = selectedDates.findIndex(date => date.toDateString() === value.toDateString())
			onUpdateModelValue(existingDateIndex === -1
				? [...selectedDates, value]
				: selectedDates.filter((_, index) => index !== existingDateIndex))
			// The picker stays open so the user can select several dates
			return
		}
		else {
			onUpdateModelValue(value)
		}
		close()
	}

	// `selectedRange` is an optional v-model of the calendar: it may report an empty value
	function handleRangeSelected(value: SyDatePickerRange | undefined) {
		if (readonly.value || disabled.value || !value) return
		onUpdateModelValue(value)
		if (value[0] && value[1]) {
			close()
		}
	}

	function setDayFromFooter(value: string | Date) {
		if (!(value instanceof Date)) {
			return
		}
		if (mode.value === 'range') {
			// The calendar guards its disabled days itself: "today" is not one of its days
			if (isDateDisabled.value?.(value)) {
				return
			}
			// "Today" picks a range boundary like a calendar day would: it goes through the model,
			// which carries the range in progress and reports it back to the owner
			const [start, end] = selectedDateRange.value ?? []
			handleRangeSelected(start && !end
				? (value < start ? [value, start] : [start, value])
				: [value, undefined])
		}
		else {
			setDay(value)
		}
	}

	return {
		setDay,
		handleRangeSelected,
		setDayFromFooter,
	}
}
