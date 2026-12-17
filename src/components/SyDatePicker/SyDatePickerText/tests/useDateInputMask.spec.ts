import { describe, expect, it } from 'vitest'
import { ref } from 'vue'
import type { SyDatePickerMode } from '../../types'
import { useDateInputMask } from '../useDateInputMask'

describe('useDateInputMask', () => {
	it('creates a mask from the date input format', () => {
		const mask = useDateInputMask('single', 'YYYY-MM-DD', ' - ')

		expect(mask.value).toBe('####-##-##')
	})

	it('adds the separator between both date masks in range mode', () => {
		const mask = useDateInputMask('range', 'DD/MM/YYYY', ' au ')

		expect(mask.value).toBe('##/##/#### au ##/##/####')
	})

	it('does not constrain the number of dates in multiple mode', () => {
		const mask = useDateInputMask('multiple', 'DD/MM/YYYY', ', ')

		expect(mask.value).toBeUndefined()
	})

	it('uses a multiple-letter token for localized month names', () => {
		const mask = useDateInputMask('single', 'D MMMM YYYY', ' - ')

		expect(mask.value).toMatchObject({
			mask: '#N A ####',
			tokens: {
				A: {
					multiple: true,
				},
			},
		})
		if (typeof mask.value === 'string' || mask.value === undefined) {
			throw new Error('Expected a Maska options object')
		}
		expect(mask.value.tokens?.A?.pattern.test('é')).toBe(true)
		expect(mask.value.tokens?.A?.pattern.test('1')).toBe(false)
	})

	it('uses the localized month token in range mode', () => {
		const mask = useDateInputMask('range', 'DD MMM YYYY', ' au ')

		expect(mask.value).toMatchObject({
			mask: '## A #### au ## A ####',
		})
	})

	it('allows one or two digits for a single D or M token', () => {
		const mask = useDateInputMask('single', 'D M YYYY', ' - ')

		expect(mask.value).toMatchObject({
			mask: '#N #N ####',
			tokens: {
				N: {
					optional: true,
				},
			},
		})
	})

	it('updates the mask when its reactive inputs change', () => {
		const mode = ref<SyDatePickerMode>('single')
		const inputFormat = ref('DD/MM/YYYY')
		const separator = ref(' - ')
		const mask = useDateInputMask(mode, inputFormat, separator)

		expect(mask.value).toBe('##/##/####')

		mode.value = 'range'
		inputFormat.value = 'YYYY.MM.DD'
		separator.value = ' to '

		expect(mask.value).toBe('####.##.## to ####.##.##')
	})
})
