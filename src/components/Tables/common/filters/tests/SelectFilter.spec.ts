import { describe, it, expect, beforeEach, vi, afterEach } from 'vitest'
import { mount } from '@vue/test-utils'
import { nextTick } from 'vue'
import { VList } from 'vuetify/components'

import SelectFilter from '../SelectFilter.vue'
import SySelect from '@/components/Customs/Selects/SySelect/SySelect.vue'
import type { FilterType } from '../../types'

const sySelectStub = {
	template: '<div class="sy-select-stub" data-testid="sy-select" :label="label" :items="items" :clearable="clearable" :density="density" :hideDetails="hideDetails" :multiple="multiple"></div>',
	props: ['modelValue', 'label', 'items', 'clearable', 'density', 'hideDetails', 'hideMessages', 'disableErrorHandling', 'variant', 'multiple', 'chips'],
	emits: ['update:modelValue', 'click:clear'],
}

describe('SelectFilter.vue', () => {
	let wrapper: ReturnType<typeof mount<typeof SelectFilter>>
	const header = {
		title: 'Test Select',
		key: 'test',
		filterOptions: [
			{ text: 'Option 1', value: 'option1' },
			{ text: 'Option 2', value: 'option2' },
		],
	}
	const filters: { key: string, value: string | number, type: FilterType }[] = []

	beforeEach(() => {
		wrapper = mount(SelectFilter, {
			global: {
				stubs: {
					SySelect: sySelectStub,
				},
			},
			props: {
				header,
				filters,
				filterValue: undefined,
			},
		})
	})

	afterEach(() => {
		vi.clearAllMocks()
		document.body.innerHTML = ''
	})

	it('renders correctly with default props', () => {
		expect(wrapper.exists()).toBe(true)
		expect(wrapper.findComponent(SySelect).exists()).toBe(true)
	})

	it('passes the correct props to SySelect', () => {
		const sySelect = wrapper.findComponent(SySelect)
		// Use attributes for stubbed components
		expect(sySelect.attributes('label')).toBe('Test Select')
		// Can't easily test complex objects with attributes
		// expect(sySelect.attributes('items')) would not work as expected
		expect(sySelect.attributes('clearable')).toBe('true')
		expect(sySelect.attributes('density')).toBe('compact')
		expect(sySelect.attributes('hidedetails')).toBe('true')
	})

	it('emits update:filters event when value changes', async () => {
		const sySelect = wrapper.findComponent(SySelect)
		sySelect.vm.$emit('update:modelValue', 'option1')

		expect(wrapper.emitted('update:filters')).toBeTruthy()
		expect(wrapper.emitted('update:filters')![0]?.[0]).toEqual([
			{ key: 'test', value: 'option1', type: 'select' as FilterType },
		])
	})

	it('emits update:filters event to remove filter when value is null', async () => {
		// First set a value
		const sySelect = wrapper.findComponent(SySelect)
		sySelect.vm.$emit('update:modelValue', 'option1')

		// Then clear it
		sySelect.vm.$emit('update:modelValue', null)

		expect(wrapper.emitted('update:filters')![1]?.[0]).toEqual([])
	})

	it('emits update:filters event to remove filter when value is undefined', async () => {
		// First set a value
		const sySelect = wrapper.findComponent(SySelect)
		await sySelect.vm.$emit('update:modelValue', 'option1')

		// Then clear it
		sySelect.vm.$emit('update:modelValue', undefined)

		expect(wrapper.emitted('update:filters')![1]?.[0]).toEqual([])
	})

	it('handles clear button click', async () => {
		const sySelect = wrapper.findComponent(SySelect)
		await sySelect.vm.$emit('click:clear')

		expect(wrapper.emitted('update:filters')).toBeTruthy()
		expect(wrapper.emitted('update:filters')![0]?.[0]).toEqual([])
	})

	it('updates existing filter when one already exists', async () => {
		const existingFilters = [{ key: 'test', value: 'option1', type: 'select' as FilterType }]
		await wrapper.setProps({ filters: existingFilters })

		const sySelect = wrapper.findComponent(SySelect)
		sySelect.vm.$emit('update:modelValue', 'option2')

		expect(wrapper.emitted('update:filters')![0]?.[0]).toEqual([
			{ key: 'test', value: 'option2', type: 'select' as FilterType },
		])
	})

	it('works with object values', async () => {
		const objectHeader = {
			title: 'Test Object Select',
			key: 'test',
			filterOptions: [
				{ text: 'Option 1', value: { id: 1, name: 'Option 1' } },
				{ text: 'Option 2', value: { id: 2, name: 'Option 2' } },
			],
		}

		await wrapper.setProps({ header: objectHeader })

		const sySelect = wrapper.findComponent(SySelect)
		sySelect.vm.$emit('update:modelValue', { id: 1, name: 'Option 1' })

		expect(wrapper.emitted('update:filters')![0]?.[0]).toEqual([
			{ key: 'test', value: { id: 1, name: 'Option 1' }, type: 'select' as FilterType },
		])
	})

	it('generates unique key when header.key and header.value are absent', async () => {
		// Recréer le wrapper avec un header sans key ni value, seulement title
		const headerWithoutKey = {
			title: 'Test Select',
			filterOptions: [
				{ text: 'Option 1', value: 'option1' },
				{ text: 'Option 2', value: 'option2' },
			],
		}
		const newWrapper = mount(SelectFilter, {
			global: {
				stubs: { SySelect: sySelectStub },
			},
			props: {
				header: headerWithoutKey,
				filters: [],
				filterValue: undefined,
			},
		})

		// Émettre une valeur pour déclencher la mise à jour du filtre
		const sySelect = newWrapper.findComponent(SySelect)
		await sySelect.vm.$emit('update:modelValue', 'option1')

		// Vérifier que l'événement a été émis avec une clé générée basée sur le titre
		expect(newWrapper.emitted('update:filters')).toBeTruthy()
		const emittedFilters = newWrapper.emitted('update:filters')![0]?.[0] as Array<{ key: string, value: string, type: string }>
		expect(emittedFilters.length).toBe(1)
		expect(emittedFilters[0]?.key).toBe('filter_Test Select')
		expect(emittedFilters[0]?.value).toBe('option1')
		expect(emittedFilters[0]?.type).toBe('select')
	})

	it('generates unique key with timestamp when all header properties are absent', async () => {
		// Mock Date.now() pour avoir une valeur prévisible dans le test
		const originalDateNow = Date.now
		const mockTimestamp = 1622548800000 // 2021-06-01T12:00:00.000Z
		global.Date.now = vi.fn(() => mockTimestamp)

		// Recréer le wrapper avec un header complètement vide
		const emptyHeader = {
			filterOptions: [
				{ text: 'Option 1', value: 'option1' },
				{ text: 'Option 2', value: 'option2' },
			],
		}
		const newWrapper = mount(SelectFilter, {
			global: {
				stubs: { SySelect: sySelectStub },
			},
			props: {
				header: emptyHeader,
				filters: [],
				filterValue: undefined,
			},
		})

		// Émettre une valeur pour déclencher la mise à jour du filtre
		const sySelect = newWrapper.findComponent(SySelect)
		await sySelect.vm.$emit('update:modelValue', 'option1')

		// Vérifier que l'événement a été émis avec une clé générée basée sur le timestamp
		expect(newWrapper.emitted('update:filters')).toBeTruthy()
		const emittedFilters = newWrapper.emitted('update:filters')![0]?.[0] as Array<{ key: string, value: string, type: string }>
		expect(emittedFilters.length).toBe(1)
		expect(emittedFilters[0]?.key).toBe(`filter_${mockTimestamp}`)
		expect(emittedFilters[0]?.value).toBe('option1')
		expect(emittedFilters[0]?.type).toBe('select')
		// Restaurer Date.now
		global.Date.now = originalDateNow
	})

	describe('default option declared with filterDefaultOptionValue (#2889)', () => {
		const selectHeader = (extra: Record<string, unknown> = {}) => ({
			title: 'Statut',
			key: 'status',
			multiple: true,
			filterOptions: [
				{ text: '-choisir-', value: null },
				{ text: 'Actif', value: 'active' },
				{ text: 'Inactif', value: 'inactive' },
			],
			...extra,
		})

		const openFilter = async (header: Record<string, unknown>) => {
			const filterWrapper = mount(SelectFilter, {
				props: {
					header,
					filters: [{ key: 'status', value: ['active'], type: 'select' as FilterType }],
					filterValue: ['active'],
				},
				attachTo: document.body,
			})
			await filterWrapper.find('.v-field').trigger('click')
			await nextTick()
			return filterWrapper
		}

		it('clears the filter when the declared default option is clicked', async () => {
			const filterWrapper = await openFilter(selectHeader({ filterDefaultOptionValue: null }))

			// Pas de case à cocher pour l'option par défaut
			expect(filterWrapper.findComponent(VList).findAll('.sy-select-grid__cell--checkbox')).toHaveLength(2)

			await filterWrapper.findComponent(VList).findAll('.v-list-item')[0]!.trigger('click')

			expect(filterWrapper.emitted('update:filters')?.[0]).toEqual([[]])

			filterWrapper.unmount()
		})

		it('treats every option as a regular option without filterDefaultOptionValue', async () => {
			const filterWrapper = await openFilter(selectHeader())

			expect(filterWrapper.findComponent(VList).findAll('.sy-select-grid__cell--checkbox')).toHaveLength(3)

			await filterWrapper.findComponent(VList).findAll('.v-list-item')[0]!.trigger('click')

			expect(filterWrapper.emitted('update:filters')?.[0]).toEqual([[{ key: 'status', value: ['active', null], type: 'select' }]])

			filterWrapper.unmount()
		})
	})

	describe('filterOptions – removed default option', () => {
		it('returns empty array when header has no filterOptions', () => {
			const newWrapper = mount(SelectFilter, {
				global: { stubs: { SySelect: sySelectStub } },
				props: {
					header: { title: 'Test', key: 'test' },
					filters: [],
					filterValue: undefined,
				},
			})

			// SySelect receives items=[] — no "- choisir -" option injected
			const sySelect = newWrapper.findComponent(SySelect)
			expect(sySelect.props('items')).toEqual([])
		})

		it('does not prepend a default "- choisir -" option to filterOptions', () => {
			const sySelect = wrapper.findComponent(SySelect)
			const items = sySelect.props('items') as Array<{ text: string, value: unknown }>
			const hasDefaultOption = items.some(i => i.text === '- choisir -')
			expect(hasDefaultOption).toBe(false)
		})

		it('replaces empty-string option text with "(vide)"', () => {
			const newWrapper = mount(SelectFilter, {
				global: { stubs: { SySelect: sySelectStub } },
				props: {
					header: {
						title: 'Test',
						key: 'test',
						filterOptions: [{ text: '', value: '' }],
					},
					filters: [],
					filterValue: undefined,
				},
			})

			const sySelect = newWrapper.findComponent(SySelect)
			const items = sySelect.props('items') as Array<{ text: string, value: unknown }>
			expect(items[0]?.text).toBe('(vide)')
		})
	})

	describe('modelValue – null-based empty state (no defaultOption)', () => {
		it('passes null to SySelect when filterValue is null', () => {
			const newWrapper = mount(SelectFilter, {
				global: { stubs: { SySelect: sySelectStub } },
				props: { header, filters: [], filterValue: null },
			})

			const sySelect = newWrapper.findComponent(SySelect)
			expect(sySelect.props('modelValue')).toBeNull()
		})

		it('passes null to SySelect when filterValue is undefined', () => {
			const sySelect = wrapper.findComponent(SySelect)
			expect(sySelect.props('modelValue')).toBeNull()
		})

		it('passes empty array to SySelect when filterValue is null and multiple=true', () => {
			const newWrapper = mount(SelectFilter, {
				global: { stubs: { SySelect: sySelectStub } },
				props: {
					header: { ...header, multiple: true },
					filters: [],
					filterValue: null,
				},
			})

			const sySelect = newWrapper.findComponent(SySelect)
			expect(sySelect.props('modelValue')).toEqual([])
		})
	})

	describe('multiple prop – strict equality', () => {
		it('does not enable multiple when header.multiple is undefined', () => {
			const sySelect = wrapper.findComponent(SySelect)
			expect(sySelect.props('multiple')).toBe(false)
		})

		it('does not enable multiple when header.multiple is a truthy non-boolean (e.g. string)', () => {
			const newWrapper = mount(SelectFilter, {
				global: { stubs: { SySelect: sySelectStub } },
				props: {
					header: { ...header, multiple: 'true' as unknown as boolean },
					filters: [],
					filterValue: undefined,
				},
			})

			const sySelect = newWrapper.findComponent(SySelect)
			expect(sySelect.props('multiple')).toBe(false)
		})

		it('enables multiple when header.multiple === true', () => {
			const newWrapper = mount(SelectFilter, {
				global: { stubs: { SySelect: sySelectStub } },
				props: {
					header: { ...header, multiple: true },
					filters: [],
					filterValue: undefined,
				},
			})

			const sySelect = newWrapper.findComponent(SySelect)
			expect(sySelect.props('multiple')).toBe(true)
		})

		it('emits array value when multiple=true and items are selected', async () => {
			const newWrapper = mount(SelectFilter, {
				global: { stubs: { SySelect: sySelectStub } },
				props: {
					header: { ...header, multiple: true },
					filters: [],
					filterValue: undefined,
				},
			})

			const sySelect = newWrapper.findComponent(SySelect)
			sySelect.vm.$emit('update:modelValue', ['option1', 'option2'])

			expect(newWrapper.emitted('update:filters')![0]?.[0]).toEqual([
				{ key: 'test', value: ['option1', 'option2'], type: 'select' as FilterType },
			])
		})

		it('removes filter when multiple=true selection is cleared to empty array', async () => {
			const newWrapper = mount(SelectFilter, {
				global: { stubs: { SySelect: sySelectStub } },
				props: {
					header: { ...header, multiple: true },
					filters: [{ key: 'test', value: ['option1'], type: 'select' as FilterType }],
					filterValue: ['option1'],
				},
			})

			const sySelect = newWrapper.findComponent(SySelect)
			sySelect.vm.$emit('update:modelValue', [])

			expect(newWrapper.emitted('update:filters')![0]?.[0]).toEqual([])
		})
	})
})
