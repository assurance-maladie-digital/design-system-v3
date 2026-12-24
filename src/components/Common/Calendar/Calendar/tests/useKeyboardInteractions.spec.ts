import { describe, expect, it, vi } from 'vitest'
import { ref } from 'vue'
import type { RangeSelection } from '../useRangeSelection'
import useKeyboardInteractions from '../useInteractions'

describe('useKeyboardInteractions', () => {
	it('follows the focused day into its month when it is outside the displayed one', async () => {
		const displayedMonth = ref<Date | undefined>(new Date(2024, 5, 15))
		const rootElement = document.createElement('div')
		rootElement.innerHTML = '<table><tbody><tr><td class="day-2024-07-20" tabindex="0"></td></tr></tbody></table>'
		document.body.append(rootElement)
		const { setFocusOnDay, focusedDay } = useKeyboardInteractions(displayedMonth, ref(), ref(rootElement), false, ref(), () => {})

		await setFocusOnDay(new Date(2024, 6, 20))

		expect(focusedDay.value).toBe('2024-07-20')
		expect(displayedMonth.value?.getMonth()).toBe(6)
		expect(document.activeElement).toBe(rootElement.querySelector('.day-2024-07-20'))
		rootElement.remove()
	})

	it('exposes bindable keyboard interactions', () => {
		const displayedMonth = ref<Date | undefined>(new Date(2024, 5, 15))
		const rootElement = document.createElement('div')
		rootElement.innerHTML = '<table><tbody><tr><td class="day-2024-06-02"></td></tr></tbody></table>'
		const { focusedDay, keyboardInteractions } = useKeyboardInteractions(displayedMonth, ref(), ref(rootElement), false, ref(), () => {})
		const event = new KeyboardEvent('keydown', { key: 'ArrowRight', cancelable: true })

		keyboardInteractions.onKeydown(event)

		expect(event.defaultPrevented).toBe(true)
		expect(focusedDay.value).toBe('2024-06-02')
	})

	it('reduces the range model to the picked start, then sets the ordered range', () => {
		const displayedMonth = ref<Date | undefined>(new Date(2024, 5, 15))
		const selectedRange = ref<RangeSelection | undefined>()
		// Each pick sets the anchor, whose watcher focuses the day
		const rootElement = document.createElement('div')
		rootElement.innerHTML = '<table><tbody><tr><td class="day-2024-06-10"></td><td class="day-2024-06-03"></td></tr></tbody></table>'
		const { click } = useKeyboardInteractions(displayedMonth, ref(), ref(rootElement), true, selectedRange, () => {})

		click(new Date(2024, 5, 10))
		expect(selectedRange.value).toEqual([new Date(2024, 5, 10), undefined])

		// The end picked before the start: the range is ordered
		click(new Date(2024, 5, 3))
		expect(selectedRange.value).toEqual([new Date(2024, 5, 3), new Date(2024, 5, 10)])
	})

	it('lets Escape through to the embedding picker while a selection is in progress', () => {
		const displayedMonth = ref<Date | undefined>(new Date(2024, 5, 15))
		const selectedRange = ref<RangeSelection | undefined>()
		const rootElement = document.createElement('div')
		rootElement.innerHTML = '<table><tbody><tr><td class="day-2024-06-10"></td></tr></tbody></table>'
		const { keyboardInteractions, click, previewRange, previewedRange } = useKeyboardInteractions(displayedMonth, ref(), ref(rootElement), true, selectedRange, () => {})

		click(new Date(2024, 5, 10))
		previewRange(new Date(2024, 5, 15))
		expect(previewedRange.value).toEqual(['2024-06-10', '2024-06-15'])

		const event = new KeyboardEvent('keydown', { key: 'Escape', cancelable: true })
		const stopPropagation = vi.spyOn(event, 'stopPropagation')
		keyboardInteractions.onKeydown(event)

		// Escape does not cancel the selection in progress: the range model and its preview are kept
		expect(selectedRange.value).toEqual([new Date(2024, 5, 10), undefined])
		expect(previewedRange.value).toEqual(['2024-06-10', '2024-06-15'])
		// The event must reach an embedding picker (e.g. to close its menu)
		expect(event.defaultPrevented).toBe(false)
		expect(stopPropagation).not.toHaveBeenCalled()
	})

	it('lets Escape propagate when no selection is in progress', () => {
		const displayedMonth = ref<Date | undefined>(new Date(2024, 5, 15))
		const { keyboardInteractions } = useKeyboardInteractions(displayedMonth, ref(), ref(), true, ref(), () => {})

		const event = new KeyboardEvent('keydown', { key: 'Escape', cancelable: true })
		const stopPropagation = vi.spyOn(event, 'stopPropagation')
		keyboardInteractions.onKeydown(event)

		expect(stopPropagation).not.toHaveBeenCalled()
	})
})
