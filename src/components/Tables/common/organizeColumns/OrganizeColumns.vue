<script setup lang="ts">
	import { mdiEye, mdiEyeOff, mdiChevronUp, mdiChevronDown, mdiTableEdit } from '@mdi/js'
	import { computed, ref, useId } from 'vue'
	import { locales } from '../locales'
	import type { DataTableHeaders } from '../types'
	import { sortHeaders } from './sortHeaders'
	import SyIcon from '@/components/Customs/SyIcon/SyIcon.vue'

	const headers = defineModel<DataTableHeaders[]>(
		'headers',
		{
			required: true,
		},
	)

	const items = ref<HTMLElement[] | null>(null)

	const visibleColumnsCount = computed(() => {
		return headers.value.reduce(
			(acc, header) => acc + (header.hidden ? 0 : 1),
			0,
		) || 0
	})

	let waitTransition = false
	const appearItemId = ref<string>()

	// Display order is derived at render time from the optional `order` prop.
	// Neighbors are resolved by position in this list, never by `order ± 1`:
	// `order` values may be missing or non-contiguous (persisted headers merge,
	// consumer props), so no contiguity invariant is required.
	const orderedHeaders = computed(() => sortHeaders(headers.value))

	// Column identifier, same convention as useTableHeaders: `key` is optional
	// in DataTableHeaders, `value` is the fallback.
	function getColumnId(header: DataTableHeaders): string | undefined {
		return header.key ?? header.value
	}

	function findItemElement(id: string): HTMLElement | undefined {
		return items.value?.find(el => el['$attrs']['data-id'] === id)?.['$el']
	}

	function move(header: DataTableHeaders, direction: 1 | -1) {
		if (waitTransition) {
			return
		}
		waitTransition = true
		const list = sortHeaders(headers.value)
		// Repair degenerate order values before the swap: missing orders (order is
		// optional) or duplicates make value exchange ambiguous, e.g. two headers
		// sharing the same order would swap identical values and the move would
		// be a no-op. Provided unique orders are left untouched.
		const uniqueOrders = new Set(list.map(item => item.order))
		const hasDegenerateOrders = list.some(item => item.order === undefined)
			|| uniqueOrders.size !== list.length
		if (hasDegenerateOrders) {
			list.forEach((item, index) => {
				item.order = index + 1
			})
		}
		const currentIndex = list.indexOf(header)
		const neighbor = list[currentIndex + direction]
		if (!neighbor || getColumnId(neighbor) === undefined) {
			// Buttons are disabled at both ends: safety net only
			waitTransition = false
			return
		}

		findItemElement(getColumnId(neighbor)!)!.classList.add('fade-out')
		findItemElement(getColumnId(header)!)!.classList.add(direction === 1 ? 'to-bottom' : 'to-top')

		setTimeout(() => {
			// Exchange the two order values instead of computing `order ± 1`:
			// gaps in consumer-provided orders are preserved
			[header.order, neighbor.order] = [neighbor.order, header.order]
			appearItemId.value = getColumnId(neighbor)
			headers.value = [...list]

			setTimeout(() => {
				appearItemId.value = undefined
				waitTransition = false
			}, 200)
		}, 300)
	}

	// Generate unique IDs for components using the useId composable
	const columnsMenuId = useId() + '-organize-columns-menu'
	const columnsTitleId = useId() + '-organize-columns-title'

	// Track menu open state
	const isMenuOpen = ref(false)

	// Generate unique IDs for header items
	const getHeaderId = (title: string) => {
		return useId() + `-header-${title}`
	}

</script>

<template>
	<div
		v-if="headers && headers.length > 0"
		class="ml-3"
	>
		<VMenu
			v-model="isMenuOpen"
			:close-on-content-click="false"
			location="end"
			attach="body"
		>
			<template #activator="{ props }">
				<!-- Neutralise aria-owns ajouté par VMenu : aria-controls pointe vers le dialogue réel. -->
				<VBtn
					:title="locales.reorganizeColumns"
					variant="outlined"
					color="primary"
					v-bind="props"
					aria-haspopup="dialog"
					:aria-owns="undefined"
					:aria-controls="isMenuOpen ? columnsMenuId : undefined"
				>
					<SyIcon
						:icon="mdiTableEdit"
						size="large"
						decorative
					/>
				</VBtn>
			</template>
			<VCard
				:id="columnsMenuId"
				role="dialog"
				:aria-labelledby="columnsTitleId"
				min-width="300"
			>
				<VCardTitle :id="columnsTitleId">
					{{ locales.reorganizeColumnsTitle }}
				</VCardTitle>
				<VList
					:aria-labelledby="columnsTitleId"
				>
					<VListItem
						v-for="(header, index) in orderedHeaders"
						ref="items"
						:key="`${header!.key!}${index}`"
						:data-id="getColumnId(header)"
						:class="{
							'fade-in': appearItemId === getColumnId(header),
						}"
					>
						<div class="d-flex ga-8 justify-space-between align-center w-100">
							<div class="d-flex align-center flex-row-reverse">
								<div :id="getHeaderId(header!.title as string)">
									{{ header!.title }}
								</div>
								<VBtn
									:title="header.hidden ? locales.showColumn(header.title as string) : locales.hideColumn(header.title as string)"
									elevation="0"
									variant="text"
									color="primary"
									width="45"
									min-width="45"
									class="mr-2"
									:disabled="visibleColumnsCount <= 1 && !header.hidden"
									@click="() => {
										header.hidden = !header.hidden
									}"
								>
									<SyIcon
										:icon="header.hidden ? mdiEyeOff : mdiEye"
										decorative
									/>
								</VBtn>
							</div>
							<div class="d-flex ga-2 pa-2">
								<VBtnGroup
									variant="text"
									tile
									active-color="primary"
									slim
									density="compact"
								>
									<VBtn
										:title="locales.moveColumnLeft(header.title as string)"
										:disabled="index === 0"
										width="45"
										min-width="45"
										color="primary"
										@click="move(header, -1)"
									>
										<SyIcon
											:icon="mdiChevronUp"
											decorative
											size="x-large"
										/>
									</VBtn>
									<VBtn
										:title="locales.moveColumnRight(header.title as string)"
										:disabled="index === orderedHeaders.length - 1"
										width="45"
										min-width="45"
										color="primary"
										@click="move(header, 1)"
									>
										<SyIcon
											:icon="mdiChevronDown"
											decorative
											size="x-large"
										/>
									</VBtn>
								</VBtnGroup>
							</div>
						</div>
					</VListItem>
				</VList>
			</VCard>
		</VMenu>
	</div>
</template>

<style lang="scss" scoped>
.fade-out {
	opacity: 0;
	transition: opacity 0.2s ease-out;
}

.fade-in {
	animation: fade-in 0.2s ease-out forwards;
}

.to-top {
	transition: transform 0.2s 0.1s ease-out;
	transform: translateY(-100%);
}

.to-bottom {
	transition: transform 0.2s 0.1s ease-out;
	transform: translateY(100%);
}

@keyframes fade-in {
	0% {
		opacity: 0;
	}

	100% {
		opacity: 1;
	}
}

// Focus clavier fortement contrasté sur les boutons du menu (activateur, œil,
// chevrons). Le menu est téléporté dans le body : le style reste appliqué via
// l'attribut de scope porté par la racine de chaque bouton.
// Ring INSET (-2px) : les boutons sont joints dans une VBtnGroup et une VList en
// `overflow: hidden` ; un ring outset serait clippé sur la plupart des côtés.
.v-btn:focus-visible {
	outline: 2px solid rgb(var(--v-theme-primary));
	outline-offset: -2px;
}
</style>
