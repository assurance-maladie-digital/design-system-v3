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

	function handleRangeSelected(value: SyDatePickerRange) {
		if (!readonly.value && !disabled.value) {
			onUpdateModelValue(value)
			if (value?.[0] && value[1]) {
				close()
			}
		}
	}

	function setDayFromFooter(value: string | Date) {
		if (!(value instanceof Date)) {
			return
		}
		if (mode.value === 'range') {
			if (!selectedDateRange.value || selectedDateRange.value[1]) {
				selectedDateRange.value = [value, undefined]
			}
			else if (selectedDateRange.value && !selectedDateRange.value[1]) {
				const startDate = selectedDateRange.value[0]
				if (startDate && value < startDate) {
					selectedDateRange.value = [value, startDate]
				}
				else {
					selectedDateRange.value = [startDate, value]
				}
				onUpdateModelValue(selectedDateRange.value)
				if (selectedDateRange.value?.[0] && selectedDateRange.value?.[1]) {
					close()
				}
			}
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
