import { DEFAULT_LOCALE } from '@/constants/locales'

/**
 * Formats a Date object into a string in the format "Month Year" (e.g., "January 2024") using the user's locale.
 * Falls back to the design system default locale when the browser language is unavailable (SSR).
 */
export function dateToString(date: Date): string {
	const locale = typeof navigator === 'undefined' ? DEFAULT_LOCALE : navigator.language
	return new Intl.DateTimeFormat(locale, { month: 'long', year: 'numeric' }).format(date)
}

/**
 * Parses a string in the format "month/year" and returns a tuple of [month, year].
 */
export function parseMonthYearString(value: string | undefined): [number | undefined, number | undefined] {
	if (!value) return [undefined, undefined]
	const [monthStr, yearStr] = value.split('/')
	const month = monthStr ? parseInt(monthStr, 10) : undefined
	const year = yearStr ? parseInt(yearStr, 10) : undefined
	return [month, year]
}
