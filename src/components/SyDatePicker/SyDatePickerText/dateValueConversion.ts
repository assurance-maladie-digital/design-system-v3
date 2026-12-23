import dayjs from 'dayjs'
import customParseFormat from 'dayjs/plugin/customParseFormat'
import type { SyDatePickerMode, SyDatePickerMultiple, SyDatePickerRange, SyDatePickerValue } from '../types'

dayjs.extend(customParseFormat)

// Shape shared by every dayjs locale module (typeof import('dayjs/locale/*'))
export type DayjsLocale = typeof import('dayjs/locale/fr')

function language(locale: string): string {
	return locale.split('-')[0] || 'fr'
}

// Generated locale: month names from the `locales` prop, keyed by the language code
// of the `locale` prop — no dayjs locale file is imported (SSR-safe, tree-shakeable)
function toGeneratedLocale(locale: string, dayjsLocale: DayjsLocale): DayjsLocale {
	return { ...dayjsLocale, name: language(locale) }
}

function toCaseInsensitiveLocale(locale: string, dayjsLocale: DayjsLocale): DayjsLocale {
	const generatedLocale = toGeneratedLocale(locale, dayjsLocale)
	const localeLanguage = language(locale)
	const lowerCase = (month: string): string => month.toLocaleLowerCase(localeLanguage)

	return {
		...generatedLocale,
		months: Array.isArray(generatedLocale.months)
			? generatedLocale.months.map(lowerCase)
			: generatedLocale.months,
		monthsShort: Array.isArray(generatedLocale.monthsShort)
			? generatedLocale.monthsShort.map(lowerCase)
			: generatedLocale.monthsShort,
	}
}

function toZeroPaddedFormat(format: string): string {
	return format
		.replace(/DD|D/g, token => token === 'D' ? 'DD' : token)
		.replace(/MM|M/g, token => token === 'M' ? 'MM' : token)
}

function formatDate(date: Date | undefined, format: string, locale: string, dayjsLocale: DayjsLocale): string {
	if (!date) return ''
	// Instance-level .locale(object) applies the generated locale without leaking
	// it into dayjs' global state, and registers it under its language code
	return dayjs(date).locale(toGeneratedLocale(locale, dayjsLocale)).format(format)
}

function parseDate(value: string, format: string, locale: string, dayjsLocale: DayjsLocale): Date | null {
	// Register the generated locale before parsing, so month-name tokens resolve
	// from the `locales` prop instead of a dayjs locale file
	const localeLanguage = language(locale)
	dayjs().locale(toGeneratedLocale(locale, dayjsLocale))
	let parsedDate = dayjs(value, format, localeLanguage, true)
	if (!parsedDate.isValid()) {
		dayjs().locale(toCaseInsensitiveLocale(locale, dayjsLocale))
		const normalizedValue = value.toLocaleLowerCase(localeLanguage)
		parsedDate = dayjs(normalizedValue, format, localeLanguage, true)
	}
	const zeroPaddedFormat = toZeroPaddedFormat(format)
	if (!parsedDate.isValid() && zeroPaddedFormat !== format) {
		parsedDate = dayjs(value, zeroPaddedFormat, localeLanguage, true)
		if (!parsedDate.isValid()) {
			dayjs().locale(toCaseInsensitiveLocale(locale, dayjsLocale))
			parsedDate = dayjs(value.toLocaleLowerCase(localeLanguage), zeroPaddedFormat, localeLanguage, true)
		}
	}
	if (!parsedDate.isValid()) return null

	return dayjs()
		.year(parsedDate.year())
		.month(parsedDate.month())
		.date(parsedDate.date())
		.hour(0)
		.minute(0)
		.second(0)
		.millisecond(0)
		.toDate()
}

function isDateValue(value: unknown): value is Date {
	return value instanceof Date && Number.isFinite(value.getTime())
}

function isDateRange(value: unknown): value is SyDatePickerRange {
	return Array.isArray(value)
		&& value.length === 2
		&& value[0] instanceof Date
		&& (value[1] instanceof Date || value[1] === undefined)
}

function isDateMultiple(value: unknown): value is SyDatePickerMultiple {
	return Array.isArray(value) && value.every(isDateValue)
}

// A model incoherent with the mode (e.g. a range received in single mode) formats to nothing
export function formatValue(mode: SyDatePickerMode, value: SyDatePickerValue, inputFormat: string, separator: string, locale: string, dayjsLocale: DayjsLocale): string | undefined {
	if (mode === 'range') {
		return isDateRange(value) ? `${formatDate(value[0], inputFormat, locale, dayjsLocale)}${separator}${formatDate(value[1], inputFormat, locale, dayjsLocale)}` : undefined
	}
	if (mode === 'multiple') {
		return isDateMultiple(value) ? value.map(date => formatDate(date, inputFormat, locale, dayjsLocale)).join(separator) : undefined
	}
	return isDateValue(value) ? formatDate(value, inputFormat, locale, dayjsLocale) : undefined
}

// Both range bounds must parse to emit; range-order rules stay in the root validation
export function parseValue(mode: SyDatePickerMode, value: string | null, inputFormat: string, separator: string, locale: string, dayjsLocale: DayjsLocale): SyDatePickerValue {
	if (value === null) return null
	if (mode === 'range') {
		const parts = value.split(separator)
		if (parts.length !== 2) return null

		const [startStr, endStr] = parts
		const start = startStr ? parseDate(startStr, inputFormat, locale, dayjsLocale) : null
		const end = endStr ? parseDate(endStr, inputFormat, locale, dayjsLocale) : null
		return start && end ? [start, end] : null
	}
	if (mode === 'multiple') {
		const dates = value.split(separator).map(date => parseDate(date, inputFormat, locale, dayjsLocale))
		return dates.length > 0 && dates.every(isDateValue) ? dates : null
	}
	return parseDate(value, inputFormat, locale, dayjsLocale) ?? null
}

export function sameValue(mode: SyDatePickerMode, a: SyDatePickerValue, b: SyDatePickerValue): boolean {
	if (mode === 'range') {
		return isDateRange(a) && isDateRange(b) && a[0].getTime() === b[0].getTime() && a[1]?.getTime() === b[1]?.getTime()
	}
	if (mode === 'multiple') {
		return isDateMultiple(a) && isDateMultiple(b) && a.length === b.length && a.every((date, index) => {
			const otherDate = b[index]
			return otherDate !== undefined && date.getTime() === otherDate.getTime()
		})
	}
	return isDateValue(a) && isDateValue(b) && a.getTime() === b.getTime()
}
