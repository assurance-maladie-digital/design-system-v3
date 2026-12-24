import { computed, ref, toValue, watch, type MaybeRefOrGetter, type Ref } from 'vue'
import { getISODatePart, type ISODate } from './utils'

export type RangeSelection = [Date, Date | undefined]

/**
 * Managing the state of an in-progress date range selection: pending
 * boundaries and preview range
 */
export default function useRangeSelection(
	enabled: MaybeRefOrGetter<boolean | undefined>,
	currentSelection: Ref<Date[] | RangeSelection | undefined>,
	onSelect: (range: RangeSelection) => void,
	setFocusOnDay: (date: Date) => void,
) {
	/** First boundary picked by the user, while the selection is in progress */
	const anchor = computed<Date | null>(() => {
		if (!toValue(enabled)) return null
		const selection = toValue(currentSelection)
		if (!selection || selection.length === 0 || !selection[0] || selection[1]) return null
		return selection[0]
	})

	/**
	 * Set the view and the focus on the anchor, whoever set it: the owner of the
	 * range, or a pick in this calendar. A pick on a day of an adjacent month
	 * slides the grid: the cell that held the focus leaves with it, so the
	 * focus has to be moved to the anchor.
	 */
	watch(anchor, (newAnchor) => {
		if (newAnchor) {
			setFocusOnDay(newAnchor)
		}
	})

	/** Day previewed as the second boundary, under the pointer or the keyboard focus */
	const previewedDay = ref<Date | null>(null)

	/** True while a range selection is in progress */
	const isSelecting = computed(() => Boolean(toValue(enabled) && anchor.value))

	/** Pending range as ordered ISO dates, reduced to its start until a day is previewed */
	const previewedRange = computed<[ISODate, ISODate] | null>(() => {
		if (!anchor.value) return null
		const start = getISODatePart(anchor.value)
		const end = previewedDay.value ? getISODatePart(previewedDay.value) : start
		return start <= end ? [start, end] : [end, start]
	})

	/** Preview a boundary for the pending range, null clearing the preview */
	function previewRange(day: Date | null) {
		previewedDay.value = day
	}

	/** Select the boundaries of the range */
	function selectDay(date: Date) {
		if (!toValue(enabled)) {
			return
		}
		if (anchor.value) {
			const start = anchor.value
			const end = date
			onSelect(start <= end ? [start, end] : [end, start])
		}
		else {
			onSelect([date, undefined])
		}
		previewRange(null)
	}

	return {
		isSelecting,
		previewedRange,
		previewRange,
		selectDay,
	}
}
