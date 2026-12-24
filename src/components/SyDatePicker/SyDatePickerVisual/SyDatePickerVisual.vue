<script setup lang="ts">
	import { mdiClose } from '@mdi/js'
	import { computed, inject, toRef, useId, useSlots, type ComponentPublicInstance, type ComputedRef } from 'vue'
	import MonthSelector from '@/components/Common/Calendar/MonthSelector/MonthSelector.vue'
	import YearSelector from '@/components/Common/Calendar/YearSelector/YearSelector.vue'
	import SyDatePickerHeader from './SyDatePickerHeader.vue'
	import VisualPickerFooter from '@/components/Common/Calendar/PickerFooter/VisualPickerFooter.vue'
	import Calendar from '@/components/Common/Calendar/Calendar/Calendar.vue'
	import SyIcon from '@/components/Customs/SyIcon/SyIcon.vue'
	import { calendarLocalesKey, type PickerView } from '@/components/Common/Calendar/locales'
	import { locales as defaultLocales } from '../locales'
	import type { SyDatePickerValue } from '../types'
	import type { SyDatePickerVisualProps } from './SyDatePickerVisualProps'
	import { useSyDatePickerDialog } from './useSyDatePickerDialog'
	import { useSyDatePickerDateSelection } from './useSyDatePickerDateSelection'
	import { useSyDatePickerNavigation } from './useSyDatePickerNavigation'
	import { useSyDatePickerSelection } from './useSyDatePickerSelection'

	const props = defineProps<{
		/** used to position the menu */
		textInput: ComponentPublicInstance | HTMLElement | null
		/** used to reset the focus on closed */
		toggleBtn: HTMLElement | null
		modelValue: SyDatePickerValue
		locale: string
		readonly: boolean
		disabled: boolean
	} & SyDatePickerVisualProps>()

	const slots = useSlots()
	const daySlotNames = computed(() => Object.keys(slots)
		.filter(name => /^day-\d{4}-\d{2}-\d{2}$/.test(name)))

	const emits = defineEmits<{
		(e: 'update:modelValue', value: SyDatePickerValue): void
		(e: 'update:open', value: boolean): void
		(e: 'select:month', value: number): void
		(e: 'select:year', value: number): void
	}>()

	/**
	 * Two-way panel of the picker (`v-model:view`): days, months, or years.
	 * Writes emit `update:view` to the parent; external updates switch the panel.
	 */
	const view = defineModel<PickerView>('view', { default: 'days' })

	// The SyDatePicker root provides its full locales through the shared key
	const locales = inject<ComputedRef<typeof defaultLocales>>(calendarLocalesKey)!

	// Optional prop: defaults to the same value as the root component's withDefaults
	const mode = computed(() => props.mode ?? 'single')

	const {
		selectedDate,
		selectedDateRange,
		selectedDates,
		headerDate,
	} = useSyDatePickerSelection({
		modelValue: toRef(props, 'modelValue'),
		mode,
	})

	const {
		visibleMonth,
		currentMonth,
		visibleMonthIndex,
		visibleYear,
		resetViewOnOpen,
		previousMonth,
		nextMonth,
		setYear,
		setMonth,
	} = useSyDatePickerNavigation({
		modelValue: computed(() => selectedDate.value),
		view,
		initialView: toRef(props, 'initialView'),
	})

	const { open, setOpen } = useSyDatePickerDialog({
		toggleBtn: toRef(props, 'toggleBtn'),
		resetViewOnOpen,
		onUpdateOpen: value => emits('update:open', value),
	})

	const { setDay, handleRangeSelected, setDayFromFooter } = useSyDatePickerDateSelection({
		mode,
		modelValue: toRef(props, 'modelValue'),
		readonly: toRef(props, 'readonly'),
		disabled: toRef(props, 'disabled'),
		isDateDisabled: toRef(props, 'isDateDisabled'),
		selectedDateRange: selectedDateRange,
		onUpdateModelValue: value => emits('update:modelValue', value),
		close: () => { open.value = false },
	})

	/** A year click moves back to the days panel, then notifies the consumer so it can override the resulting view */
	function onYearSelected(year: number): void {
		setYear(year)
		emits('select:year', year)
	}

	/** A month click moves back to the days panel, then notifies the consumer so it can override the resulting view */
	function onMonthSelected(month: number): void {
		setMonth(month)
		emits('select:month', month)
	}

	const id = useId()
	const titleId = `${id}-title`
</script>

<template>
	<VMenu
		v-model="open"
		:target="(textInput as ComponentPublicInstance | HTMLElement)"
		:activator="(toggleBtn as HTMLElement)"
		:close-on-content-click="false"
		retain-focus
		:max-width="328"
		:min-width="328"
		disable-initial-focus
		:disabled="props.disabled"
		transition="fade-transition"
		:activator-props="{
			'aria-haspopup': 'dialog',
			'disabled': props.disabled ? 'true' : undefined,
		}"
		role="dialog"
		:aria-labelledby="titleId"
	>
		<template #default>
			<slot
				name="menu"
				:model-value="props.modelValue"
				:locale="props.locale"
				:view="view"
				:readonly="props.readonly"
				:disabled="props.disabled"
				:is-open="open"
				:set-open="setOpen"
				:title-id="titleId"
			>
				<div
					class="sy-date-picker-menu"
					:class="{
						'sy-date-picker-menu--readonly': props.readonly,
					}"
				>
					<div class="sy-date-picker-menu__content">
						<slot
							name="header"
							:view="view"
							:model-value="headerDate"
							:current-month="currentMonth"
							:min-year="minYear"
							:max-year="maxYear"
							:previous-month="previousMonth"
							:next-month="nextMonth"
							:title-id="titleId"
						>
							<SyDatePickerHeader
								v-model:view="view"
								:model-value="headerDate"
								:displayed-month="currentMonth"
								:title-id="titleId"
								:locale="props.locale"
								@previous-month="previousMonth"
								@next-month="nextMonth"
							/>
						</slot>
						<YearSelector
							v-if="view === 'years'"
							:model-value="visibleYear"
							:min="minYear"
							:max="maxYear"
							:order="yearsOrder"
							@update:model-value="onYearSelected"
						/>
						<MonthSelector
							v-else-if="view === 'months'"
							:model-value="visibleMonthIndex"
							:locale="props.locale"
							@update:model-value="onMonthSelected"
						/>
						<Calendar
							v-else
							v-model:displayed-month="visibleMonth"
							:selected-days="selectedDates"
							:selected-range="selectedDateRange"
							:select-range="mode === 'range'"
							:is-date-disabled="props.isDateDisabled"
							focus-day-on-mount
							:locale="props.locale"
							:locales="locales"
							@click:day="setDay"
							@update:selected-range="handleRangeSelected"
						>
							<template #day="slotProps">
								<slot
									name="day"
									v-bind="slotProps"
								/>
							</template>
							<template
								v-for="slotName in daySlotNames"
								#[slotName]="slotProps"
							>
								<slot
									:name="slotName"
									v-bind="slotProps"
								/>
							</template>
						</Calendar>
						<slot name="footer">
							<VisualPickerFooter
								:label="locales.todayBtnLabel"
								:aria-label="locales.todayBtnAriaLabel"
								:format="date => date"
								@update:model-value="setDayFromFooter"
							/>
						</slot>
					</div>
					<div class="sy-date-picker-menu__close-action">
						<button
							type="button"
							class="sy-date-picker-menu__close-btn"
							:data-close-picker="true"
							:aria-label="locales.closeBtnAriaLabel"
							:title="locales.closeBtnAriaLabel"
							@click="open = false"
						>
							<SyIcon
								:icon="mdiClose"
								size="x-small"
								decorative
							/>
							{{ locales.closeBtnLabel }}
						</button>
					</div>
				</div>
			</slot>
		</template>
	</VMenu>
</template>

<style scoped lang="scss">
$close-action-join-radius: 4px;
$close-action-padding-block: 6px;

.sy-date-picker-menu {
	display: flex;
	flex-direction: column;
	align-items: stretch;
	overflow: visible;

	&__content {
		overflow-y: auto;
		background-color: rgb(var(--v-theme-surface, 255, 255, 255));
		border-radius: var(--radius-md) !important;
		box-shadow:
			0 1px 5px 0 #0000001f,
			0 2px 2px 0 #00000024,
			0 3px 1px -2px #0003;
	}

	&__close-action {
		position: relative;
		align-self: flex-end;
		display: flex;
		padding: calc($close-action-padding-block / 2) 12px $close-action-padding-block;
		border-radius: 0 0 var(--radius-md) var(--radius-md);
		background-color: rgb(var(--v-theme-surface, 255, 255, 255));
		box-shadow:
			0 1px 5px 0 #0000001f,
			0 2px 2px 0 #00000024,
			0 3px 1px -2px #0003;
		clip-path: inset(0 -8px -8px -8px);
		opacity: 0;
		pointer-events: none;
		transition: opacity 0.2s ease;

		&::before {
			position: absolute;
			top: 0;
			left: -$close-action-join-radius;
			width: $close-action-join-radius;
			height: $close-action-join-radius;
			background:
				radial-gradient(
					circle at bottom left,
					transparent calc($close-action-join-radius - 0.5px),
					rgb(var(--v-theme-surface, 255, 255, 255)) calc($close-action-join-radius + 0.5px)
				);
			content: '';
		}
	}

	&:has(.sy-date-picker-menu__close-btn:focus-visible),
	&--close-button-visible {
		.sy-date-picker-menu__content {
			border-bottom-right-radius: 0 !important;
		}

		.sy-date-picker-menu__close-action {
			opacity: 1;
			pointer-events: auto;
		}
	}
}

@media (prefers-reduced-motion: reduce) {
	.sy-date-picker-menu__close-action {
		transition: none;
	}
}

.sy-date-picker-menu__close-btn {
	display: flex;
	align-items: center;
	gap: 6px;
	padding: 4px 10px;
	border: 0;
	border-radius: 999px;
	background-color: rgb(var(--v-theme-surface, 255, 255, 255));
	color: rgb(var(--v-theme-primary, 12, 65, 154));
	font-weight: 600;
	cursor: pointer;
	text-align: center;

	&:focus-visible {
		outline: none;
		box-shadow:
			inset 0 0 0 2px rgb(var(--v-theme-surface, 255, 255, 255)),
			0 0 0 2px rgb(var(--v-theme-primary, 12, 65, 154));
	}
}

</style>
