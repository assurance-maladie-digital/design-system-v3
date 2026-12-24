import { flushPromises, mount } from '@vue/test-utils'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { nextTick } from 'vue'
import { VForm } from 'vuetify/components'
import SyDatePicker from '../SyDatePicker.vue'
import type { ValidateOn } from '@/composables/unifyValidation/useValidation'
import type { ValidationRule } from '@/composables/validation/useValidation'
import type { SyDatePickerProps } from '../types'

/**
 * Régression : `validateOn` est documenté (FieldValidationProps) mais n'était pas
 * transmis à la validation. En mode Vuetify, seul `isValidateOnBlur` était appliqué.
 */

const MESSAGE = 'always fails'

// Both rules fail as soon as the field holds a value: the rules receive the field text
const failingVuetifyRule = (value: unknown) => value ? MESSAGE : true
const failingCustomRule: ValidationRule = {
	type: 'custom',
	options: {
		validate: (value: unknown) => !value,
		message: MESSAGE,
	},
}

function mountPicker(props: Pick<SyDatePickerProps, 'validateOn' | 'isValidateOnBlur'>) {
	return mount(SyDatePicker, {
		props: {
			label: 'Début du projet',
			useVuetifyValidation: true,
			rules: [failingVuetifyRule],
			...props,
		},
		attachTo: document.body,
	})
}

async function settle(): Promise<void> {
	await vi.runAllTimersAsync()
	await flushPromises()
	await nextTick()
}

async function openMenu(wrapper: Awaited<ReturnType<typeof mountPicker>>): Promise<void> {
	await nextTick()
	await nextTick()
	await wrapper.find('.sy-date-picker-input__toggle-btn').trigger('click')
	await nextTick()
}

const detailsText = (wrapper: Awaited<ReturnType<typeof mountPicker>>) => wrapper.find('.v-input__details').text()
const showsError = (wrapper: Awaited<ReturnType<typeof mountPicker>>) => wrapper.find('.v-field--error').exists()

// The visual picker relies on timers (opening transition, "today")
beforeEach(() => {
	vi.useFakeTimers()
	vi.setSystemTime(new Date(2025, 8, 1))
})

afterEach(() => {
	vi.useRealTimers()
	document.body.innerHTML = ''
})

describe.each<[string, ValidateOn]>([
	['blur', 'blur'],
	['lazy blur', 'lazy blur'],
])('SyDatePicker validateOn="%s" (mode Vuetify)', (_, validateOn) => {
	it('replaces isValidateOnBlur=false: a typed date is only validated on blur', async () => {
		const wrapper = mountPicker({ validateOn, isValidateOnBlur: false })
		const input = wrapper.find('input')

		await input.trigger('focus')
		await input.setValue('25/12/2026')
		await settle()

		expect(showsError(wrapper)).toBe(false)

		await input.trigger('blur')
		await settle()

		expect(detailsText(wrapper)).toBe(`${MESSAGE}Format JJ/MM/AAAA`)

		wrapper.unmount()
	})

	it('validates a date picked in the visual picker (no focus/blur cycle on the field)', async () => {
		const wrapper = mountPicker({ validateOn, isValidateOnBlur: false })
		await settle()

		await openMenu(wrapper)
		await wrapper.findComponent({ name: 'Calendar' }).find('[data-date="2025-09-04"]').trigger('click')
		await settle()

		expect(detailsText(wrapper)).toBe(`${MESSAGE}Format JJ/MM/AAAA`)

		wrapper.unmount()
	})
})

describe('SyDatePicker validateOn="input" (mode Vuetify)', () => {
	it('replaces isValidateOnBlur=true: a typed date is validated while typing', async () => {
		const wrapper = mountPicker({ validateOn: 'input' })
		const input = wrapper.find('input')

		await input.trigger('focus')
		await input.setValue('25/12/2026')
		await settle()

		expect(detailsText(wrapper)).toBe(`${MESSAGE}Format JJ/MM/AAAA`)

		wrapper.unmount()
	})
})

describe('SyDatePicker validateOn="submit" (mode Vuetify)', () => {
	it('does not validate a typed date on blur', async () => {
		const wrapper = mountPicker({ validateOn: 'submit' })
		const input = wrapper.find('input')

		await input.trigger('focus')
		await input.setValue('25/12/2026')
		await input.trigger('blur')
		await settle()

		expect(showsError(wrapper)).toBe(false)

		wrapper.unmount()
	})

	it('does not validate a date picked in the visual picker', async () => {
		const wrapper = mountPicker({ validateOn: 'submit' })
		await settle()

		await openMenu(wrapper)
		await wrapper.findComponent({ name: 'Calendar' }).find('[data-date="2025-09-04"]').trigger('click')
		await settle()

		expect(showsError(wrapper)).toBe(false)

		wrapper.unmount()
	})

	it('validates on the VForm submit', async () => {
		const wrapper = mount({
			components: { SyDatePicker, VForm },
			template: `
				<VForm>
					<SyDatePicker
						label="Début du projet"
						use-vuetify-validation
						validate-on="submit"
						:rules="[failingVuetifyRule]"
					/>
				</VForm>
			`,
			setup: () => ({ failingVuetifyRule }),
		}, { attachTo: document.body })

		const input = wrapper.find('input')
		await input.setValue('25/12/2026')
		await input.trigger('blur')
		await settle()

		expect(showsError(wrapper)).toBe(false)

		await wrapper.find('form').trigger('submit')
		await flushPromises()

		expect(detailsText(wrapper)).toBe(`${MESSAGE}Format JJ/MM/AAAA`)

		wrapper.unmount()
	})
})

describe('SyDatePicker validateOn (mode Synapse)', () => {
	afterEach(() => {
		document.body.innerHTML = ''
	})

	it('is ignored: isValidateOnBlur still drives the validation', async () => {
		const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
		const wrapper = mount(SyDatePicker, {
			props: {
				label: 'Début du projet',
				validateOn: 'submit',
				customRules: [failingCustomRule],
			},
			attachTo: document.body,
		})
		const input = wrapper.find('input')

		await input.trigger('focus')
		await input.setValue('25/12/2026')
		await settle()

		// isValidateOnBlur defaults to true: no error before the blur, whatever validateOn says
		expect(showsError(wrapper)).toBe(false)

		await input.trigger('blur')
		await settle()

		expect(detailsText(wrapper)).toBe(`${MESSAGE}Format JJ/MM/AAAA`)

		expect(warn.mock.calls.filter(call => String(call[0]).includes('validateOn est ignorée en mode Synapse'))).toHaveLength(1)
		warn.mockRestore()

		wrapper.unmount()
	})
})
