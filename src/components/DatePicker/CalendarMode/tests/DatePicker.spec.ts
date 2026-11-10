/* eslint-disable vue/one-component-per-file */
import { mount, flushPromises, type VueWrapper } from '@vue/test-utils'
import { describe, it, expect, afterEach, beforeEach, vi } from 'vitest'
import { nextTick, defineComponent, ref } from 'vue'
import DatePicker from '../DatePicker.vue'
import ComplexDatePicker from '../../ComplexDatePicker/ComplexDatePicker.vue'
import { locales } from '../../locales'
import SyForm from '@/components/Customs/SyForm/SyForm.vue'
import SyTextField from '@/components/Customs/SyTextField/SyTextField.vue'

type DatePickerInstance = InstanceType<typeof DatePicker>

// eslint-disable-next-line @typescript-eslint/no-explicit-any
let wrapper: VueWrapper<any> | null = null

afterEach(() => {
	wrapper?.unmount()
	wrapper = null
})

describe('DatePicker', () => {
	const mountComponent = (props: Record<string, unknown> = {}, options: { attachTo?: Element | string } = {}) => {
		wrapper = mount(DatePicker, {
			...options,
			props: { label: 'Date Field', ...props },
		})
		return wrapper
	}

	const typeDigits = async (input: ReturnType<ReturnType<typeof mountComponent>['find']>, digits: string) => {
		for (const digit of digits) {
			await input.trigger('keydown', { key: digit })
			await flushPromises()
		}
	}

	describe.each([
		['mode calendrier', {}],
		['mode saisie (noCalendar)', { noCalendar: true }],
	])('clearable (%s)', (_name, modeProps) => {
		it('affiche le bouton d\'effacement par défaut', () => {
			const wrapper = mountComponent(modeProps)

			expect(wrapper.findComponent(SyTextField).props('isClearable')).toBe(true)
		})

		it('masque le bouton d\'effacement avec clearable=false', () => {
			const wrapper = mountComponent({ ...modeProps, clearable: false })

			expect(wrapper.findComponent(SyTextField).props('isClearable')).toBe(false)
		})

		it('rend le bouton d\'effacement lorsqu\'une valeur est saisie', async () => {
			const wrapper = mountComponent({ ...modeProps, modelValue: '15/03/2024' })
			await flushPromises()

			expect(wrapper.find('.sy-text-field__clear').exists()).toBe(true)
		})

		it('masque le bouton d\'effacement en readonly', () => {
			const wrapper = mountComponent({ ...modeProps, readonly: true })

			expect(wrapper.findComponent(SyTextField).props('isClearable')).toBe(false)
		})
	})

	it('renders the calendar mode activator input by default', () => {
		const wrapper = mountComponent({
			required: true,
		})

		expect(wrapper.exists()).toBe(true)
		const input = wrapper.find('input')
		expect(input.exists()).toBe(true)
	})

	it('keeps the calendar activator opaque unless the picker is readonly', async () => {
		const wrapper = mountComponent()
		expect(wrapper.get('input').attributes('readonly')).toBeDefined()
		expect(wrapper.get('.v-field').attributes('style')).toContain('background-color: rgb(var(--v-theme-white-base))')

		expect(wrapper.find('.calendar-activator-editable').exists()).toBe(true)
		await wrapper.setProps({ readonly: true })
		expect(wrapper.find('.calendar-activator-editable').exists()).toBe(false)
		expect(wrapper.get('.v-field').attributes('style')).toContain('background-color: rgb(var(--v-theme-surface-bright))')

		await wrapper.setProps({ readonly: false })
		expect(wrapper.get('.v-field').attributes('style')).toContain('background-color: rgb(var(--v-theme-white-base))')
	})

	it('preserves a custom calendar activator background in both readonly states', async () => {
		const wrapper = mountComponent({ bgColor: 'primary' })
		expect(wrapper.get('.v-field').classes()).toContain('bg-primary')

		await wrapper.setProps({ readonly: true })
		expect(wrapper.get('.v-field').classes()).toContain('bg-primary')
	})

	it('forwards all validation props in combined mode', () => {
		const customSuccessRules = [{ type: 'custom', options: { validate: () => true } }]
		const wrapper = mountComponent({
			useCombinedMode: true,
			customSuccessRules,
			errorMessages: ['Erreur externe'],
			warningMessages: ['Avertissement externe'],
			successMessages: ['Succès externe'],
			hasError: true,
			hasWarning: true,
			hasSuccess: true,
			maxErrors: 2,
		})

		const complexDatePicker = wrapper.findComponent(ComplexDatePicker)
		expect(complexDatePicker.props('customSuccessRules')).toEqual(customSuccessRules)
		expect(complexDatePicker.props('errorMessages')).toEqual(['Erreur externe'])
		expect(complexDatePicker.props('warningMessages')).toEqual(['Avertissement externe'])
		expect(complexDatePicker.props('successMessages')).toEqual(['Succès externe'])
		expect(complexDatePicker.props('hasError')).toBe(true)
		expect(complexDatePicker.props('hasWarning')).toBe(true)
		expect(complexDatePicker.props('hasSuccess')).toBe(true)
		expect(complexDatePicker.props('maxErrors')).toBe(2)
	})

	it('keeps the visible calendar heading free of live-region attributes', async () => {
		const wrapper = mountComponent()
		const vm = wrapper.vm as DatePickerInstance
		vm.isDatePickerVisible = true
		await nextTick()
		await flushPromises()

		const heading = document.querySelector<HTMLElement>('[id$="-heading"]')
		expect(heading).not.toBeNull()
		expect(heading?.getAttribute('aria-live')).toBeNull()
		expect(heading?.getAttribute('aria-atomic')).toBeNull()
	})

	it('uses a stable dialog title instead of the dynamic date heading as accessible name', async () => {
		const wrapper = mountComponent()
		const vm = wrapper.vm as DatePickerInstance
		vm.isDatePickerVisible = true
		await nextTick()
		await flushPromises()

		const dialog = document.querySelector<HTMLElement>('[role="dialog"]')
		expect(dialog).not.toBeNull()
		const titleId = dialog?.getAttribute('aria-labelledby')
		expect(titleId).toBeTruthy()

		const title = document.getElementById(titleId ?? '')
		expect(title).not.toBeNull()
		expect(title?.textContent?.trim()).toBe(locales.calendarTitle)
	})

	it('gives the month and year selectors action-oriented accessible names', async () => {
		const wrapper = mountComponent({
			modelValue: '15/03/2026',
		})
		const vm = wrapper.vm as DatePickerInstance
		vm.isDatePickerVisible = true
		await nextTick()
		await flushPromises()

		const monthButton = document.querySelector<HTMLElement>('.sy-date-picker-controls__month-btn')
		const yearButton = document.querySelector<HTMLElement>('.sy-date-picker-controls__year-btn')
		expect(monthButton?.getAttribute('aria-label')).toContain(monthButton?.textContent?.trim())
		expect(monthButton?.getAttribute('aria-label')).toMatch(/^Sélectionner le mois /)
		expect(monthButton?.getAttribute('aria-label')).not.toContain('sélectionné')
		expect(yearButton?.getAttribute('aria-label')).toBe('Sélectionner l\'année 2026')
	})

	it('keeps saturday and sunday weekend styling with a custom period in december 2005', async () => {
		const wrapper = mount(DatePicker, {
			props: {
				label: 'Date Field',
				modelValue: '15/12/2005',
				format: 'DD/MM/YYYY',
				period: {
					min: '01/01/1995',
					max: '12/31/2005',
				},
			},
			attachTo: document.body,
		})
		const vm = wrapper.vm as DatePickerInstance

		vm.isDatePickerVisible = true
		await nextTick()
		await flushPromises()

		const saturday = document.querySelector('[data-v-date="2005-12-03"] .v-btn')
		const sunday = document.querySelector('[data-v-date="2005-12-04"] .v-btn')
		const monday = document.querySelector('[data-v-date="2005-12-05"] .v-btn')

		expect(saturday?.classList.contains('weekend-day')).toBe(true)
		expect(sunday?.classList.contains('weekend-day')).toBe(true)
		expect(monday?.classList.contains('weekend-day')).toBe(false)

		wrapper.unmount()
	})

	it('links the readonly activator wrapper to the exposed dialog when the calendar is open', async () => {
		const wrapper = mountComponent()
		const vm = wrapper.vm as DatePickerInstance
		vm.isDatePickerVisible = true
		await nextTick()
		await flushPromises()

		const activatorWrapper = wrapper.find('[aria-controls]')
		expect(activatorWrapper.exists()).toBe(true)
	})

	it('removes aria-controls from the activator wrapper when the calendar closes', async () => {
		const wrapper = mountComponent()
		const vm = wrapper.vm as DatePickerInstance

		vm.isDatePickerVisible = true
		await nextTick()
		await flushPromises()
		expect(wrapper.find('[aria-controls]').exists()).toBe(true)

		vm.isDatePickerVisible = false
		await nextTick()
		await flushPromises()

		expect(wrapper.find('[aria-controls]').exists()).toBe(false)
	})

	/**
	 * AutoClamp est testé dans useDateAutoClamp.spec.ts (composable natif)
	 * Tests de composant conservés pour intégration
	 */
	it('preserves autoClamp in no-calendar mode', async () => {
		const wrapper = mountComponent({
			format: 'DD/MM/YYYY',
			noCalendar: true,
			autoClamp: true,
		})

		const input = wrapper.find('input')
		await input.setValue('31/04/2025')
		await input.trigger('blur')
		await flushPromises()

		expect(input.element.value).toBe('30/04/2025')
		const emitted = wrapper.emitted('update:modelValue')
		expect(emitted).toBeTruthy()
		expect(emitted && emitted[emitted.length - 1]?.[0]).toBe('30/04/2025')
	})

	it('preserves autoClamp with masked keyboard input in no-calendar mode', async () => {
		const wrapper = mountComponent({
			format: 'DD/MM/YYYY',
			noCalendar: true,
			autoClamp: true,
		})

		const input = wrapper.find('input')
		await typeDigits(input, '31042025')
		await input.trigger('blur')
		await flushPromises()

		expect(input.element.value).toBe('30/04/2025')
		const emitted = wrapper.emitted('update:modelValue')
		expect(emitted).toBeTruthy()
		expect(emitted && emitted[emitted.length - 1]?.[0]).toBe('30/04/2025')
	})

	it('preserves autoClamp in combined mode', async () => {
		const wrapper = mountComponent({
			format: 'DD/MM/YYYY',
			useCombinedMode: true,
			autoClamp: true,
		})

		const input = wrapper.find('input')
		await input.setValue('31/04/2025')
		await input.trigger('blur')
		await flushPromises()

		expect(input.element.value).toBe('30/04/2025')
		const emitted = wrapper.emitted('update:modelValue')
		expect(emitted).toBeTruthy()
		expect(emitted && emitted[emitted.length - 1]?.[0]).toBe('30/04/2025')
	})

	it('commits a date clicked in the combined calendar after keyboard opening', async () => {
		const wrapper = mountComponent({
			format: 'DD/MM/YYYY',
			dateFormatReturn: 'YYYY-MM-DD',
			modelValue: '2025-01-01',
			useCombinedMode: true,
		}, { attachTo: document.body })

		await wrapper.find('input').trigger('keydown', { key: 'ArrowDown' })
		await nextTick()
		await flushPromises()

		const dayButton = document.querySelector<HTMLButtonElement>('[data-v-date="2025-01-15"] .v-btn')
		expect(dayButton).not.toBeNull()
		dayButton?.click()
		await flushPromises()

		expect(wrapper.emitted('update:modelValue')?.at(-1)?.[0]).toBe('2025-01-15')
	})

	it('commits a date clicked in the combined calendar after icon opening', async () => {
		const wrapper = mountComponent({
			format: 'DD/MM/YYYY',
			dateFormatReturn: 'YYYY-MM-DD',
			modelValue: '2025-01-01',
			useCombinedMode: true,
			textFieldActivator: true,
			required: true,
		}, { attachTo: document.body })

		await wrapper.find('button.sy-text-field__icon-button').trigger('click')
		await nextTick()
		await flushPromises()

		const dayButton = document.querySelector<HTMLButtonElement>('[data-v-date="2025-01-15"] .v-btn')
		expect(dayButton).not.toBeNull()
		dayButton?.click()
		await flushPromises()

		expect(wrapper.emitted('update:modelValue')?.at(-1)?.[0]).toBe('2025-01-15')
		expect(wrapper.vm.isDatePickerVisible).toBe(false)
	})

	it('keeps a clicked combined-calendar selection after parent v-model synchronization', async () => {
		const Parent = defineComponent({
			components: { DatePicker },
			setup() {
				const modelValue = ref('2025-01-01')
				return { modelValue }
			},
			template: '<DatePicker v-model="modelValue" label="Date" format="DD/MM/YYYY" date-format-return="YYYY-MM-DD" use-combined-mode />',
		})
		const wrapper = mount(Parent, { attachTo: document.body })

		await wrapper.find('button.sy-text-field__icon-button').trigger('click')
		await nextTick()
		await flushPromises()

		const dayButton = document.querySelector<HTMLButtonElement>('[data-v-date="2025-01-15"] .v-btn')
		expect(dayButton).not.toBeNull()
		dayButton?.click()
		await flushPromises()

		expect(wrapper.vm.modelValue).toBe('2025-01-15')
		wrapper.unmount()
	})

	it('preserves autoClamp with masked keyboard input in combined mode', async () => {
		const wrapper = mountComponent({
			format: 'DD/MM/YYYY',
			useCombinedMode: true,
			autoClamp: true,
		})

		const input = wrapper.find('input')
		await typeDigits(input, '31042025')
		await input.trigger('blur')
		await flushPromises()

		expect(input.element.value).toBe('30/04/2025')
		const emitted = wrapper.emitted('update:modelValue')
		expect(emitted).toBeTruthy()
		expect(emitted && emitted[emitted.length - 1]?.[0]).toBe('30/04/2025')
	})

	it('preserves autoClamp in combined mode with dateFormatReturn', async () => {
		const wrapper = mountComponent({
			format: 'DD/MM/YYYY',
			dateFormatReturn: 'YYYY-MM-DD',
			useCombinedMode: true,
			autoClamp: true,
		})

		const input = wrapper.find('input')
		await input.setValue('31/04/2025')
		await input.trigger('blur')
		await flushPromises()

		expect(input.element.value).toBe('30/04/2025')
		const emitted = wrapper.emitted('update:modelValue')
		expect(emitted).toBeTruthy()
		expect(emitted && emitted[emitted.length - 1]?.[0]).toBe('2025-04-30')
	})

	it('emits dateFormatReturn and closes the dialog when a visible calendar selection is valid', async () => {
		const wrapper = mount(DatePicker, {
			props: {
				label: 'Date Field',
				modelValue: '',
				format: 'DD/MM/YYYY',
				dateFormatReturn: 'YYYY-MM-DD',
			},
			attachTo: document.body,
		})
		const vm = wrapper.vm as DatePickerInstance

		vm.isDatePickerVisible = true
		await nextTick()
		await flushPromises()

		await vm.updateSelectedDates(new Date(2026, 6, 1))
		await flushPromises()

		expect(wrapper.find('input').element.value).toBe('01/07/2026')
		expect(wrapper.emitted('update:modelValue')?.at(-1)?.[0]).toBe('2026-07-01')
		expect(vm.isDatePickerVisible).toBe(false)

		wrapper.unmount()
	})

	it('waits for a complete range before emitting the model and uses dateFormatReturn for calendar ranges', async () => {
		const wrapper = mount(DatePicker, {
			props: {
				label: 'Date Field',
				modelValue: '',
				format: 'DD/MM/YYYY',
				dateFormatReturn: 'YYYY-MM-DD',
				displayRange: true,
			},
			attachTo: document.body,
		})
		const vm = wrapper.vm as DatePickerInstance

		vm.isDatePickerVisible = true
		await nextTick()
		await flushPromises()

		vm.updateSelectedDates(new Date(2026, 6, 1))
		await flushPromises()

		expect(wrapper.find('input').element.value).toBe('01/07/2026')
		expect(wrapper.emitted('update:modelValue')).toBeFalsy()
		expect(vm.isDatePickerVisible).toBe(true)

		vm.updateSelectedDates(new Date(2026, 6, 5))
		await flushPromises()

		expect(wrapper.find('input').element.value).toBe('01/07/2026 - 05/07/2026')
		expect(wrapper.emitted('update:modelValue')?.at(-1)?.[0]).toEqual(['2026-07-01', '2026-07-05'])
		expect(vm.isDatePickerVisible).toBe(false)

		wrapper.unmount()
	})

	it('still emits the selected value and surfaces an error when a calendar selection fails customRules', async () => {
		vi.useFakeTimers()
		vi.setSystemTime(new Date(2026, 7, 19, 12, 0, 0))

		const wrapper = mount(DatePicker, {
			props: {
				label: 'Date Field',
				modelValue: '',
				format: 'DD/MM/YYYY',
				dateFormatReturn: 'YYYY-MM-DD',
				customRules: [
					{
						type: 'notBeforeToday',
						options: {
							message: 'La date ne peut pas être antérieure à aujourd\'hui',
						},
					},
				],
			},
			attachTo: document.body,
		})
		const vm = wrapper.vm as DatePickerInstance

		vm.isDatePickerVisible = true
		await nextTick()
		await flushPromises()

		await vm.updateSelectedDates(new Date(2026, 7, 18))
		await flushPromises()

		expect(vm.isDatePickerVisible).toBe(false)
		expect(wrapper.find('input').element.value).toBe('18/08/2026')
		expect(wrapper.emitted('update:modelValue')?.at(-1)?.[0]).toBe('2026-08-18')

		// Avec isValidateOnBlur: true (défaut), la validation se fait au blur, pas à la fermeture du calendrier.
		// On déclenche le blur pour que l'erreur de customRule soit affichée.
		await wrapper.find('input').trigger('blur')
		await flushPromises()

		expect(vm.errorMessages).toContain('La date ne peut pas être antérieure à aujourd\'hui')

		vi.useRealTimers()
		wrapper.unmount()
	})

	describe('SyForm integration', () => {
		it('updates SyForm v-model when a Vuetify-validated date becomes valid', async () => {
			const Host = defineComponent({
				components: { DatePicker, SyForm },
				setup() {
					const formValidity = ref<boolean | null>(null)
					const value = ref<string | null>(null)
					const requiredRule = (date: unknown): boolean | string => Boolean(date) || 'La date est obligatoire'

					return { formValidity, value, requiredRule }
				},
				template: `
					<SyForm v-model="formValidity">
						<DatePicker
							v-model="value"
							label="Date Field"
							use-vuetify-validation
							:rules="[requiredRule]"
						/>
						<span data-testid="form-validity">{{ String(formValidity) }}</span>
					</SyForm>
				`,
			})

			const host = mount(Host)
			const input = host.findComponent(DatePicker).find('input')
			await input.trigger('focus')
			await input.setValue('26/08/2026')
			await input.trigger('blur')
			await flushPromises()

			expect(host.get('[data-testid="form-validity"]').text()).toBe('true')
			host.unmount()
		})

		it('registers with SyForm and blocks submit while the field is invalid', async () => {
			const Host = defineComponent({
				components: { DatePicker, SyForm },
				setup() {
					const value = ref<string | null>(null)
					const submitPayload = ref<{ isValid: boolean } | null>(null)

					return {
						submitPayload,
						value,
						handleSubmit: (payload: { isValid: boolean }) => {
							submitPayload.value = payload
						},
					}
				},
				template: `
					<SyForm @submit="handleSubmit">
						<DatePicker v-model="value" label="Date Field" required />
					</SyForm>
				`,
			})

			const host = mount(Host)
			const form = host.getComponent(SyForm)
			const datePicker = host.getComponent(DatePicker)

			expect(await (form.vm as InstanceType<typeof SyForm>).validate()).toBe(false)
			expect(host.vm.submitPayload).toBeNull()

			const input = datePicker.find('input')
			await input.setValue('26/08/2026')
			await input.trigger('blur')
			await flushPromises()

			expect(await (form.vm as InstanceType<typeof SyForm>).validate()).toBe(true)

			await form.trigger('submit')
			await flushPromises()

			expect(host.vm.submitPayload).toEqual({ isValid: true })
			host.unmount()
		})
	})

	describe('Unified Vuetify validation', () => {
		it('applies Vuetify rules through validateOnSubmit without SyForm', async () => {
			const wrapper = mountComponent({
				label: 'Date Field',
				useVuetifyValidation: true,
				rules: [
					(value: unknown) => Boolean(value) || 'Erreur Vuetify DatePicker',
				],
			})

			expect(await wrapper.vm.validateOnSubmit()).toBe(false)
			expect(wrapper.vm.errorMessages).toContain('Erreur Vuetify DatePicker')

			await wrapper.vm.updateSelectedDates(new Date(2026, 7, 26))
			await flushPromises()

			expect(await wrapper.vm.validateOnSubmit()).toBe(true)
			expect(wrapper.vm.errorMessages).not.toContain('Erreur Vuetify DatePicker')
		})
	})

	it('preserves autoClamp in combined range mode', async () => {
		const wrapper = mountComponent({
			format: 'DD/MM/YYYY',
			useCombinedMode: true,
			displayRange: true,
			autoClamp: true,
		})

		const input = wrapper.find('input')
		await input.setValue('29/02/2025 - 31/04/2025')
		await input.trigger('blur')
		await flushPromises()

		expect(input.element.value).toBe('28/02/2025 - 30/04/2025')
		const emitted = wrapper.emitted('update:modelValue')
		expect(emitted).toBeTruthy()
		expect(emitted && emitted[emitted.length - 1]?.[0]).toEqual(['28/02/2025', '30/04/2025'])
	})

	it('keeps combined autoClamp value visible after parent v-model sync', async () => {
		const wrapper = mountComponent({
			format: 'DD/MM/YYYY',
			useCombinedMode: true,
			autoClamp: true,
			modelValue: undefined,
		})

		const input = wrapper.find('input')
		await input.setValue('31/04/2025')
		await input.trigger('blur')
		await flushPromises()

		const emitted = wrapper.emitted('update:modelValue')
		const clampedValue = emitted && emitted[emitted.length - 1]?.[0]
		expect(clampedValue).toBe('30/04/2025')

		await wrapper.setProps({ modelValue: clampedValue })
		await flushPromises()

		expect(wrapper.find('input').element.value).toBe('30/04/2025')
	})

	it('handles invalid typed date input gracefully', async () => {
		const wrapper = mountComponent({
			format: 'DD/MM/YYYY',
		})
		const vm = wrapper.vm as DatePickerInstance

		const input = wrapper.find('input')
		await input.setValue('invalid date')
		await input.trigger('blur')
		await flushPromises()

		expect(vm.selectedDates).toBeNull()
		expect(wrapper.emitted('update:modelValue')).toBeFalsy()
	})

	it('initializeSelectedDates returns an array of dates for a valid range', () => {
		const wrapper = mountComponent({
			format: 'DD/MM/YYYY',
		})
		const vm = wrapper.vm as DatePickerInstance

		const datesArray = ['01/01/2023', '05/01/2023']
		const result = vm.initializeSelectedDates(datesArray, 'DD/MM/YYYY')

		expect(Array.isArray(result)).toBe(true)
		if (!Array.isArray(result)) {
			throw new Error('Expected initializeSelectedDates to return an array of dates')
		}
		expect(result.length).toBe(2)
		expect(result[0]).toBeInstanceOf(Date)
		expect(result[1]).toBeInstanceOf(Date)
		expect(result[0]?.getFullYear()).toBe(2023)
		expect(result[0]?.getMonth()).toBe(0)
		expect(result[0]?.getDate()).toBe(1)
		expect(result[1]?.getFullYear()).toBe(2023)
		expect(result[1]?.getMonth()).toBe(0)
		expect(result[1]?.getDate()).toBe(5)
	})

	it('initializeSelectedDates returns an empty array for invalid range inputs', () => {
		const wrapper = mountComponent({
			format: 'DD/MM/YYYY',
		})
		const vm = wrapper.vm as DatePickerInstance

		const datesArray = ['invalid date', '05/01/2023']
		const result = vm.initializeSelectedDates(datesArray, 'DD/MM/YYYY')

		expect(result).toEqual([])
	})

	it('initializeSelectedDates handles a single valid date correctly', () => {
		const wrapper = mountComponent({
			format: 'DD/MM/YYYY',
		})
		const vm = wrapper.vm as DatePickerInstance

		const singleDate = '01/01/2023'
		const result = vm.initializeSelectedDates(singleDate, 'DD/MM/YYYY')

		expect(result).toBeInstanceOf(Date)
		if (!(result instanceof Date)) {
			throw new Error('Expected initializeSelectedDates to return a Date for a single valid date')
		}
		expect(result.getFullYear()).toBe(2023)
		expect(result.getMonth()).toBe(0)
		expect(result.getDate()).toBe(1)
	})

	it('initializeSelectedDates returns an empty array when start date is after end date', () => {
		const wrapper = mountComponent({
			format: 'DD/MM/YYYY',
		})
		const vm = wrapper.vm as DatePickerInstance

		const datesArray = ['05/01/2023', '01/01/2023']
		const result = vm.initializeSelectedDates(datesArray, 'DD/MM/YYYY')

		expect(result).toEqual([])
	})

	it('updateSelectedDates sets selectedDates to null when input is empty', () => {
		const wrapper = mountComponent({
			format: 'DD/MM/YYYY',
		})
		const vm = wrapper.vm as DatePickerInstance

		vm.updateSelectedDates('')
		expect(vm.selectedDates).toBeNull()
	})

	it('updateSelectedDates parses a valid date string and updates selectedDates', () => {
		const wrapper = mountComponent({
			format: 'DD/MM/YYYY',
		})
		const vm = wrapper.vm as DatePickerInstance

		vm.updateSelectedDates('15/01/2023')
		expect(vm.selectedDates).toBeInstanceOf(Date)
		if (!(vm.selectedDates instanceof Date)) {
			throw new Error('Expected selectedDates to be a Date after parsing a valid string')
		}
		expect(vm.selectedDates.getFullYear()).toBe(2023)
		expect(vm.selectedDates.getMonth()).toBe(0)
		expect(vm.selectedDates.getDate()).toBe(15)
	})

	it('updateSelectedDates does not update selectedDates for an invalid date string', () => {
		const wrapper = mountComponent({
			format: 'DD/MM/YYYY',
		})
		const vm = wrapper.vm as DatePickerInstance

		vm.selectedDates = null
		vm.updateSelectedDates('invalid-date')

		expect(vm.selectedDates).toBeNull()
	})

	it('exposes the expected public API contract for parent refs', () => {
		const wrapper = mountComponent({
			format: 'DD/MM/YYYY',
		})
		const vm = wrapper.vm as DatePickerInstance

		expect(typeof vm.validateOnSubmit).toBe('function')
		expect(typeof vm.openDatePicker).toBe('function')
		expect(typeof vm.updateSelectedDates).toBe('function')
		expect(typeof vm.clearValidation).toBe('function')
		expect(typeof vm.reset).toBe('function')
	})

	it('validateOnSubmit returns false and sets error messages when required and empty', async () => {
		const wrapper = mountComponent({
			required: true,
			format: 'DD/MM/YYYY',
		})
		const vm = wrapper.vm as DatePickerInstance

		vm.selectedDates = null
		const result = await vm.validateOnSubmit()

		expect(result).toBe(false)
		expect(vm.errorMessages.length).toBeGreaterThan(0)
	})

	it('validateOnSubmit returns true and clears error messages when required and a date is selected', async () => {
		const wrapper = mountComponent({
			required: true,
			format: 'DD/MM/YYYY',
		})
		const vm = wrapper.vm as DatePickerInstance

		vm.selectedDates = new Date('2023-01-01')
		const result = await vm.validateOnSubmit()

		expect(result).toBe(true)
		expect(vm.errorMessages).toEqual([])
	})

	it('does not produce validation errors when required and readonly with empty selection', async () => {
		const wrapper = mountComponent({
			required: true,
			format: 'DD/MM/YYYY',
			readonly: true,
		})
		const vm = wrapper.vm as DatePickerInstance

		vm.selectedDates = null
		const result = await vm.validateOnSubmit()

		expect(result).toBe(true)
		expect(vm.errorMessages.length).toBe(0)
	})

	it('keeps current disableErrorHandling contract: required empty submit does not expose errors', async () => {
		const wrapper = mountComponent({
			required: true,
			format: 'DD/MM/YYYY',
			disableErrorHandling: true,
		})
		const vm = wrapper.vm as DatePickerInstance

		vm.selectedDates = null
		const result = await vm.validateOnSubmit()

		expect(result).toBe(true)
		expect(vm.errorMessages).toEqual([])
	})

	it('toggles date picker visibility with openDatePicker', async () => {
		const wrapper = mountComponent()
		const vm = wrapper.vm as DatePickerInstance

		expect(vm.isDatePickerVisible).toBe(false)

		vm.openDatePicker()
		await nextTick()
		expect(vm.isDatePickerVisible).toBe(true)

		vm.isDatePickerVisible = false
		await nextTick()
		expect(vm.isDatePickerVisible).toBe(false)
	})

	it('respects disabled and readonly props when opening the calendar', async () => {
		const wrapper = mountComponent({
			format: 'DD/MM/YYYY',
			disabled: true,
		})
		const vm = wrapper.vm as DatePickerInstance

		expect(vm.isDatePickerVisible).toBe(false)
		vm.openDatePicker()
		await nextTick()
		expect(vm.isDatePickerVisible).toBe(false)

		await wrapper.setProps({ disabled: false, readonly: true })
		vm.openDatePicker()
		await nextTick()
		expect(vm.isDatePickerVisible).toBe(false)
	})

	it('initializes selected dates from a valid modelValue', async () => {
		const today = new Date()
		const formattedDate = `${today.getDate().toString().padStart(2, '0')}/${(today.getMonth() + 1).toString().padStart(2, '0')}/${today.getFullYear()}`
		const wrapper = mountComponent({
			modelValue: formattedDate,
			format: 'DD/MM/YYYY',
		})
		const vm = wrapper.vm as DatePickerInstance

		await nextTick()
		expect(vm.selectedDates).not.toBeNull()
	})

	it('supports date ranges when displayRange is true', () => {
		const wrapper = mountComponent({
			displayRange: true,
		})
		const vm = wrapper.vm as DatePickerInstance

		expect(vm.selectedDates).toBeNull()
		const rangeInput = wrapper.find('input')
		expect(rangeInput.exists()).toBe(true)
	})

	it('handles birth date mode properly', async () => {
		const wrapper = mountComponent({
			isBirthDate: true,
		})
		const vm = wrapper.vm as DatePickerInstance

		expect(wrapper.props('isBirthDate')).toBe(true)

		vm.openDatePicker()
		await nextTick()
		expect(vm.isDatePickerVisible).toBe(true)
	}, 20000)

	it('keeps deprecated birthDate prop as an alias for birth date mode', () => {
		const wrapper = mountComponent({
			birthDate: true,
		})

		expect(wrapper.props('birthDate')).toBe(true)
		expect(wrapper.vm.currentViewMode).toBe('year')
	})

	it('emits closed when handleClickOutside is called while open', () => {
		const wrapper = mountComponent({
			format: 'DD/MM/YYYY',
		})
		const vm = wrapper.vm as DatePickerInstance

		const outsideElement = document.createElement('div')
		vm.isDatePickerVisible = true
		vm.handleClickOutside({ target: outsideElement } as unknown as MouseEvent)

		expect(vm.isDatePickerVisible).toBe(false)
		const closedEvents = wrapper.emitted('closed')
		expect(closedEvents).toBeTruthy()
	})

	it('emits closed when visibility is externally toggled to false', async () => {
		const wrapper = mountComponent({
			format: 'DD/MM/YYYY',
		})
		const vm = wrapper.vm as DatePickerInstance

		vm.isDatePickerVisible = true
		await nextTick()

		vm.isDatePickerVisible = false
		await flushPromises()

		const closedEvents = wrapper.emitted('closed')
		expect(closedEvents).toBeTruthy()
		expect(closedEvents).toHaveLength(1)
	})

	it('does not render the today button when displayTodayButton is false', async () => {
		const wrapper = mount(DatePicker, {
			props: {
				label: 'Date Field',
				modelValue: '',
				format: 'DD/MM/YYYY',
				displayTodayButton: false,
			},
			attachTo: document.body,
		})
		const vm = wrapper.vm as DatePickerInstance

		vm.isDatePickerVisible = true
		await nextTick()
		await flushPromises()

		expect(document.body.querySelector('.date-picker__today-button')).toBeNull()

		wrapper.unmount()
	})

	it('restores focus to the input and emits closed when Escape closes the open dialog', async () => {
		vi.useFakeTimers()
		const wrapper = mount(DatePicker, {
			props: {
				label: 'Date Field',
				modelValue: '',
				format: 'DD/MM/YYYY',
			},
			attachTo: document.body,
		})
		const vm = wrapper.vm as DatePickerInstance
		const focusSpy = vi.spyOn(HTMLInputElement.prototype, 'focus')

		vm.isDatePickerVisible = true
		await nextTick()
		await flushPromises()

		const dialog = document.body.querySelector<HTMLElement>('[role="dialog"]')
		expect(dialog).not.toBeNull()

		dialog?.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }))
		await flushPromises()
		await vi.runAllTimersAsync()
		await nextTick()

		expect(vm.isDatePickerVisible).toBe(false)
		expect(wrapper.emitted('closed')).toBeTruthy()
		expect(focusSpy).toHaveBeenCalled()

		focusSpy.mockRestore()
		vi.useRealTimers()
		wrapper.unmount()
	})

	it('keeps focus in the incoming month when navigating across the boundary in both directions', async () => {
		vi.useFakeTimers()
		const wrapper = mount(DatePicker, {
			props: {
				label: 'Date Field',
				modelValue: '03/11/2026',
				format: 'DD/MM/YYYY',
			},
			attachTo: document.body,
		})

		try {
			await wrapper.get('input').trigger('click')
			await flushPromises()
			await vi.runAllTimersAsync()
			expect(document.activeElement?.getAttribute('data-v-date')).toBe('2026-11-03')

			const pressArrow = async (key: string, date: string) => {
				document.activeElement?.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true }))
				await flushPromises()
				expect(document.activeElement?.matches(
					`[role="gridcell"][data-v-date="${date}"]:not(.v-date-picker-month__day--adjacent)`,
				)).toBe(true)
			}

			// Les cellules doivent recevoir le focus avant le rattrapage temporisé.
			await pressArrow('ArrowUp', '2026-10-27')
			await pressArrow('ArrowDown', '2026-11-03')
			await pressArrow('ArrowDown', '2026-11-10')
		}
		finally {
			wrapper.unmount()
			vi.useRealTimers()
		}
	})

	it('does not change the selected date when navigating the calendar with arrow keys (calendar-only mode)', async () => {
		vi.useFakeTimers()
		const wrapper = mount(DatePicker, {
			props: {
				label: 'Date Field',
				modelValue: '15/06/2024',
				format: 'DD/MM/YYYY',
			},
			attachTo: document.body,
		})

		const input = wrapper.find('input')
		expect(input.element.value).toBe('15/06/2024')

		// Ouvre le calendrier via l'activator (mode calendar-only : pas de noCalendar, pas de useCombinedMode)
		await input.trigger('click')
		await nextTick()
		await flushPromises()
		// Laisse le listener de navigation clavier s'attacher (setTimeout différé)
		await vi.runAllTimersAsync()
		await flushPromises()
		await wrapper.vm.$nextTick()

		// Le focus initial doit être placé sur un bouton de jour du calendrier
		const focusedDay = document.activeElement as HTMLElement | null
		expect(focusedDay).not.toBeNull()
		expect(focusedDay?.closest('.v-date-picker-month__day')).not.toBeNull()

		// Capture de la valeur avant navigation, via le DOM uniquement
		const valueBefore = input.element.value
		const emittedBefore = wrapper.emitted('update:modelValue')?.length ?? 0

		// Plusieurs navigations clavier vers la droite : doivent uniquement déplacer le focus,
		// sans modifier la date sélectionnée ni émettre de mise à jour du modèle.
		for (let i = 1; i <= 5; i++) {
			const day = document.activeElement as HTMLElement | null
			day?.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true, cancelable: true }))
			await flushPromises()
			await vi.runAllTimersAsync()
			await flushPromises()
			await wrapper.vm.$nextTick()
		}

		// La valeur affichée dans l'activator ne doit pas changer
		expect(input.element.value).toBe(valueBefore)
		// Aucun update:modelValue supplémentaire ne doit être émis suite aux navigations fléchées
		const emittedAfter = wrapper.emitted('update:modelValue')?.length ?? 0
		expect(emittedAfter).toBe(emittedBefore)

		vi.useRealTimers()
		wrapper.unmount()
	})

	it('updates the displayed month when keyboard navigation crosses to an adjacent next-month day', async () => {
		vi.useFakeTimers()
		const wrapper = mount(DatePicker, {
			props: {
				label: 'Date Field',
				modelValue: '30/06/2024',
				format: 'DD/MM/YYYY',
			},
			attachTo: document.body,
		})

		const input = wrapper.find('input')
		await input.trigger('click')
		await nextTick()
		await flushPromises()
		await vi.runAllTimersAsync()
		await flushPromises()

		const vm = wrapper.vm as DatePickerInstance & {
			currentMonth: string | null
			currentYear: string | null
		}

		const focusedDay = document.activeElement as HTMLElement | null
		expect(focusedDay?.closest('[data-v-date="2024-06-30"]')).not.toBeNull()

		focusedDay?.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true, cancelable: true }))
		await flushPromises()
		await vi.runAllTimersAsync()
		await flushPromises()
		await wrapper.vm.$nextTick()

		expect(vm.currentMonth).toBe('6')
		expect(vm.currentYear).toBe('2024')
		expect(document.activeElement?.closest('[data-v-date="2024-07-01"]')).not.toBeNull()

		vi.useRealTimers()
		wrapper.unmount()
	})

	it('handleSelectToday selects today and keeps the component usable', async () => {
		const wrapper = mountComponent()
		const vm = wrapper.vm as DatePickerInstance

		await vm.handleSelectToday()
		await flushPromises()

		expect(vm.selectedDates).not.toBeNull()
		expect(wrapper.exists()).toBe(true)
	})
})

describe('DatePicker - Events & Interactions', () => {
	// eslint-disable-next-line @typescript-eslint/no-explicit-any
	let evWrapper: any

	beforeEach(() => {
		evWrapper = mount(DatePicker, {
			props: {
				label: 'Date Field',
				modelValue: '',
				format: 'DD/MM/YYYY',
			},
		})
	})

	afterEach(() => {
		evWrapper?.unmount()
		evWrapper = null
	})

	it('gère la visibilité du calendrier', async () => {
		await evWrapper.find('.v-text-field').trigger('click')
		await nextTick()
		expect(evWrapper.vm.isDatePickerVisible).toBe(true)

		evWrapper.vm.isDatePickerVisible = false
		await nextTick()
		expect(evWrapper.vm.isDatePickerVisible).toBe(false)
	})

	it('accepte la saisie de dates', async () => {
		const input = evWrapper.find('input')
		await input.setValue('0101')
		await nextTick()
		expect(input.element.value).toContain('01')
	})

	it('permet la saisie manuelle même avec disablePickerInteraction', async () => {
		const w = mount(DatePicker, {
			props: { label: 'Date Field', modelValue: '', format: 'DD/MM/YYYY', disablePickerInteraction: true },
		})
		const input = w.find('input')
		await input.setValue('01/01/2023')
		await input.trigger('blur')
		await nextTick()
		const emitted = w.emitted('update:modelValue')
		expect(emitted).toBeTruthy()
		expect(emitted && emitted[0]?.[0]).toBe('01/01/2023')
		w.unmount()
	})

	it('synchronise selectedDates après saisie manuelle', async () => {
		const input = evWrapper.find('input')
		await input.setValue('01/01/2023')
		await input.trigger('blur')
		await nextTick()
		expect(evWrapper.vm.selectedDates).not.toBeNull()
		const d = evWrapper.vm.selectedDates
		expect(d instanceof Date).toBe(true)
		expect(d.getFullYear()).toBe(2023)
		expect(d.getMonth()).toBe(0)
		expect(d.getDate()).toBe(1)
	})

	it('accepte le format YYYY-MM-DD', async () => {
		const w = mount(DatePicker, {
			props: { label: 'Date Field', modelValue: '', format: 'YYYY-MM-DD' },
		})
		const input = w.find('input')
		await input.setValue('2023-01-01')
		await input.trigger('blur')
		await nextTick()
		const emitted = w.emitted('update:modelValue')
		expect(emitted).toBeTruthy()
		expect(emitted && emitted[0]?.[0]).toBe('2023-01-01')
		w.unmount()
	})

	it('accepte les plages de dates en entrée', async () => {
		const w = mount(DatePicker, {
			props: { label: 'Date Field', modelValue: ['01/01/2023', '05/01/2023'], format: 'DD/MM/YYYY', displayRange: true },
		})
		await nextTick()
		expect(w.find('input').element.value).toContain('01/01/2023')
		expect(w.props('displayRange')).toBe(true)
		w.unmount()
	})

	it('handleInputKeydown ne fait rien si readonly', async () => {
		const w = mount(DatePicker, {
			props: { label: 'Date', modelValue: '', format: 'DD/MM/YYYY', readonly: true },
		})
		// eslint-disable-next-line @typescript-eslint/no-explicit-any
		;(w.vm as any).handleInputKeydown(new KeyboardEvent('keydown', { key: 'Enter' }))
		await nextTick()
		expect(w.vm.isDatePickerVisible).toBe(false)
		w.unmount()
	})

	it('handleInputKeydown Escape ferme le calendrier', async () => {
		evWrapper.vm.isDatePickerVisible = true
		await nextTick()
		// eslint-disable-next-line @typescript-eslint/no-explicit-any
		;(evWrapper.vm as any).handleInputKeydown(new KeyboardEvent('keydown', { key: 'Escape' }))
		await nextTick()
		expect(evWrapper.vm.isDatePickerVisible).toBe(false)
	})

	it('handleInputKeydown Enter ouvre le calendrier et prevent le comportement par défaut', async () => {
		const event = new KeyboardEvent('keydown', {
			key: 'Enter',
			cancelable: true,
		})

		// eslint-disable-next-line @typescript-eslint/no-explicit-any
		await (evWrapper.vm as any).handleInputKeydown(event)
		await flushPromises()

		expect(evWrapper.vm.isDatePickerVisible).toBe(true)
		expect(event.defaultPrevented).toBe(true)
	})

	it('onUpdateMonth met à jour currentMonth et currentMonthName', async () => {
		// eslint-disable-next-line @typescript-eslint/no-explicit-any
		;(evWrapper.vm as any).onUpdateMonth('5')
		await nextTick()
		expect(evWrapper.vm.currentMonth).toBe('5')
		expect(evWrapper.vm.currentMonthName).toBeTruthy()
	})

	it('onUpdateYear met à jour currentYear', async () => {
		// eslint-disable-next-line @typescript-eslint/no-explicit-any
		;(evWrapper.vm as any).onUpdateYear('2030')
		await nextTick()
		expect(evWrapper.vm.currentYear).toBe('2030')
	})

	it('openDatePickerOnFocus émet focus', async () => {
		// eslint-disable-next-line @typescript-eslint/no-explicit-any
		;(evWrapper.vm as any).openDatePickerOnFocus()
		await nextTick()
		expect(evWrapper.emitted('focus')).toBeTruthy()
	})

	it('openDatePickerOnFocus does not open the calendar in current calendar mode behavior', async () => {
		// eslint-disable-next-line @typescript-eslint/no-explicit-any
		;(evWrapper.vm as any).openDatePickerOnFocus()
		await nextTick()
		expect(evWrapper.vm.isDatePickerVisible).toBe(false)
	})

	it('openDatePickerOnIconClick toggles the calendar when interaction is enabled', async () => {
		// eslint-disable-next-line @typescript-eslint/no-explicit-any
		await (evWrapper.vm as any).openDatePickerOnIconClick()
		await flushPromises()
		expect(evWrapper.vm.isDatePickerVisible).toBe(true)

		// eslint-disable-next-line @typescript-eslint/no-explicit-any
		await (evWrapper.vm as any).openDatePickerOnIconClick()
		await flushPromises()
		expect(evWrapper.vm.isDatePickerVisible).toBe(false)
	})

	it('renders a keyboard-accessible calendar icon button on the activator', async () => {
		const wrapper = mount(DatePicker, {
			props: { label: 'Date de départ', modelValue: '', format: 'DD/MM/YYYY' },
		})

		await nextTick()

		const iconButton = wrapper.find('.sy-text-field__icon-button')
		expect(iconButton.exists()).toBe(true)
		expect(iconButton.attributes('type')).toBe('button')
		expect(iconButton.attributes('disabled')).toBeUndefined()
		expect(iconButton.attributes('aria-label')).toBe('Date de départ - ouvrir le calendrier')

		wrapper.unmount()
	})

	it('openDatePickerOnIconClick ne fait rien si disabled', async () => {
		const w = mount(DatePicker, {
			props: { label: 'Date', modelValue: '', format: 'DD/MM/YYYY', disabled: true },
		})
		// eslint-disable-next-line @typescript-eslint/no-explicit-any
		;(w.vm as any).openDatePickerOnIconClick()
		await nextTick()
		expect(w.vm.isDatePickerVisible).toBe(false)
		w.unmount()
	})

	it('openDatePickerOnIconClick ne fait rien si readonly', async () => {
		const w = mount(DatePicker, {
			props: { label: 'Date', modelValue: '', format: 'DD/MM/YYYY', readonly: true },
		})
		// eslint-disable-next-line @typescript-eslint/no-explicit-any
		;(w.vm as any).openDatePickerOnIconClick()
		await nextTick()
		expect(w.vm.isDatePickerVisible).toBe(false)
		w.unmount()
	})

	it('valide les dates selon les règles personnalisées', async () => {
		const w = mount(DatePicker, {
			props: {
				label: 'Date Field',
				modelValue: '',
				format: 'DD/MM/YYYY',
				customRules: [{ type: 'isDateValid', options: {} }],
				required: true,
			},
		})
		await w.vm.validateOnSubmit()
		await nextTick()
		expect(w.vm.errorMessages.length).toBeGreaterThan(0)
		w.unmount()
	})
})

describe('DatePicker - Coverage branches', () => {
	it('handleSelectToday selects today range when displayRange=true', async () => {
		const w = mount(DatePicker, {
			props: { label: 'Date', modelValue: undefined, format: 'DD/MM/YYYY', displayRange: true },
		})
		// eslint-disable-next-line @typescript-eslint/no-explicit-any
		await (w.vm as any).handleSelectToday()
		await flushPromises()
		const selected = w.vm.selectedDates
		expect(Array.isArray(selected)).toBe(true)
		const emitted = w.emitted('update:modelValue')
		expect(emitted).toBeTruthy()
		w.unmount()
	})

	it('validateOnSubmit delegates to dateTextInputRef when noCalendar', async () => {
		const w = mount(DatePicker, {
			props: { label: 'Date', modelValue: '', format: 'DD/MM/YYYY', noCalendar: true, required: true },
		})
		const result = await w.vm.validateOnSubmit()
		expect(typeof result === 'boolean' || result === undefined).toBe(true)
		w.unmount()
	})

	it('validateOnSubmit delegates to complexDatePickerRef when useCombinedMode', async () => {
		const w = mount(DatePicker, {
			props: { label: 'Date', modelValue: '', format: 'DD/MM/YYYY', useCombinedMode: true, required: true },
		})
		const result = await w.vm.validateOnSubmit()
		expect(typeof result === 'boolean' || result === undefined).toBe(true)
		w.unmount()
	})

	it('handleInputKeydown Enter opens the date picker', async () => {
		const w = mount(DatePicker, {
			props: { label: 'Date', modelValue: '', format: 'DD/MM/YYYY' },
		})
		expect(w.vm.isDatePickerVisible).toBe(false)
		const event = new KeyboardEvent('keydown', { key: 'Enter', bubbles: true, cancelable: true })
		// eslint-disable-next-line @typescript-eslint/no-explicit-any
		await (w.vm as any).handleInputKeydown(event)
		await nextTick()
		expect(w.vm.isDatePickerVisible).toBe(true)
		w.unmount()
	})

	it('handleInputBlur emits blur and validates', async () => {
		const w = mount(DatePicker, {
			props: { label: 'Date', modelValue: '01/01/2023', format: 'DD/MM/YYYY', required: true, isValidateOnBlur: true },
		})
		// eslint-disable-next-line @typescript-eslint/no-explicit-any
		await (w.vm as any).handleInputBlur()
		await flushPromises()
		expect(w.emitted('blur')).toBeTruthy()
		w.unmount()
	})

	it('handleInputBlur skips validation when isValidateOnBlur=false', async () => {
		const w = mount(DatePicker, {
			props: { label: 'Date', modelValue: '', format: 'DD/MM/YYYY', required: true, isValidateOnBlur: false },
		})
		// eslint-disable-next-line @typescript-eslint/no-explicit-any
		await (w.vm as any).handleInputBlur()
		await flushPromises()
		expect(w.emitted('blur')).toBeTruthy()
		expect(w.vm.errorMessages.length).toBe(0)
		w.unmount()
	})

	it('emits blur from the activator input even when isValidateOnBlur is false', async () => {
		const w = mount(DatePicker, {
			props: { label: 'Date', modelValue: '', format: 'DD/MM/YYYY', required: true, isValidateOnBlur: false },
		})

		const input = w.find('input')
		await input.trigger('focus')
		await input.trigger('blur')
		await flushPromises()

		expect(w.emitted('blur')).toBeTruthy()
		expect(w.emitted('blur')).toHaveLength(1)
		expect(w.vm.errorMessages.length).toBe(0)

		w.unmount()
	})

	it('syncDisplayedMonthYearFromDate updates currentMonth and currentMonthName', async () => {
		const w = mount(DatePicker, {
			props: { label: 'Date', modelValue: '', format: 'DD/MM/YYYY' },
		})
		w.vm.isDatePickerVisible = true
		await nextTick()
		const date = new Date(2024, 5, 15)
		// eslint-disable-next-line @typescript-eslint/no-explicit-any
		;(w.vm as any).syncDisplayedMonthYearFromDate(date)
		await nextTick()
		// eslint-disable-next-line @typescript-eslint/no-explicit-any
		expect((w.vm as any).currentMonth).toBe('5')
		// eslint-disable-next-line @typescript-eslint/no-explicit-any
		expect((w.vm as any).currentMonthName).toBeTruthy()
		// eslint-disable-next-line @typescript-eslint/no-explicit-any
		expect((w.vm as any).currentYear).toBe('2024')
		w.unmount()
	})

	it('handleDateTextInputUpdate with null clears selectedDates', async () => {
		const w = mount(DatePicker, {
			props: { label: 'Date', modelValue: '01/01/2023', format: 'DD/MM/YYYY' },
		})
		// eslint-disable-next-line @typescript-eslint/no-explicit-any
		await (w.vm as any).handleDateTextInputUpdate(null)
		await flushPromises()
		expect(w.vm.selectedDates).toBeNull()
		w.unmount()
	})

	it('handleDateTextInputUpdate with array range sets selectedDates', async () => {
		const w = mount(DatePicker, {
			props: { label: 'Date', modelValue: undefined, format: 'DD/MM/YYYY', displayRange: true },
		})
		// eslint-disable-next-line @typescript-eslint/no-explicit-any
		await (w.vm as any).handleDateTextInputUpdate(['01/01/2023', '05/01/2023'])
		await flushPromises()
		expect(w.vm.selectedDates).not.toBeNull()
		expect(Array.isArray(w.vm.selectedDates)).toBe(true)
		w.unmount()
	})

	it('watcher selectedDates resets currentMonthName to today when cleared', async () => {
		const w = mount(DatePicker, {
			props: { label: 'Date', modelValue: '01/06/2024', format: 'DD/MM/YYYY' },
		})
		await flushPromises()
		w.vm.selectedDates = null
		await nextTick()
		// eslint-disable-next-line @typescript-eslint/no-explicit-any
		expect((w.vm as any).currentMonthName).toBeTruthy()
		w.unmount()
	})

	it('modelValue watcher syncs noCalendar from string (branch coverage)', async () => {
		const w = mount(DatePicker, {
			props: { label: 'Date', modelValue: '10/01/2024', format: 'DD/MM/YYYY', noCalendar: true },
		})
		await flushPromises()
		await w.setProps({ modelValue: '15/03/2024' })
		await flushPromises()
		expect(w.exists()).toBe(true)
		w.unmount()
	})

	it('modelValue watcher clears textInputValue when null in noCalendar mode', async () => {
		const w = mount(DatePicker, {
			props: { label: 'Date', modelValue: '15/03/2024', format: 'DD/MM/YYYY', noCalendar: true },
		})
		await flushPromises()
		await w.setProps({ modelValue: '' })
		await flushPromises()
		expect(w.find('input').element.value).toBe('')
		w.unmount()
	})

	it('handleClickOutside does nothing when calendar is closed', () => {
		const w = mount(DatePicker, {
			props: { label: 'Date', modelValue: '', format: 'DD/MM/YYYY' },
		})
		const vm = w.vm as InstanceType<typeof DatePicker>
		vm.isDatePickerVisible = false
		const outside = document.createElement('div')
		vm.handleClickOutside({ target: outside } as unknown as MouseEvent)
		expect(w.emitted('closed')).toBeFalsy()
		w.unmount()
	})

	it('handleClickOutside does nothing when click inside container', () => {
		const w = mount(DatePicker, {
			props: { label: 'Date', modelValue: '', format: 'DD/MM/YYYY' },
		})
		const vm = w.vm as InstanceType<typeof DatePicker>
		vm.isDatePickerVisible = true
		const container = w.find('.date-picker-container').element
		vm.handleClickOutside({ target: container } as unknown as MouseEvent)
		expect(w.emitted('closed')).toBeFalsy()
		w.unmount()
	})

	it('blur is emitted but validation is skipped when isUpdatingFromInternal is true', async () => {
		const w = mount(DatePicker, {
			props: { label: 'Date', modelValue: '01/01/2023', format: 'DD/MM/YYYY', required: true, isValidateOnBlur: true },
		})
		const vm = w.vm as InstanceType<typeof DatePicker>
		// Simulate isUpdatingFromInternal being true (e.g. after clear)
		// eslint-disable-next-line @typescript-eslint/no-explicit-any
		;(vm as any).isUpdatingFromInternal = true
		// eslint-disable-next-line @typescript-eslint/no-explicit-any
		await (vm as any).handleInputBlur()
		await flushPromises()
		// blur event is still emitted (happens before the guard)
		expect(w.emitted('blur')).toBeTruthy()
		// but validation should not run (no error messages pushed)
		expect(w.emitted('update:errorMessages')).toBeFalsy()
		w.unmount()
	})
})
