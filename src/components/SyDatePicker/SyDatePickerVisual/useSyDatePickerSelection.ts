import { computed, ref, watch, type Ref } from 'vue'
import type { SyDatePickerMode, SyDatePickerRange, SyDatePickerValue } from '../types'

export interface UseSyDatePickerSelectionParams {
	modelValue: Ref<SyDatePickerValue>
	mode: Ref<SyDatePickerMode>
}

export function useSyDatePickerSelection({
	modelValue,
	mode,
}: UseSyDatePickerSelectionParams) {
	/**
	 * In single mode, the model may still be a plain Date.
	 * In range mode, the model is a tuple; we keep the first value as the anchor date for the calendar header.
	 */
	const selectedDate = computed<Date | undefined>(() => {
		const value = modelValue.value
		return Array.isArray(value) ? value[0] : (value ?? undefined)
	})

	function isRange(value: unknown): value is SyDatePickerRange {
		return Array.isArray(value) && value.length === 2 && (value[0] instanceof Date) && (value[1] instanceof Date || value[1] === undefined)
	}

	const selectedDateRange = ref<SyDatePickerRange | undefined>(undefined)

	watch(
		modelValue,
		(value) => {
			if (mode.value === 'range' && isRange(value)) {
				selectedDateRange.value = value
			}
			else {
				selectedDateRange.value = undefined
			}
		},
		{ immediate: true },
	)

	/**
	 * `selectedDates` is the flattened form expected by the day cell selection logic.
	 * Single mode becomes a one-element array; range mode spreads the model tuple.
	 */
	const selectedDates = computed<Date[]>(() => {
		if (mode.value === 'range') {
			return selectedDateRange.value ? [...selectedDateRange.value.filter((date): date is Date => date instanceof Date)] : []
		}
		if (mode.value === 'multiple') {
			const value: unknown = modelValue.value
			return Array.isArray(value) ? value.filter((date): date is Date => date instanceof Date) : []
		}
		return selectedDate.value ? [selectedDate.value] : []
	})

	/**
	 * The header should display a stable Date instance, not the raw model reference.
	 * Cloning it avoids accidental mutation when the calendar manipulates the displayed value.
	 */
	const headerDate = computed<Date | undefined>(() => {
		if (!selectedDate.value) return undefined
		return new Date(selectedDate.value)
	})

	return {
		selectedDate,
		selectedDateRange,
		selectedDates,
		headerDate,
	}
}
