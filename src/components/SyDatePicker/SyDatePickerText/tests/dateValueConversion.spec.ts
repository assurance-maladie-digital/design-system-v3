import { describe, expect, it } from 'vitest'
import { formatValue, parseValue, sameValue } from '../dateValueConversion'
import en from 'dayjs/locale/en'
import fr from 'dayjs/locale/fr'

describe('dateValueConversion', () => {
	it('parses localized month names', () => {
		expect(parseValue('single', '4 September 2025', 'D MMMM YYYY', ' - ', 'en-US', en))
			.toEqual(new Date(2025, 8, 4))
	})

	it('parses zero-padded days with a single D token', () => {
		expect(parseValue('single', '03 septembre 2025', 'D MMMM YYYY', ' - ', 'fr-FR', fr))
			.toEqual(new Date(2025, 8, 3))
	})

	it('parses localized month names regardless of letter case', () => {
		expect(parseValue('single', '3 SEPTEMBRE 2025', 'D MMMM YYYY', ' - ', 'fr-FR', fr))
			.toEqual(new Date(2025, 8, 3))
		expect(parseValue('single', '4 SEPTEMBER 2025', 'D MMMM YYYY', ' - ', 'en-US', en))
			.toEqual(new Date(2025, 8, 4))
	})

	it('formats with the French fallback locale during SSR', () => {
		expect(formatValue('single', new Date(2025, 8, 3), 'D MMMM YYYY', ' - ', 'fr-FR', fr))
			.toBe('3 septembre 2025')
	})

	it('formats a range with the separator and parses it back', () => {
		const start = new Date(2025, 0, 15)
		const end = new Date(2025, 0, 20)
		const formatted = formatValue('range', [start, end], 'DD/MM/YYYY', ' - ', 'fr-FR', fr)
		expect(formatted).toBe('15/01/2025 - 20/01/2025')
		expect(parseValue('range', formatted ?? null, 'DD/MM/YYYY', ' - ', 'fr-FR', fr)).toEqual([start, end])
	})

	it('rejects a range containing more than two parts', () => {
		expect(parseValue('range', '03/09/2025 - 10/09/2025 - extra', 'DD/MM/YYYY', ' - ', 'fr-FR', fr))
			.toBeNull()
	})

	it('formats an incomplete entry to undefined and parses it to null', () => {
		expect(formatValue('single', null, 'DD/MM/YYYY', ' - ', 'fr-FR', fr)).toBeUndefined()
		expect(parseValue('single', '25/12/20', 'DD/MM/YYYY', ' - ', 'fr-FR', fr)).toBeNull()
	})

	it('compares values per mode', () => {
		const date = new Date(2025, 8, 4)
		expect(sameValue('single', date, new Date(2025, 8, 4))).toBe(true)
		expect(sameValue('single', date, new Date(2025, 8, 5))).toBe(false)
		expect(sameValue('range', [date, date], [date, date])).toBe(true)
		expect(sameValue('range', [date, date], [date, new Date(2025, 8, 5)])).toBe(false)
	})
})
