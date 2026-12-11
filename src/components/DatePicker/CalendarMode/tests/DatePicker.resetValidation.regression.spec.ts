import { afterEach, describe, expect, it } from 'vitest'
import { flushPromises, mount, type VueWrapper } from '@vue/test-utils'
import DatePicker from '../DatePicker.vue'
import { createDatePickerResetForm } from './fixtures/createDatePickerResetForm'

let wrapper: VueWrapper | undefined

afterEach(() => wrapper?.unmount())

describe.each([
	{ name: 'combined', mode: { useCombinedMode: true } },
	{ name: 'text', mode: { noCalendar: true } },
])('DatePicker $name reset validation (#2867)', ({ mode }) => {
	it.each([
		{ label: 'Clear validation', keepsValue: true },
		{ label: 'Reset form', keepsValue: false },
		{ label: 'Native reset', keepsValue: false },
		{ label: 'Clear date', keepsValue: true },
		{ label: 'Reset date', keepsValue: false },
	])('returns success and error fields to neutral after $label', async ({ label, keepsValue }) => {
		wrapper = mount(createDatePickerResetForm(mode))
		await flushPromises()
		const inputs = wrapper.findAll('input')
		await inputs[0]!.trigger('focus')
		await inputs[0]!.setValue('15/05/2025')
		await inputs[0]!.trigger('blur')
		await flushPromises()
		await wrapper.get('form').trigger('submit')
		await flushPromises()
		expect(wrapper.findAll('.success-field')).toHaveLength(1)
		expect(wrapper.text()).toContain('requise')

		if (label === 'Native reset') await wrapper.get('form').trigger('reset')
		else await wrapper.findAll('button').find(button => button.text() === label)!.trigger('click')
		await flushPromises()

		expect(wrapper.findAll('.success-field')).toHaveLength(0)
		expect(wrapper.findAll('.error-field')).toHaveLength(0)
		expect(wrapper.text()).not.toContain('requis')
		if (keepsValue) expect(wrapper.get('input').element.value).toBe('15/05/2025')
		else expect(wrapper.get('input').element.value).toBe('')
		expect(wrapper.get('[data-testid="start-model"]').text()).toBe(keepsValue ? '"15/05/2025"' : 'null')

		await wrapper.get('form').trigger('submit')
		await flushPromises()
		expect(wrapper.text()).toContain('requise')
		expect(wrapper.findAll('.success-field')).toHaveLength(keepsValue ? 1 : 0)
	})
})

// Le wrapper conserve son contrat de reset même lorsque l'enfant refuse les interactions.
describe.each([
	{ name: 'text', mode: { noCalendar: true } },
	{ name: 'combined', mode: { useCombinedMode: true } },
])('DatePicker $name reset model', ({ mode }) => {
	it.each([{}, { disabled: true }, { readonly: true }])('emits one empty value with %o', (state) => {
		const datePicker = mount(DatePicker, {
			props: { ...mode, ...state, label: 'Date', modelValue: '15/05/2025' },
		})
		datePicker.vm.reset()
		expect(datePicker.emitted('update:modelValue')).toEqual([[null]])
		datePicker.unmount()
	})
})

// En mode texte, le wrapper vide aussi le champ quand il émet lui-même la valeur vide.
describe('DatePicker text reset display', () => {
	it.each([{}, { disabled: true }, { readonly: true }])('empties the input with %o', async (state) => {
		const datePicker = mount(DatePicker, {
			props: { 'noCalendar': true, ...state, 'label': 'Date', 'modelValue': '15/05/2025', 'onUpdate:modelValue': (value: unknown) => datePicker.setProps({ modelValue: value }) },
		})
		datePicker.vm.reset()
		await flushPromises()
		expect(datePicker.get('input').element.value).toBe('')
		datePicker.unmount()
	})
})
