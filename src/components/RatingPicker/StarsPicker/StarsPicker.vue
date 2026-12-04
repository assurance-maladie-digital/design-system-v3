<script lang="ts" setup>
	import { ref, type PropType, toRef, computed, useId } from 'vue'
	import { RatingEnum, useRating } from '../Rating'
	import { mdiStarOutline, mdiStar } from '@mdi/js'
	import SyIcon from '@/components/Customs/SyIcon/SyIcon.vue'
	import { locales as defaultLocales } from '../locales'
	import { useRatingFocus } from '../useRatingFocus'
	import { useLocales } from '@/composables/useLocales'
	import type { DeepPartial } from '@/utils/locales/mergeLocales'

	const props = defineProps({
		label: {
			type: String as PropType<string | null>,
			default: RatingEnum.STARS,
		},
		length: {
			type: Number,
			default: 5,
		},
		readonly: {
			type: Boolean,
			default: false,
		},
		modelValue: {
			type: Number,
			default: -1,
		},
		lockAfterSelection: {
			type: Boolean,
			default: true,
		},
		locales: {
			type: Object as PropType<DeepPartial<typeof defaultLocales>>,
			default: () => ({}),
		},
	})

	const locales = useLocales(defaultLocales, () => props.locales)

	const emit = defineEmits(['update:modelValue'])
	const { internalValue, hasAnswered, emitInputEvent } = useRating(props, emit)

	const starOutlineIcon = mdiStarOutline
	const starIcon = mdiStar
	const hoverIndex = ref<number | null>(-1)

	const id = useId()
	const starsPickerDescriptionId = `stars-picker-description-${id}`

	const ratingElements = ref<HTMLElement[]>([])

	function isActive(index: number): boolean {
		return internalValue.value === index
	}

	function isFilled(index: number): boolean {
		const isHovered = hoverIndex.value !== null && hoverIndex.value >= index && !props.readonly
		const isActive = internalValue.value >= index
		return (isHovered && !hasAnswered.value) || isActive
	}

	const {
		selectAndFocus,
		focusNextElement,
		focusPrevElement,
		focus,
		activeElementIndex,
	} = useRatingFocus({
		length: toRef(props, 'length'),
		modelValue: internalValue,
		selectValue: emitInputEvent,
		ratingElements: ratingElements,
		wrap: true,
		selectOnArrow: () => !props.lockAfterSelection && !props.readonly,
	})

	defineExpose({
		focus,
	})

	const readonly = computed(() => {
		return props.readonly || (props.lockAfterSelection && hasAnswered.value)
	})

	const shouldDisplayLockingState = computed(() => {
		return props.lockAfterSelection && !props.readonly
	})
</script>

<template>
	<fieldset class="sy-stars-picker">
		<legend class="text-h6 mb-6">
			<slot name="label">
				{{ props.label }}
			</slot>
		</legend>

		<div
			role="radiogroup"
			:aria-describedby="shouldDisplayLockingState ? starsPickerDescriptionId : undefined"
			class="d-flex max-width-none mx-n1 mx-sm-n2 mb-6"
		>
			<div
				v-for="index in props.length"
				:key="index"
				ref="ratingElements"
				class="sy-stars-picker__item d-flex align-center justify-center"
				role="radio"
				:tabindex="activeElementIndex + 1 === index ? '0' : '-1'"
				:aria-disabled="readonly ? 'true' : undefined"
				:aria-checked="isActive(index) ? 'true' : 'false'"
				@mouseover="hoverIndex = index"
				@focus="hoverIndex = index"
				@mouseleave="hoverIndex = -1"
				@blur="hoverIndex = -1"
				@click="selectAndFocus(index - 1)"
				@keydown.enter.prevent="selectAndFocus(index - 1)"
				@keydown.space.prevent="selectAndFocus(index - 1)"
				@keydown.right.prevent="focusNextElement(index - 1)"
				@keydown.left.prevent="focusPrevElement(index - 1)"
				@keydown.up.prevent="focusPrevElement(index - 1)"
				@keydown.down.prevent="focusNextElement(index - 1)"
			>
				<span class="d-sr-only">{{ locales.etoiles(index) }}</span>
				<SyIcon
					:icon="isFilled(index) ? starIcon : starOutlineIcon"
					:class="
						isFilled(index)
							? 'text-primary'
							: 'text-lighten'
					"
					size="36px"
					class="py-0 px-2"
					decorative
				/>
			</div>
		</div>
		<p
			v-if="shouldDisplayLockingState"
			:id="starsPickerDescriptionId"
			class="locking-state text-caption"
			:class="{'d-sr-only': internalValue !== -1}"
		>
			{{ internalValue === -1 ? locales.toValidate : locales.validated }}
		</p>
	</fieldset>
</template>

<style lang="scss" scoped>
.sy-stars-picker {
	border: 0;
}

.sy-stars-picker__item:not([disabled]) {
	cursor: pointer;
}

.sy-stars-picker__item .v-icon {
	width: 52px !important;
	height: 36px !important;

	&--disabled.text-primary {
		color: rgb(var(--v-theme-primary)) !important;
	}

	&.text-lighten {
		color: rgb(var(--v-theme-primary)) !important;
	}

	&--disabled.text-lighten {
		color: rgb(var(--v-theme-primary), 0.4) !important;
	}
}

.sy-stars-picker__item:focus-visible {
	outline: none;
	box-shadow: inset 0 0 0 2px rgb(var(--v-theme-primary));
	border-radius: var(--radius-md);
}

.locking-state {
	font-style: italic;
	color: rgb(var(--v-theme-grey-base));
}

</style>
