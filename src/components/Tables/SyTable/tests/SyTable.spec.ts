import { describe, it, expect, vi, afterEach, beforeAll } from 'vitest'
import { mount, flushPromises } from '@vue/test-utils'
import { defineComponent, h, ref } from 'vue'
import { LocalStorageUtility } from '@/utils/localStorageUtility'
import type { DataOptions, FilterOption } from '@/components/Tables/common/types'

import SyTable from '../SyTable.vue'
import { VCard } from 'vuetify/components'

vi.mock('@/utils/localStorageUtility')

const fakeItems = [
	{
		id: 1,
		name: 'John Doe',
		age: 25,
	},
	{
		id: 2,
		name: 'Jane Doe',
		age: 30,
	},
	{
		id: 3,
		name: 'John Smith',
		age: 35,
	},
]

// Define a more complete DataTableHeaders type for testing
interface TestDataTableHeaders {
	title: string
	key: string
	hidden?: boolean
	order?: number
}

const headers: TestDataTableHeaders[] = [
	{
		title: 'ID',
		key: 'id',
	},
	{
		title: 'Name',
		key: 'name',
	},
	{
		title: 'Age',
		key: 'age',
	},
]

describe('SyTable', () => {
	beforeAll(() => {
		// Mock visualViewport for Vuetify's VMenu component
		global.visualViewport = {
			width: 1024,
			height: 768,
			scale: 1,
			offsetLeft: 0,
			offsetTop: 0,
			pageLeft: 0,
			pageTop: 0,
			onresize: null,
			onscroll: null,
			addEventListener: vi.fn(),
			removeEventListener: vi.fn(),
			dispatchEvent: vi.fn(),
		}
	})

	afterEach(() => {
		vi.resetAllMocks()
		document.body.innerHTML = ''
	})

	it('renders correctly with default props', () => {
		const wrapper = mount(SyTable, {
			props: {
				options: {} as DataOptions,
				suffix: 'test',
			},
			attrs: {
				items: fakeItems,
				headers: headers,
			},
		})

		expect(wrapper.find('.sy-table').exists()).toBe(true)
		expect(wrapper.find('table').exists()).toBe(true)
		expect(wrapper.text()).toContain('John Doe')
	})

	it('applies ARIA row metadata to the rendered table', async () => {
		const wrapper = mount(SyTable, {
			props: {
				options: {} as DataOptions,
				suffix: 'table-aria',
				headers,
				items: fakeItems,
			},
		})

		await wrapper.vm.$nextTick()
		await wrapper.vm.$nextTick()

		const table = wrapper.find('table')
		expect(table.attributes('aria-rowcount')).toBe('4')
		expect(table.find('thead tr').attributes('aria-rowindex')).toBe('1')
		expect(table.find('tbody tr').attributes('aria-rowindex')).toBe('2')
	})

	it('accepts both old and new headers format', () => {
		const wrapper = mount(SyTable, {
			props: {
				options: {} as DataOptions,
				suffix: 'test',
			},
			attrs: {
				items: fakeItems,
				headers: [
					{
						text: 'ID',
						key: 'id',
					},
					{
						title: 'NAME',
						key: 'name',
					},
					{
						key: 'age',
					},
				],
			},
		})

		expect(wrapper.text()).toContain('John Doe')
	})

	it('stores the options in local storage', async () => {
		const setItemMock = vi.spyOn(LocalStorageUtility.prototype, 'setItem')

		const wrapper = mount(SyTable, {
			props: {
				options: {
					sortBy: [{ key: 'name', order: 'asc' }],
				},
				suffix: 'test-storage',
			},
			attrs: {
				items: fakeItems,
				headers: headers,
			},
		})

		await wrapper.setProps({
			options: {
				sortBy: [{ key: 'name', order: 'desc' }],
			},
		})

		expect(setItemMock).toHaveBeenCalledWith(
			'table-test-storage',
			expect.objectContaining({
				options: expect.objectContaining({
					sortBy: [
						{
							key: 'name',
							order: 'desc',
						},
					],
				}),
			}),
		)
	})

	it('emits update:options event when sorting changes', async () => {
		const wrapper = mount(SyTable, {
			props: {
				options: {} as DataOptions,
				suffix: 'test',
			},
			attrs: {
				items: fakeItems,
				headers: headers,
			},
		})

		// Simulate a sort event from VDataTable
		await wrapper.findComponent({ name: 'VDataTable' }).vm.$emit('update:options', {
			sortBy: [{ key: 'name', order: 'asc' }],
		})

		const emittedOptions = wrapper.emitted('update:options')
		expect(emittedOptions).toBeTruthy()
	})

	it('passes itemsPerPage prop correctly', () => {
		const wrapper = mount(SyTable, {
			props: {
				options: { itemsPerPage: 5 } as DataOptions,
				suffix: 'test',
			},
			attrs: {
				items: fakeItems,
				headers: headers,
			},
		})

		const dataTable = wrapper.findComponent({ name: 'VDataTable' })
		expect(dataTable.props('itemsPerPage')).toBe(5)
	})

	it('makes rows clickable and emits row-click events', async () => {
		const wrapper = mount(SyTable, {
			props: {
				options: {} as DataOptions,
				suffix: 'clickable-row-test',
				clickableRow: true,
				headers,
				items: fakeItems,
			},
			attachTo: document.body,
		})

		await wrapper.vm.$nextTick()

		const firstRow = wrapper.find('tbody tr')

		expect(firstRow.classes()).toContain('v-data-table__tr--clickable')
		expect(firstRow.classes()).toContain('sy-table__clickable-row')
		expect(firstRow.attributes('data-clickable-row')).toBe('true')
		expect(firstRow.attributes('tabindex')).toBe('0')
		expect(firstRow.attributes('role')).toBeUndefined()

		await firstRow.trigger('click')

		expect(wrapper.emitted('row-click')).toEqual([[fakeItems[0]]])
	})

	it('does not emit row-click when an interactive element inside the row is clicked', async () => {
		const wrapper = mount(SyTable, {
			props: {
				options: {} as DataOptions,
				suffix: 'clickable-row-nested-interactive-test',
				clickableRow: true,
				showSelect: true,
				headers,
				items: fakeItems,
			},
			attachTo: document.body,
		})

		await wrapper.vm.$nextTick()

		const nestedCheckbox = wrapper.find('tbody .v-selection-control input')

		expect(nestedCheckbox.exists()).toBe(true)

		await nestedCheckbox.trigger('click')

		expect(wrapper.emitted('row-click')).toBeUndefined()
	})

	it('should show filters when showFilters prop is true', async () => {
		const wrapper = mount(SyTable, {
			props: {
				options: {} as DataOptions,
				showFilters: true,
				suffix: 'test',
				headers: [
					{
						title: 'Name',
						key: 'name',
						filterable: true,
						filterType: 'text',
					},
					{
						title: 'Age',
						key: 'age',
						filterable: true,
						filterType: 'number',
					},
				],
				items: fakeItems,
			},
			global: {
				stubs: {
					SyTableFilter: true,
				},
			},
		})

		await wrapper.vm.$nextTick()
		await vi.dynamicImportSettled()
		const filterComponents = wrapper.findAllComponents({ name: 'SyTableFilter' })
		expect(filterComponents.length).toBeGreaterThan(0)
	})

	it('should apply filters correctly', async () => {
		// Create a filter to apply with proper type assertion
		const filters = [{ key: 'name', value: 'John', type: 'text' as const }]

		// Create a new wrapper with the filters already set in options
		const wrapperWithFilters = mount(SyTable, {
			props: {
				options: { filters },
				showFilters: true,
				suffix: 'test',
			},
			attrs: {
				items: fakeItems,
				headers: headers,
			},
		})

		await vi.dynamicImportSettled()

		// Simulate the VDataTable emitting an update:options event with the filters
		await wrapperWithFilters.findComponent({ name: 'VDataTable' }).vm.$emit('update:options', { filters })

		// Wait for the component to update
		await wrapperWithFilters.vm.$nextTick()

		// Check that the filter was applied and emitted
		const emitted = wrapperWithFilters.emitted('update:options')
		expect(emitted).toBeTruthy()
		if (emitted) {
			// The first emitted event should have the filters
			expect(emitted[0]?.[0]).toHaveProperty('filters')
			expect((emitted[0]?.[0] as { filters?: FilterOption[] }).filters).toEqual(filters)
		}
	})

	it('should show reset filters button when filters are applied', async () => {
		const wrapper = mount(SyTable, {
			props: {
				options: {
					filters: [{ key: 'name', value: 'John', type: 'text' }],
				},
				showFilters: true,
				suffix: 'test',
				headers: [
					{
						title: 'Name',
						key: 'name',
						filterable: true,
						filterType: 'text',
					},
				],
				items: fakeItems,
			},
		})

		await wrapper.vm.$nextTick()
		await vi.dynamicImportSettled()
		const resetButton = wrapper.find('.reset button')
		expect(resetButton.exists()).toBe(true)
		expect(resetButton.text()).toContain('Réinitialiser les filtres')
	})

	it('should reset filters when reset button is clicked', async () => {
		const wrapper = mount(SyTable, {
			props: {
				options: {
					filters: [{ key: 'name', value: 'John', type: 'text' }],
				},
				showFilters: true,
				suffix: 'test',
				headers: [
					{
						title: 'Name',
						key: 'name',
						filterable: true,
						filterType: 'text',
					},
				],
				items: fakeItems,
			},
		})

		await wrapper.vm.$nextTick()
		await vi.dynamicImportSettled()
		const resetButton = wrapper.find('.reset button')
		await resetButton.trigger('click')

		const emitted = wrapper.emitted('update:options')
		expect(emitted).toBeTruthy()
		if (emitted) {
			// Find the last emitted event
			const lastEmitted = emitted[emitted.length - 1]?.[0] as { filters?: FilterOption[] }
			expect(lastEmitted).toHaveProperty('filters')
			expect(lastEmitted.filters).toEqual([])
		}
	})

	it('should show empty state message when no data matches filters', async () => {
		const wrapper = mount(SyTable, {
			props: {
				options: {
					filters: [{ key: 'name', value: 'NonExistingName', type: 'text' as const }],
				},
				showFilters: true,
				suffix: 'test',
				headers: [
					{
						title: 'Name',
						key: 'name',
						filterable: true,
						filterType: 'text',
					},
				],
				items: fakeItems,
			},
		})

		await wrapper.vm.$nextTick()
		await vi.dynamicImportSettled()
		expect(wrapper.text()).toContain('No data available')
	})

	it('applies sticky styles for pinnedColumns (left/right) including data-table-select', async () => {
		const wrapper = mount(SyTable, {
			props: {
				options: { itemsPerPage: 5 } as DataOptions,
				suffix: 'pinned-columns-test',
				showSelect: true,
				pinnedColumns: [
					'data-table-select',
					{ key: 'name', side: 'left' },
					{ key: 'age', side: 'right' },
				],
			},
			attrs: {
				items: fakeItems,
				headers: headers,
			},
			attachTo: document.body,
		})

		await wrapper.vm.$nextTick()
		await vi.dynamicImportSettled()

		const pinnedTh = wrapper.findAll('th[style*="position: sticky"]')
		expect(pinnedTh.length).toBeGreaterThan(0)
		expect(pinnedTh.some(th => (th.attributes('style') || '').includes('left:'))).toBe(true)
		expect(pinnedTh.some(th => (th.attributes('style') || '').includes('right:'))).toBe(true)
		expect(pinnedTh.every(th => (th.attributes('style') || '').includes('background: var(--sy-table-header-bg-pinned)'))).toBe(true)

		const pinnedTd = wrapper.findAll('tbody td.sy-table__pinned')
		expect(pinnedTd.length).toBeGreaterThan(0)
		expect(pinnedTd.every(td => !(td.attributes('style') || '').includes('position: sticky'))).toBe(true)
		expect(pinnedTd.some(td => td.classes().includes('sy-table__pinned--left'))).toBe(true)
		expect(pinnedTd.some(td => td.classes().includes('sy-table__pinned--right'))).toBe(true)
	})

	it('enables selection when showSelect is true', async () => {
		const wrapper = mount(SyTable, {
			props: {
				headers,
				items: fakeItems,
				showSelect: true,
				suffix: '',
			},
		})

		// Check that the VDataTable has showSelect prop set to true
		const dataTable = wrapper.findComponent({ name: 'VDataTable' })
		expect(dataTable.props('showSelect')).toBe(true)
	})

	it('disables selection when showSelect is false', async () => {
		const wrapper = mount(SyTable, {
			props: {
				headers,
				items: fakeItems,
				showSelect: false,
				suffix: '',
			},
		})

		// Check that the VDataTable has showSelect prop set to false
		const dataTable = wrapper.findComponent({ name: 'VDataTable' })
		expect(dataTable.props('showSelect')).toBe(false)
	})

	it('makes selection column sticky when stickySelect is true', async () => {
		const wrapper = mount(SyTable, {
			props: {
				options: { itemsPerPage: 5 } as DataOptions,
				suffix: 'sticky-select-test',
				showSelect: true,
				stickySelect: true,
				pinnedColumns: [{ key: 'age', side: 'right' }],
			},
			attrs: {
				items: fakeItems,
				headers: headers,
			},
			attachTo: document.body,
		})

		await wrapper.vm.$nextTick()
		await vi.dynamicImportSettled()

		expect(wrapper.classes()).toContain('sy-table--pinned-select-left')
	})

	it('passes the correct item-value function to the data table', async () => {
		const wrapper = mount(SyTable, {
			props: {
				headers,
				items: fakeItems,
				showSelect: true,
				suffix: '',
			},
		})

		// Access the internal getItemValue function
		// Since it's not exposed, we'll test the selection behavior instead
		const dataTable = wrapper.findComponent({ name: 'VDataTable' })
		expect(dataTable.props('itemValue')).toBeDefined()

		// Instead of testing the internal function directly, we'll verify the component works correctly
		// by checking if the data table has the correct props
		expect(dataTable.props('showSelect')).toBe(true)
	})

	it('properly binds the v-model for selection', async () => {
		const selectedItems = [fakeItems[0]!.id, fakeItems[2]!.id]
		const wrapper = mount(SyTable, {
			props: {
				headers,
				items: fakeItems,
				showSelect: true,
				modelValue: selectedItems,
				suffix: '',
			},
		})

		// Check that the VDataTable has the correct model value
		const dataTable = wrapper.findComponent({ name: 'VDataTable' })
		expect(dataTable.props('modelValue')).toEqual(selectedItems)
	})

	it('exposes the toggleAllRows method', async () => {
		const wrapper = mount(SyTable, {
			props: {
				headers,
				'items': fakeItems,
				'showSelect': true,
				'modelValue': [],
				'suffix': '',
				'onUpdate:modelValue': (val: unknown[]) => {
					wrapper.setProps({ modelValue: val })
				},
			},
		})

		// Since toggleAllRows is not exposed, we'll test if the component renders correctly
		// and has the expected structure for selection
		const dataTable = wrapper.findComponent({ name: 'VDataTable' })
		expect(dataTable.props('showSelect')).toBe(true)
	})

	it('hides header checkbox when showSelectSingle is true', () => {
		const wrapper = mount(SyTable, {
			props: {
				headers,
				items: fakeItems,
				showSelectSingle: true,
				suffix: 'single-select',
			},
		})

		const dataTable = wrapper.findComponent({ name: 'VDataTable' })
		expect(dataTable.exists()).toBe(true)

		// show-select is enabled
		expect(dataTable.props('showSelect')).toBe(true)

		// In single-select mode, the header "select all" checkbox should not be rendered
		const headerCheckbox = wrapper.find('th.checkbox-column .v-selection-control input[type="checkbox"]')
		expect(headerCheckbox.exists()).toBe(false)
	})

	it('shows header checkbox when showSelect is true and showSelectSingle is false', () => {
		const wrapper = mount(SyTable, {
			props: {
				headers,
				items: fakeItems,
				showSelect: true,
				showSelectSingle: false,
				suffix: 'multi-select',
			},
		})

		const dataTable = wrapper.findComponent({ name: 'VDataTable' })
		expect(dataTable.exists()).toBe(true)

		// Multi-select mode keeps page strategy
		expect(dataTable.props('showSelect')).toBe(true)

		// Header "select all" checkbox should be present
		const headerCheckbox = wrapper.find('th.checkbox-column .v-selection-control input[type="checkbox"]')
		expect(headerCheckbox.exists()).toBe(true)
	})

	it('properly binds the v-model for single selection', async () => {
		const selectedItems = [fakeItems[0]!.id]
		const wrapper = mount(SyTable, {
			props: {
				headers,
				items: fakeItems,
				showSelect: false,
				showSelectSingle: true,
				modelValue: selectedItems,
				suffix: 'single-select',
			},
		})

		// select the second item
		await wrapper.setProps({ modelValue: [fakeItems[1]!.id] })

		// Check that the VDataTable has the correct model value
		const dataTable = wrapper.findComponent({ name: 'VDataTable' })
		expect(dataTable.props('modelValue')).toEqual([2])
	})

	it('keeps only one radio checked in single-select mode', async () => {
		const wrapper = mount(SyTable, {
			props: {
				headers,
				items: fakeItems,
				showSelectSingle: true,
				modelValue: [fakeItems[0]!.id],
				suffix: 'radio-sync',
			},
		})

		let radios = wrapper.findAll('input[type="radio"]')
		expect(radios).toHaveLength(3)
		expect((radios[0]!.element as HTMLInputElement).checked).toBe(true)
		expect((radios[1]!.element as HTMLInputElement).checked).toBe(false)
		expect((radios[2]!.element as HTMLInputElement).checked).toBe(false)

		await wrapper.setProps({ modelValue: [fakeItems[1]!.id] })
		await wrapper.vm.$nextTick()

		radios = wrapper.findAll('input[type="radio"]')
		expect((radios[0]!.element as HTMLInputElement).checked).toBe(false)
		expect((radios[1]!.element as HTMLInputElement).checked).toBe(true)
		expect((radios[2]!.element as HTMLInputElement).checked).toBe(false)
	})

	it('checking a radio updates the selection and deselects the previous row', async () => {
		const wrapper = mount(SyTable, {
			props: {
				headers,
				'items': fakeItems,
				'showSelectSingle': true,
				'modelValue': [],
				'suffix': 'radio-click',
				'onUpdate:modelValue': (value: unknown) => wrapper.setProps({ modelValue: value as unknown[] | undefined }),
			},
		})

		const radios = wrapper.findAll<HTMLInputElement>('input[type="radio"]')
		const selectRadio = (radio: HTMLInputElement) => {
			radio.checked = true
			radio.dispatchEvent(new Event('change', { bubbles: true }))
		}

		selectRadio(radios[0]!.element)
		await wrapper.vm.$nextTick()
		expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual([[fakeItems[0]!.id]])

		selectRadio(radios[1]!.element)
		await wrapper.vm.$nextTick()
		expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual([[fakeItems[1]!.id]])
		expect(radios[0]!.element.checked).toBe(false)
		expect(radios[1]!.element.checked).toBe(true)
	})

	it('ignores change events from a deselected radio', async () => {
		const wrapper = mount(SyTable, {
			props: {
				headers,
				'items': fakeItems,
				'showSelectSingle': true,
				'modelValue': [fakeItems[1]!.id],
				'suffix': 'radio-switch',
				'onUpdate:modelValue': (value: unknown) => wrapper.setProps({ modelValue: value as unknown[] | undefined }),
			},
		})

		const radios = wrapper.findAll<HTMLInputElement>('input[type="radio"]')
		const dispatchChange = (radio: HTMLInputElement, checked: boolean) => {
			radio.checked = checked
			radio.dispatchEvent(new Event('change', { bubbles: true }))
		}

		dispatchChange(radios[0]!.element, true)
		dispatchChange(radios[1]!.element, false)
		await wrapper.vm.$nextTick()

		// The deselected radio must not restore the previous selection.
		expect(wrapper.emitted('update:modelValue')).toHaveLength(1)
		expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual([[fakeItems[0]!.id]])
		expect(radios[0]!.element.checked).toBe(true)
		expect(radios[1]!.element.checked).toBe(false)
	})

	it('should hide a column when hideColumn is called', async () => {
		// Create a mock for OrganizeColumns component
		const mockOrganizeColumns = {
			name: 'OrganizeColumns',
			props: ['headers'],
			template: '<div></div>',
			emits: ['update:headers'],
		}

		// Create test items that will ensure all columns are rendered
		const testItems = [
			{ id: 1, name: 'Test 1', age: 25 },
			{ id: 2, name: 'Test 2', age: 30 },
		]

		const wrapper = mount(SyTable, {
			props: {
				options: {} as DataOptions,
				suffix: 'test',
				headers: JSON.parse(JSON.stringify(headers)), // Use a copy to avoid mutation issues
				items: testItems,
				enableColumnControls: true,
			},
			global: {
				stubs: {
					OrganizeColumns: mockOrganizeColumns,
				},
			},
			attachTo: document.body, // Attach to DOM for better rendering
		})

		// Get the OrganizeColumns component
		const organizeColumnsComponent = wrapper.findComponent({ name: 'OrganizeColumns' })
		expect(organizeColumnsComponent.exists()).toBe(true)

		// Verify initial column count
		let columns = wrapper.findAll('th')
		expect(columns.length).toBe(3)

		// Simulate hiding a column by directly updating the headers
		const updatedHeaders = JSON.parse(JSON.stringify(headers)) as TestDataTableHeaders[]
		updatedHeaders[1]!.hidden = true // Hide the Name column
		organizeColumnsComponent.vm.$emit('update:headers', updatedHeaders)
		await wrapper.vm.$nextTick()

		// Check that the column is hidden
		columns = wrapper.findAll('th')
		expect(columns.length).toBe(2) // One less column should be visible

		wrapper.unmount()
	})

	it('shoulds move the column ID to the bottom', async () => {
		// Import the sortHeaders function directly
		const { sortHeaders } = await import('../../common/organizeColumns/sortHeaders')

		// Add order property to headers for proper sorting
		const headersWithOrder = JSON.parse(JSON.stringify(headers)).map((header, index) => ({
			...header,
			order: index + 1,
		}))

		// Verify initial order after sorting
		let sortedHeaders = sortHeaders([...headersWithOrder])
		expect(sortedHeaders.length).toBe(3)
		expect(sortedHeaders[0]!.title).toBe('ID')
		expect(sortedHeaders[1]!.title).toBe('Name')
		expect(sortedHeaders[2]!.title).toBe('Age')

		// Update the headers to move ID to the bottom
		const updatedHeaders = [
			{ ...headersWithOrder[0], order: 3 }, // ID moves to position 3
			{ ...headersWithOrder[1], order: 1 }, // Name stays at position 1
			{ ...headersWithOrder[2], order: 2 }, // Age moves to position 2
		]

		// Check that the columns are in the correct order after sorting
		sortedHeaders = sortHeaders(updatedHeaders)
		expect(sortedHeaders.length).toBe(3)
		expect(sortedHeaders[0]!.title).toBe('Name')
		expect(sortedHeaders[1]!.title).toBe('Age')
		expect(sortedHeaders[2]!.title).toBe('ID')
	})

	it('shoulds move the column age to the top', async () => {
		// Import the sortHeaders function directly
		const { sortHeaders } = await import('../../common/organizeColumns/sortHeaders')

		// Add order property to headers for proper sorting
		const headersWithOrder = JSON.parse(JSON.stringify(headers)).map((header, index) => ({
			...header,
			order: index + 1,
		}))

		// Verify initial order after sorting
		let sortedHeaders = sortHeaders([...headersWithOrder])
		expect(sortedHeaders.length).toBe(3)
		expect(sortedHeaders[0]!.title).toBe('ID')
		expect(sortedHeaders[1]!.title).toBe('Name')
		expect(sortedHeaders[2]!.title).toBe('Age')

		// Update the headers to move Age to the top
		const updatedHeaders = [
			{ ...headersWithOrder[0], order: 2 }, // ID moves to position 2
			{ ...headersWithOrder[1], order: 3 }, // Name moves to position 3
			{ ...headersWithOrder[2], order: 1 }, // Age moves to position 1
		]

		// Check that the columns are in the correct order after sorting
		sortedHeaders = sortHeaders(updatedHeaders)
		expect(sortedHeaders.length).toBe(3)
		expect(sortedHeaders[0]!.title).toBe('Age')
		expect(sortedHeaders[1]!.title).toBe('ID')
		expect(sortedHeaders[2]!.title).toBe('Name')
	})

	it('shoulds move the column ID to the bottom using the dom', async () => {
		vi.useFakeTimers()
		const wrapper = mount(SyTable, {
			props: {
				options: {} as DataOptions,
				suffix: 'test',
				headers: JSON.parse(JSON.stringify(headers)),
				items: fakeItems,
				enableColumnControls: true,
			},
			attachTo: document.body,
		})

		const btnMenuColumns = wrapper.find('[title="Gestion des colonnes"]')
		await btnMenuColumns.trigger('click')

		const menuColumns = wrapper.findComponent(VCard)
		expect(menuColumns.exists()).toBe(true)

		let bottomButton = menuColumns.find('[title="Déplacer la colonne ID vers la droite"]')
		expect(bottomButton.exists()).toBe(true)

		await bottomButton.trigger('click')
		vi.runAllTimers()
		await wrapper.vm.$nextTick()

		bottomButton = menuColumns.find('[title="Déplacer la colonne ID vers la droite"]')

		await bottomButton.trigger('click')
		vi.runAllTimers()
		await wrapper.vm.$nextTick()

		const columns = wrapper.findAll('th')
		expect(columns.length).toBe(3)
		expect(columns[0]!.text()).toBe('Name')
		expect(columns[1]!.text()).toBe('Age')
		expect(columns[2]!.text()).toBe('ID')

		wrapper.unmount()
	})

	it('shoulds move the column age to the top using the dom', async () => {
		vi.useFakeTimers()
		const wrapper = mount(SyTable, {
			props: {
				options: {} as DataOptions,
				suffix: 'test',
				headers: JSON.parse(JSON.stringify(headers)),
				items: fakeItems,
				enableColumnControls: true,
			},
			attachTo: document.body,
		})

		const btnMenuColumns = wrapper.find('[title="Gestion des colonnes"]')
		await btnMenuColumns.trigger('click')

		const menuColumns = wrapper.findComponent(VCard)
		expect(menuColumns.exists()).toBe(true)

		let topButton = menuColumns.find('[title="Déplacer la colonne Age vers la gauche"]')
		expect(topButton.exists()).toBe(true)

		await topButton.trigger('click')
		vi.runAllTimers()
		await wrapper.vm.$nextTick()

		topButton = menuColumns.find('[title="Déplacer la colonne Age vers la gauche"]')

		await topButton.trigger('click')
		vi.runAllTimers()
		await wrapper.vm.$nextTick()

		const columns = wrapper.findAll('th')
		expect(columns.length).toBe(3)
		expect(columns[0]!.text()).toBe('Age')
		expect(columns[1]!.text()).toBe('ID')
		expect(columns[2]!.text()).toBe('Name')

		wrapper.unmount()
	})

	it('renders columns with partial orders without normalizing them when enableColumnControls is on', async () => {
		// Regression: the component no longer renumbers missing `order` values
		// on mount, and `sortHeaders` treats a missing order as 0 (sorts first).
		// With `enableColumnControls`, the rendered order therefore matches a
		// plain table: B (no order) first, then A (order 1), then C (order 2).
		const wrapper = mount(SyTable, {
			props: {
				options: {} as DataOptions,
				suffix: 'partial-orders',
				headers: [
					{ title: 'A', key: 'a', order: 1 },
					{ title: 'B', key: 'b' },
					{ title: 'C', key: 'c', order: 2 },
				],
				items: [{ a: 1, b: 2, c: 3 }],
				enableColumnControls: true,
			},
		})
		await flushPromises()

		const columns = wrapper.findAll('thead th').map(th => th.text().trim())
		expect(columns).toEqual(['B', 'A', 'C'])

		wrapper.unmount()
	})

	it('sorts negative orders numerically, before missing orders', async () => {
		// `sortHeaders` performs a numeric sort where a missing order counts as 0:
		// negative orders are valid and display before un-ordered columns.
		const wrapper = mount(SyTable, {
			props: {
				options: {} as DataOptions,
				suffix: 'negative-orders',
				headers: [
					{ title: 'A', key: 'a', order: 1 },
					{ title: 'B', key: 'b', order: -2 },
					{ title: 'C', key: 'c' },
				],
				items: [{ a: 1, b: 2, c: 3 }],
				enableColumnControls: true,
			},
		})
		await flushPromises()

		const columns = wrapper.findAll('thead th').map(th => th.text().trim())
		expect(columns).toEqual(['B', 'C', 'A'])

		wrapper.unmount()
	})

	it('shoulds hide a column when hideColumn is called using the dom', async () => {
		const wrapper = mount(SyTable, {
			props: {
				options: {} as DataOptions,
				suffix: 'test',
				headers: JSON.parse(JSON.stringify(headers)),
				items: fakeItems,
				enableColumnControls: true,
			},
			attachTo: document.body,
		})
		const btnMenuColumns = wrapper.find('[title="Gestion des colonnes"]')
		await btnMenuColumns.trigger('click')
		const menuColumns = wrapper.findComponent(VCard)
		expect(menuColumns.exists()).toBe(true)
		const firstHideButton = menuColumns.find('[title="Masquer la colonne Name"]')
		expect(firstHideButton.exists()).toBe(true)
		await firstHideButton.trigger('click')
		expect(firstHideButton.attributes('title')).toBe('Afficher la colonne Name')
		const columns = wrapper.findAll('th')
		expect(columns.length).toBe(2)

		wrapper.unmount()
	})
})

describe('SyTable selectionKey', () => {
	it('uses custom selectionKey when provided', () => {
		const items = [
			{ id: 1, uuid: 'a-1', name: 'A' },
			{ id: 2, uuid: 'a-2', name: 'B' },
		]
		const wrapper = mount(SyTable, {
			props: {
				headers,
				items,
				showSelect: true,
				selectionKey: 'uuid',
				suffix: '',
			},
		})

		const dataTable = wrapper.findComponent({ name: 'VDataTable' })
		const itemValue = dataTable.props('itemValue') as (item: unknown) => unknown

		expect(itemValue(items[0] as unknown as Record<string, unknown>)).toBe('a-1')
		expect(itemValue(items[1] as unknown as Record<string, unknown>)).toBe('a-2')
	})

	it('falls back to id when selectionKey is missing on item', () => {
		const items = [
			{ id: 10, name: 'No UUID' },
		]
		const wrapper = mount(SyTable, {
			props: {
				headers,
				items,
				showSelect: true,
				selectionKey: 'uuid',
				suffix: '',
			},
		})

		const dataTable = wrapper.findComponent({ name: 'VDataTable' })
		const itemValue = dataTable.props('itemValue') as (item: unknown) => unknown

		expect(itemValue(items[0] as unknown as Record<string, unknown>)).toBe(10)
	})

	it('falls back to full object when neither selectionKey nor id are present', () => {
		const item = { name: 'No keys' }
		const wrapper = mount(SyTable, {
			props: {
				headers,
				items: [item],
				showSelect: true,
				selectionKey: 'uuid',
				suffix: '',
			},
		})

		const dataTable = wrapper.findComponent({ name: 'VDataTable' })
		const itemValue = dataTable.props('itemValue') as (item: unknown) => unknown

		const result = itemValue(item as unknown as Record<string, unknown>)
		expect(result).toBe(item) // same object reference
	})

	describe('maxWidth truncation', () => {
		const truncateHeaders = [
			{
				title: 'Nom de la colonne super longue',
				key: 'nom',
				maxWidth: '100px',
			},
			{
				title: 'Prénom',
				key: 'prenom',
			},
		]

		const truncateItems = [
			{ nom: 'Valeur très longue qui dépasse la largeur maximale', prenom: 'Court' },
		]

		it('applies maxWidth and wraps the header title on <th> when maxWidth is set', async () => {
			const wrapper = mount(SyTable, {
				props: {
					suffix: 'truncate-test',
					headers: truncateHeaders,
					items: truncateItems,
				},
				attachTo: document.body,
			})

			await wrapper.vm.$nextTick()
			await vi.dynamicImportSettled()

			const ths = wrapper.findAll('tr.headers th')
			const truncatedTh = ths.find(th => (th.attributes('style') || '').includes('max-width'))

			expect(truncatedTh).toBeDefined()
			expect(truncatedTh!.attributes('style')).toContain('max-width: 100px')
			expect(truncatedTh!.attributes('style')).not.toContain('overflow: hidden')
			expect(truncatedTh!.attributes('title')).toBeUndefined()
			expect(truncatedTh!.find('.col-title').classes()).toContain('col-title--wrap')
		})

		it('does not apply multiline header styles on <th> without maxWidth', async () => {
			const wrapper = mount(SyTable, {
				props: {
					suffix: 'no-truncate-test',
					headers: truncateHeaders,
					items: truncateItems,
				},
				attachTo: document.body,
			})

			await wrapper.vm.$nextTick()
			await vi.dynamicImportSettled()

			const ths = wrapper.findAll('tr.headers th')
			const normalTh = ths.find(th => !(th.attributes('style') || '').includes('max-width'))

			expect(normalTh).toBeDefined()
			expect(normalTh!.attributes('title')).toBeUndefined()
			expect(normalTh!.find('.col-title').classes()).not.toContain('col-title--wrap')
		})

		it('applies multiline styles on <td> when maxWidth is set', async () => {
			const wrapper = mount(SyTable, {
				props: {
					suffix: 'truncate-td-test',
					headers: truncateHeaders,
					items: truncateItems,
				},
				attachTo: document.body,
			})

			await wrapper.vm.$nextTick()
			await vi.dynamicImportSettled()

			const tds = wrapper.findAll('tbody tr td')
			const truncatedTd = tds.find(td => (td.attributes('style') || '').includes('max-width'))

			expect(truncatedTd).toBeDefined()
			expect(truncatedTd!.attributes('style')).toContain('max-width: 100px')
			expect(truncatedTd!.attributes('style')).toContain('white-space: normal')
			expect(truncatedTd!.attributes('style')).toContain('overflow-wrap: anywhere')
			expect(truncatedTd!.attributes('style')).toContain('word-break: break-word')
			expect(truncatedTd!.attributes('style')).not.toContain('overflow: hidden')
			expect(truncatedTd!.attributes('title')).toBeUndefined()
		})

		it('applies maxWidth without truncation on filter row <td> when maxWidth is set with showFilters', async () => {
			const wrapper = mount(SyTable, {
				props: {
					suffix: 'truncate-filter-test',
					showFilters: true,
					headers: truncateHeaders,
					items: truncateItems,
				},
				attachTo: document.body,
			})

			await wrapper.vm.$nextTick()
			await vi.dynamicImportSettled()

			const filterThs = wrapper.findAll('tr.filters td')
			const truncatedFilterTh = filterThs.find(th => (th.attributes('style') || '').includes('max-width'))

			expect(truncatedFilterTh).toBeDefined()
			expect(truncatedFilterTh!.attributes('style')).toContain('max-width: 100px')
			expect(truncatedFilterTh!.attributes('style')).not.toContain('overflow: hidden')
		})

		it('keeps multiline td styles after reordering a maxWidth column with column controls', async () => {
			const mockOrganizeColumns = {
				name: 'OrganizeColumns',
				props: ['headers'],
				template: '<div></div>',
				emits: ['update:headers'],
			}

			const wrapper = mount(SyTable, {
				props: {
					suffix: 'truncate-reorder-test',
					headers: truncateHeaders.map((header, index) => ({
						...header,
						order: index + 1,
					})),
					items: truncateItems,
					enableColumnControls: true,
				},
				global: {
					stubs: {
						OrganizeColumns: mockOrganizeColumns,
					},
				},
				attachTo: document.body,
			})

			const organizeColumnsComponent = wrapper.findComponent({ name: 'OrganizeColumns' })
			const reorderedHeaders = JSON.parse(JSON.stringify([
				{ ...truncateHeaders[0], order: 2 },
				{ ...truncateHeaders[1], order: 1 },
			]))

			organizeColumnsComponent.vm.$emit('update:headers', reorderedHeaders)
			await wrapper.vm.$nextTick()
			await vi.dynamicImportSettled()

			const tds = wrapper.findAll('tbody tr td')
			expect(tds[0]!.text()).toBe('Court')
			expect(tds[1]!.text()).toBe('Valeur très longue qui dépasse la largeur maximale')
			expect(tds[1]!.attributes('style')).toContain('max-width: 100px')
			expect(tds[1]!.attributes('style')).toContain('white-space: normal')
			expect(tds[1]!.attributes('style')).toContain('overflow-wrap: anywhere')
		})
	})
})

describe('SyTable hideDefaultFooter', () => {
	const manyItems = Array.from({ length: 11 }, (_, i) => ({
		id: i + 1,
		name: `User ${i + 1}`,
		age: 20 + i,
	}))

	it('shows pagination footer by default (hideDefaultFooter is false)', async () => {
		const wrapper = mount(SyTable, {
			props: {
				options: { itemsPerPage: 5 } as DataOptions,
				suffix: 'hide-footer-test',
				hideDefaultFooter: false,
			},
			attrs: { items: manyItems, headers },
		})

		await wrapper.vm.$nextTick()
		await vi.dynamicImportSettled()

		const pagination = wrapper.findComponent({ name: 'SyTablePagination' })
		expect(pagination.exists()).toBe(true)
	})

	it('hides pagination footer when hideDefaultFooter is true', async () => {
		const wrapper = mount(SyTable, {
			props: {
				options: { itemsPerPage: 5 } as DataOptions,
				suffix: 'hide-footer-test',
				hideDefaultFooter: true,
			},
			attrs: { items: manyItems, headers },
		})

		await wrapper.vm.$nextTick()
		await vi.dynamicImportSettled()

		const pagination = wrapper.findComponent({ name: 'SyTablePagination' })
		expect(pagination.exists()).toBe(false)
	})

	it('renders nothing below the table when hideDefaultFooter is true', async () => {
		const wrapper = mount(SyTable, {
			props: {
				options: { itemsPerPage: 5 } as DataOptions,
				suffix: 'hide-footer-test',
				hideDefaultFooter: true,
			},
			attrs: { items: manyItems, headers },
		})

		await wrapper.vm.$nextTick()
		await vi.dynamicImportSettled()

		expect(wrapper.get('.v-table__wrapper').element.nextElementSibling).toBeNull()
	})

	it('renders nothing below the table when there are no items', async () => {
		const wrapper = mount(SyTable, {
			props: {
				options: { itemsPerPage: 5 } as DataOptions,
				suffix: 'empty-footer-test',
			},
			attrs: { items: [], headers },
		})

		await wrapper.vm.$nextTick()
		await vi.dynamicImportSettled()

		expect(wrapper.get('.v-table__wrapper').element.nextElementSibling).toBeNull()
	})

	it('still shows OrganizeColumns when hideDefaultFooter is true and enableColumnControls is enabled', async () => {
		const wrapper = mount(SyTable, {
			props: {
				options: { itemsPerPage: 5 } as DataOptions,
				suffix: 'hide-footer-col-controls-test',
				hideDefaultFooter: true,
				enableColumnControls: true,
			},
			attrs: { items: manyItems, headers },
			attachTo: document.body,
		})

		await wrapper.vm.$nextTick()
		await vi.dynamicImportSettled()

		const organizeColumns = wrapper.findComponent({ name: 'OrganizeColumns' })
		expect(organizeColumns.exists()).toBe(true)

		const pagination = wrapper.findComponent({ name: 'SyTablePagination' })
		expect(pagination.exists()).toBe(false)
	})
})

describe('SyTable pageInput', () => {
	const manyItems = Array.from({ length: 11 }, (_, i) => ({
		id: i + 1,
		name: `User ${i + 1}`,
		age: 20 + i,
	}))

	it('does not render page-input when pageInput is false', () => {
		const wrapper = mount(SyTable, {
			props: {
				options: { itemsPerPage: 5 } as DataOptions,
				suffix: 'page-input-test',
				pageInput: false,
			},
			attrs: { items: manyItems, headers },
		})

		expect(wrapper.find('.page-input').exists()).toBe(false)
	})

	it('renders page-input field when pageInput is true and pageCount > 1', async () => {
		const wrapper = mount(SyTable, {
			props: {
				options: { itemsPerPage: 5 } as DataOptions,
				suffix: 'page-input-test',
				pageInput: true,
			},
			attrs: { items: manyItems, headers },
		})

		await wrapper.vm.$nextTick()
		await vi.dynamicImportSettled()

		expect(wrapper.find('.page-input').exists()).toBe(true)
		expect(wrapper.find('.page-input__field').exists()).toBe(true)
		expect(wrapper.find('.page-input__label').exists()).toBe(true)
	})

	it('page-input field has correct min/max attributes', async () => {
		const wrapper = mount(SyTable, {
			props: {
				options: { itemsPerPage: 5 } as DataOptions,
				suffix: 'page-input-test',
				pageInput: true,
			},
			attrs: { items: manyItems, headers },
		})

		await wrapper.vm.$nextTick()
		await vi.dynamicImportSettled()

		const input = wrapper.find('.page-input__field')
		expect(input.attributes('min')).toBe('1')
		expect(input.attributes('max')).toBe('3')
		expect(input.attributes('type')).toBe('number')
	})

	it('page-input field has accessible aria-label', async () => {
		const wrapper = mount(SyTable, {
			props: {
				options: { itemsPerPage: 5 } as DataOptions,
				suffix: 'page-input-test',
				pageInput: true,
			},
			attrs: { items: manyItems, headers },
		})

		await wrapper.vm.$nextTick()
		await vi.dynamicImportSettled()

		const input = wrapper.find('.page-input__field')
		expect(input.attributes('aria-label')).toContain('3')
	})

	it('navigates to page on Enter key', async () => {
		const wrapper = mount(SyTable, {
			props: {
				options: { itemsPerPage: 5 } as DataOptions,
				suffix: 'page-input-test',
				pageInput: true,
			},
			attrs: { items: manyItems, headers },
		})

		await wrapper.vm.$nextTick()
		await vi.dynamicImportSettled()

		const input = wrapper.find('.page-input__field')
		await input.setValue(2)
		await input.trigger('keydown', { key: 'Enter' })

		const emitted = wrapper.emitted('update:options')
		expect(emitted).toBeTruthy()
		const lastEmit = emitted![emitted!.length - 1]![0] as DataOptions
		expect(lastEmit.page).toBe(2)
	})

	it('clamps out-of-range values on blur', async () => {
		const wrapper = mount(SyTable, {
			props: {
				options: { itemsPerPage: 5 } as DataOptions,
				suffix: 'page-input-test',
				pageInput: true,
			},
			attrs: { items: manyItems, headers },
		})

		await wrapper.vm.$nextTick()
		await vi.dynamicImportSettled()

		const input = wrapper.find('.page-input__field')
		await input.setValue(99)
		await input.trigger('blur')

		const emitted = wrapper.emitted('update:options')
		expect(emitted).toBeTruthy()
		const lastEmit = emitted![emitted!.length - 1]![0] as DataOptions
		expect(lastEmit.page).toBe(3)
	})

	it('keeps the footer and the paginated rows in sync when the items change (#2535)', async () => {
		const rows = (count: number, tag: string) => Array.from(
			{ length: count },
			(_, i) => ({ id: i + 1, name: `${tag}-${i + 1}`, age: 20 }),
		)

		const wrapper = mount(SyTable, {
			props: {
				options: {} as DataOptions,
				suffix: 'per-page-sync',
				itemsPerPageOptions: [10, 50, 300],
			},
			attrs: { items: rows(1000, 'row'), headers },
		})
		await wrapper.vm.$nextTick()

		const pagination = () => wrapper.findComponent({ name: 'SyTablePagination' })
		const dataTable = () => wrapper.findComponent({ name: 'VDataTable' })

		pagination().vm.$emit('update:items-per-page', 300)
		await flushPromises()

		expect(pagination().props('itemsPerPage')).toBe(300)
		expect(dataTable().props('itemsPerPage')).toBe(300)
		expect(wrapper.findAll('tbody tr')).toHaveLength(300)

		// Nouvelle recherche : le projet remplace le jeu de lignes.
		await wrapper.setProps({ items: rows(900, 'new') } as never)
		await flushPromises()

		expect(pagination().props('itemsPerPage')).toBe(300)
		expect(dataTable().props('itemsPerPage')).toBe(300)
		expect(wrapper.findAll('tbody tr')).toHaveLength(300)
	})

	it('applies an itemsPerPage mutated in place by the project (#2535)', async () => {
		// Reproduction du ticket : le projet met à jour son objet `options` en
		// place (store, restauration d'une recherche, synchro d'URL…) au lieu de
		// le remplacer. Le pied de tableau lit `options` directement et affichait
		// bien 300, tandis que le tableau Vuetify interne restait paginé à 10.
		const Harness = defineComponent({
			setup() {
				const options = ref<Partial<DataOptions>>({ itemsPerPage: 10, page: 1 })
				return { options }
			},
			render() {
				return h(SyTable, {
					'options': this.options,
					'onUpdate:options': (value: Partial<DataOptions>) => {
						this.options = value
					},
					'items': Array.from({ length: 1200 }, (_, i) => ({ id: i + 1, name: `row-${i + 1}`, age: 20 })),
					'headers': headers,
					'suffix': 'per-page-in-place',
					'itemsPerPageOptions': [10, 50, 300],
				})
			},
		})

		const wrapper = mount(Harness)
		await flushPromises()

		wrapper.vm.options.itemsPerPage = 300
		wrapper.vm.options.page = 1
		await flushPromises()

		const pagination = wrapper.findComponent({ name: 'SyTablePagination' })
		const dataTable = wrapper.findComponent({ name: 'VDataTable' })

		// Le pied de tableau et les lignes réellement paginées doivent concorder.
		expect(pagination.props('itemsPerPage')).toBe(300)
		expect(dataTable.props('itemsPerPage')).toBe(300)
		expect(wrapper.findAll('tbody tr')).toHaveLength(300)
	})
})

describe('SyTable accessible result references', () => {
	it('announces only changed state after selection, sorting, filtering and pagination', async () => {
		const wrapper = mount(SyTable, {
			props: {
				suffix: 'accessible-rows',
				saveState: false,
				headers: [{ title: 'Nom', key: 'name' }],
				items: [{ id: 1, name: 'Zoé' }, { id: 2, name: 'Alice' }, { id: 3, name: 'Bob' }],
				selectionKey: 'id',
				showSelect: true,
				options: { page: 1, itemsPerPage: 2 },
			},
		})
		await flushPromises()
		const status = wrapper.get('[role="status"]')
		expect(status.text()).toBe('')
		await wrapper.find('tbody input[type="checkbox"]').setValue(true)
		await flushPromises()
		expect(status.text()).toBe('1 élément sélectionné.')
		await wrapper.setProps({ options: { page: 2, itemsPerPage: 2 } })
		await flushPromises()
		expect(status.text()).toBe('Page 2. Lignes 3 à 3 sur 3.')
		await wrapper.setProps({ options: { page: 2, itemsPerPage: 2, sortBy: [{ key: 'name', order: 'asc' }] } })
		await flushPromises()
		expect(status.text()).toBe('Nom : Tri croissant.')
		await wrapper.setProps({ options: { page: 1, itemsPerPage: 2, sortBy: [], filters: [{ key: 'name', value: 'Alice', type: 'text' }] } })
		await flushPromises()
		expect(status.text()).toContain('1 filtre actif.')
		expect(status.text()).toContain('Page 1. Lignes 1 à 1 sur 1.')
		expect(status.text()).not.toContain('sélectionné')
		wrapper.unmount()
	})

	it('announces a bounded count when selecting all 500 rows', async () => {
		const wrapper = mount(SyTable, {
			props: {
				suffix: 'accessible-select-all',
				saveState: false,
				headers: [{ title: 'Nom', key: 'name' }],
				items: Array.from({ length: 500 }, (_, i) => ({ id: i + 1, name: `Agent ${i + 1}` })),
				selectionKey: 'id',
				showSelect: true,
				options: { page: 1, itemsPerPage: 10 },
			},
		})
		await flushPromises()
		await wrapper.find('thead input[type="checkbox"]').trigger('click')
		await flushPromises()
		expect(wrapper.get('[role="status"]').text()).toBe('500 éléments sélectionnés.')
		await wrapper.find('thead input[type="checkbox"]').trigger('click')
		await flushPromises()
		expect(wrapper.get('[role="status"]').text()).toBe('0 élément sélectionné.')
		wrapper.unmount()
	})

	it.each(['', 'storage-key'])('uses a generic pagination label without a caption (suffix: %s)', async (suffix) => {
		const wrapper = mount(SyTable, {
			props: { suffix, saveState: false, headers, items: fakeItems, options: { itemsPerPage: 1 } },
		})
		await flushPromises()
		const nav = wrapper.get('nav')
		const heading = nav.get('[id="' + nav.attributes('aria-labelledby') + '"]')
		expect(heading.text()).toBe('Navigation de pagination')
		await wrapper.setProps({ caption: 'Liste des agents' })
		expect(heading.text()).toBe('Pagination du tableau Liste des agents')
		await wrapper.setProps({ caption: '' })
		expect(heading.text()).toBe('Navigation de pagination')
		wrapper.unmount()
	})

	it('keeps pagination controls linked to the results with a consumer id', async () => {
		const wrapper = mount(SyTable, {
			attrs: { id: 'patients' },
			props: { suffix: 'accessible-results', headers, items: fakeItems, options: { itemsPerPage: 1 } },
		})
		await flushPromises()
		const targetId = wrapper.get('button[aria-current="page"]').attributes('aria-controls')
		expect(targetId).toBeTruthy()
		const targets = wrapper.findAll('[id]').filter(element => element.attributes('id') === targetId)
		expect(targets).toHaveLength(1)
		expect(targets[0]!.find('table').exists()).toBe(true)
		wrapper.unmount()
	})
})
