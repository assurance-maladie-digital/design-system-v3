import { afterEach, describe, expect, it, vi } from 'vitest'
import { mount, type VueWrapper } from '@vue/test-utils'
import type { DataTableHeaders } from '../types'
import OrganizeColumns from '../organizeColumns/OrganizeColumns.vue'
import { locales } from '../locales'

// Regression tests for moving columns with non-contiguous or missing `order`
// values. The headers model accepts any `order` (optional prop contract + merge
// of persisted headers with props headers, see useTableHeaders). Neighbors are
// resolved by position in the sorted list and `order` values are exchanged, so
// gaps and missing values must never break the move nor corrupt consumer data.

function createGappedHeaders(): DataTableHeaders[] {
	return [
		{ title: 'Col A', key: 'a', order: 5 },
		{ title: 'Col B', key: 'b', order: 7 },
	]
}

async function mountAndOpenDialog(headers: DataTableHeaders[]): Promise<VueWrapper> {
	const wrapper = mount(OrganizeColumns, {
		props: { headers },
	})
	await wrapper.find('button').trigger('click')
	// The menu content is teleported to body: wait for its real mount
	// rather than a fixed tick, fragile on slow CI.
	await vi.waitFor(() => {
		if (!document.body.querySelector('[role="dialog"]')) {
			throw new Error('columns dialog not mounted yet')
		}
	})
	return wrapper
}

function findButtonByTitle(title: string): HTMLButtonElement {
	const button = document.body.querySelector<HTMLButtonElement>(`button[title="${title}"]`)
	if (!button) {
		throw new Error(`button not found: ${title}`)
	}
	return button
}

async function expectEmittedOrders(wrapper: VueWrapper, expected: Record<string, number>): Promise<void> {
	// The swap is applied in a 300 ms setTimeout: poll until the model update
	// is emitted instead of sleeping a fixed delay.
	await vi.waitFor(() => {
		expect(wrapper.emitted('update:headers')).toBeTruthy()
	})
	const lastHeaders = wrapper.emitted('update:headers')!.at(-1)![0] as DataTableHeaders[]
	const orderByKey = Object.fromEntries(lastHeaders.map(header => [header.key ?? header.value, header.order]))
	expect(orderByKey).toEqual(expected)
}

describe('OrganizeColumns – column moves with gapped or missing orders (regression)', () => {
	let wrapper: VueWrapper | undefined

	afterEach(() => {
		wrapper?.unmount()
		wrapper = undefined
	})

	it('leaves consumer-provided orders untouched on mount', () => {
		const headers: DataTableHeaders[] = [
			{ title: 'Col A', key: 'a', order: 5 },
			{ title: 'Col B', key: 'b', order: 7 },
			{ title: 'Col C', key: 'c' },
		]

		wrapper = mount(OrganizeColumns, {
			props: { headers },
		})

		// No normalization watcher: the parent's array and its order values
		// must stay exactly as provided.
		expect(headers.map(header => header.key)).toEqual(['a', 'b', 'c'])
		expect(headers.map(header => header.order)).toEqual([5, 7, undefined])
	})

	it('moves a column right without error when orders are gapped', async () => {
		const headers = createGappedHeaders()
		wrapper = await mountAndOpenDialog(headers)

		// Before the fix this click threw: no header had `order + 1`.
		findButtonByTitle(locales.moveColumnRight('Col A')).click()

		await expectEmittedOrders(wrapper, { b: 5, a: 7 })
	})

	it('moves a column left without error when orders are gapped', async () => {
		const headers = createGappedHeaders()
		wrapper = await mountAndOpenDialog(headers)

		findButtonByTitle(locales.moveColumnLeft('Col B')).click()

		await expectEmittedOrders(wrapper, { b: 5, a: 7 })
	})

	it('fills missing orders on first move without rewriting provided ones', async () => {
		const headers: DataTableHeaders[] = [
			{ title: 'Col A', key: 'a' },
			{ title: 'Col B', key: 'b' },
		]

		wrapper = await mountAndOpenDialog(headers)

		findButtonByTitle(locales.moveColumnRight('Col A')).click()

		// Missing orders are materialized positionally (1, 2) then exchanged.
		await expectEmittedOrders(wrapper, { b: 1, a: 2 })
	})

	it('repairs duplicate orders before the move so the swap is not a no-op', async () => {
		// Duplicate orders can come from persisted storage (legacy watcher filled
		// missing orders by array index, which could collide).
		const headers: DataTableHeaders[] = [
			{ title: 'Col A', key: 'a', order: 1 },
			{ title: 'Col B', key: 'b', order: 1 },
			{ title: 'Col C', key: 'c', order: 3 },
		]

		wrapper = await mountAndOpenDialog(headers)

		findButtonByTitle(locales.moveColumnRight('Col A')).click()

		// A and B shared order 1: repair renumbers (1, 2, 3) then exchanges A and B.
		await expectEmittedOrders(wrapper, { b: 1, a: 2, c: 3 })
	})

	it('repairs a missing order colliding with an existing one after renumber', async () => {
		// D has no order, sorts first (undefined sorts as 0): materializing it as
		// index + 1 would collide with A(1) and freeze the move.
		const headers: DataTableHeaders[] = [
			{ title: 'Col A', key: 'a', order: 1 },
			{ title: 'Col D', key: 'd' },
		]

		wrapper = await mountAndOpenDialog(headers)

		findButtonByTitle(locales.moveColumnRight('Col D')).click()

		// Repair gives D(1), A(2), then the exchange puts D after A.
		await expectEmittedOrders(wrapper, { a: 1, d: 2 })
	})

	it('exchanges unique negative orders without rewriting them', async () => {
		// Negative orders are not degenerate: only missing or duplicate values
		// trigger the positional repair, so unique negatives must survive a move.
		const headers: DataTableHeaders[] = [
			{ title: 'Col A', key: 'a', order: -2 },
			{ title: 'Col B', key: 'b', order: 5 },
		]

		wrapper = await mountAndOpenDialog(headers)

		findButtonByTitle(locales.moveColumnRight('Col A')).click()

		await expectEmittedOrders(wrapper, { b: -2, a: 5 })
	})

	it('moves columns identified by value when key is not provided', async () => {
		// `key` is optional in DataTableHeaders: legacy consumers only set `value`.
		const headers: DataTableHeaders[] = [
			{ title: 'Col A', value: 'va', order: 1 },
			{ title: 'Col B', value: 'vb', order: 2 },
		]

		wrapper = await mountAndOpenDialog(headers)

		findButtonByTitle(locales.moveColumnRight('Col A')).click()

		// Same position-based swap, identified by `value` as fallback.
		await expectEmittedOrders(wrapper, { vb: 1, va: 2 })
	})
})
