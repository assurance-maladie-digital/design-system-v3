import { computed, toValue, type ComputedRef, type MaybeRefOrGetter } from 'vue'
import type { MaskInputOptions, MaskTokens } from 'maska'
import type { SyDatePickerMode } from '../types'

const localizedMonthToken = {
	pattern: /[\p{L}\p{M}.]/u,
	multiple: true,
}

const optionalDigitToken = {
	pattern: /[0-9]/,
	optional: true,
}

const dateTokenPattern = /MMMM|MMM|DD|D|MM|M|YYYY|YY|Y/g

/**
 * Creates the Maska pattern for a date input according to its format and selection mode.
 */
export function useDateInputMask(
	mode: MaybeRefOrGetter<SyDatePickerMode>,
	inputFormat: MaybeRefOrGetter<string>,
	separator: MaybeRefOrGetter<string>,
): ComputedRef<string | MaskInputOptions | undefined> {
	return computed(() => {
		if (toValue(mode) === 'multiple') return undefined

		const format = toValue(inputFormat)
		let hasLocalizedMonth = false
		let hasOptionalDigit = false
		const mask = format.replace(dateTokenPattern, (token) => {
			switch (token) {
				case 'MMMM':
				case 'MMM':
					hasLocalizedMonth = true
					return 'A'
				case 'DD':
					return '##'
				case 'D':
					hasOptionalDigit = true
					return '#N'
				case 'MM':
					return '##'
				case 'M':
					hasOptionalDigit = true
					return '#N'
				case 'YYYY':
					return '####'
				case 'YY':
					return '##'
				case 'Y':
					return '#'
				default:
					return token
			}
		})

		const fullMask = toValue(mode) === 'single'
			? mask
			: `${mask}${toValue(separator)}${mask}`

		if (!hasLocalizedMonth && !hasOptionalDigit) return fullMask

		const tokens: MaskTokens = {}
		if (hasLocalizedMonth) tokens.A = localizedMonthToken
		if (hasOptionalDigit) tokens.N = optionalDigitToken

		return {
			mask: fullMask,
			tokens,
		}
	})
}
