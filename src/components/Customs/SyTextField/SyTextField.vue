<script lang="ts" setup>
	// Prevent display-asterisk from being passed to the DOM
	defineOptions({
		inheritAttrs: false,
	})
	import {
		mdiAlertOutline,
		mdiCheck,
		mdiInformationOutline,
		mdiClose,
		mdiAlertCircle,
		mdiCalendar,
		mdiChevronUp,
		mdiChevronDown,
	} from '@mdi/js'
	import { computed, onMounted, readonly as readonlyState, ref, watch, nextTick, useAttrs, useId, type ComponentPublicInstance, toRef } from 'vue'
	import type { IconType } from '@/types/vuetifyTypes'
	import SyIcon from '@/components/Customs/SyIcon/SyIcon.vue'
	import { validationPropsDefaults } from '@/composables/unifyValidation/useValidation'
	import { useSyTextFieldValidation } from './useSyTextFieldValidation'
	import { useNumberField } from './useNumberField'
	import { locales as defaultLocales } from './locales'
	import { useLocales } from '@/composables/useLocales'
	import type { SyTextFieldProps } from './types'
	import FieldState from './FieldState.vue'

	const props = withDefaults(
		defineProps<SyTextFieldProps>(),
		{
			modelValue: undefined,
			prependIcon: undefined,
			appendIcon: undefined,
			appendInnerIcon: undefined,
			prependInnerIcon: undefined,
			prependTooltip: undefined,
			appendTooltip: undefined,
			tooltipLocation: 'top',
			variantStyle: 'outlined',
			color: 'primary',
			label: '',
			isClearable: false,
			isActive: false,
			baseColor: undefined,
			bgColor: 'white',
			readonlyAppearance: true,
			centerAffix: undefined,
			counter: false,
			counterValue: undefined,
			density: 'default',
			isDirty: false,
			isFlat: false,
			isFocused: false,
			hideDetails: false,
			areSpinButtonsHidden: false,
			hint: undefined,
			id: undefined,
			loading: false,
			maxWidth: undefined,
			messages: undefined,
			minWidth: undefined,
			name: undefined,
			displayPersistentClear: false,
			displayPersistentCounter: false,
			displayPersistentHint: false,
			displayPersistentPlaceholder: false,
			placeholder: undefined,
			prefix: undefined,
			isReversed: false,
			role: undefined,
			rounded: undefined,
			isOnSingleLine: false,
			suffix: undefined,
			theme: undefined,
			isTiled: false,
			type: 'text',
			width: undefined,
			displayAsterisk: false,
			noIcon: false,
			disableClickButton: true,
			allowIconButtonWhenReadonly: false,
			autocomplete: 'off',
			helpText: '',
			maxlength: undefined,
			title: undefined,
			locales: () => ({}),
			...validationPropsDefaults,
		},
	)

	const locales = useLocales(defaultLocales, () => props.locales)

	const ICONS: Record<NonNullable<IconType>, string> = {
		info: mdiInformationOutline,
		success: mdiCheck,
		warning: mdiAlertOutline,
		error: mdiAlertCircle,
		close: mdiClose,
		calendar: mdiCalendar,
	}

	const ICON_ACTION_LABELS: Record<NonNullable<IconType>, (label?: string) => string> = {
		calendar: label => locales.value.openCalendar(label),
		info: label => locales.value.moreInfo(label),
		success: label => locales.value.successIcon(label),
		warning: label => locales.value.warningIcon(label),
		error: label => locales.value.errorIcon(label),
		close: label => locales.value.closeField(label),
	}

	// Un activateur peut interdire la frappe sans être en consultation.
	const showReadonlyAppearance = computed(() =>
		props.readonly && props.readonlyAppearance && !props.disabled,
	)
	const isReadonlySurface = computed(() =>
		showReadonlyAppearance.value && props.bgColor === 'white',
	)
	const fieldBackgroundColor = computed(() =>
		isReadonlySurface.value ? 'rgb(var(--v-theme-surface-bright))' : props.bgColor,
	)

	const emit = defineEmits([
		'update:modelValue',
		'input',
		'keydown',
		'clear',
		'prepend-icon-click',
		'append-icon-click',
		'focus',
		'blur',
	])

	const attrs = useAttrs()

	const lastEmittedModelValue = ref(props.modelValue)

	const model = computed({
		get() {
			return props.modelValue
		},
		set(value) {
			const sanitizedValue = sanitizeTypedValue(value)
			emit('update:modelValue', sanitizedValue)
			lastEmittedModelValue.value = sanitizedValue
		},
	})

	// Logique propre au mode number (rendu en type=text, sanitization, incrément ↑/↓ + boutons).
	const {
		isNumberField,
		nativeInputType,
		sanitizeNumberValue,
		isAllowedNumberCharacter,
		hasDisallowedNumberCharacter,
		stepValue,
		handleStepKeydown,
	} = useNumberField({
		type: toRef(props, 'type'),
		disabled: toRef(props, 'disabled'),
		readonly: toRef(props, 'readonly'),
		model,
		attrs,
	})

	// Filtrage des caractères du mode "tel" (analogue au mode number géré par useNumberField).
	const TEL_ALLOWED_CHARACTERS_PATTERN = /[^0-9+().\-\s]/g
	const TEL_ALLOWED_SINGLE_CHARACTER_PATTERN = /^[0-9+().\-\s]$/

	const sanitizeTelValue = (value: string | number | null | undefined | string[]) => {
		if (props.type !== 'tel' || typeof value !== 'string') {
			return value
		}

		return value.replace(TEL_ALLOWED_CHARACTERS_PATTERN, '')
	}

	const sanitizeTypedValue = (value: string | number | null | undefined | string[]) => {
		if (Array.isArray(value)) return value
		return sanitizeTelValue(sanitizeNumberValue(value))
	}

	const focused = ref(false)
	const { validate, errors, warnings, successes, hasError, hasWarning, hasSuccess, iconColor, state, hasMessages, clearValidation } = useSyTextFieldValidation({
		modelValue: model,
		readonly: toRef(props, 'readonly'),
		disabled: toRef(props, 'disabled'),
		required: toRef(props, 'required'),
		isValidateOnBlur: toRef(props, 'isValidateOnBlur'),
		showSuccessMessages: toRef(props, 'showSuccessMessages'),
		disableErrorHandling: toRef(props, 'disableErrorHandling'),
		useVuetifyValidation: toRef(props, 'useVuetifyValidation'),
		label: toRef(props, 'label'),
		rules: toRef(props, 'rules'),
		customRules: toRef(props, 'customRules'),
		customWarningRules: toRef(props, 'customWarningRules'),
		customSuccessRules: toRef(props, 'customSuccessRules'),
		errorMessages: toRef(props, 'errorMessages'),
		warningMessages: toRef(props, 'warningMessages'),
		successMessages: toRef(props, 'successMessages'),
		hasErrorProp: toRef(props, 'hasError'),
		hasWarningProp: toRef(props, 'hasWarning'),
		hasSuccessProp: toRef(props, 'hasSuccess'),
		maxErrors: toRef(props, 'maxErrors'),
		validateOn: toRef(props, 'validateOn'),
		focused,
		locales,
	})

	const forwardedAttrs = computed(() => {
		const filteredAttrs = Object.fromEntries(
			Object.entries(attrs).filter(([key]) => key !== 'display-asterisk' && key !== 'direction'),
		) as Record<string, unknown>

		// aria-controls coming from menu activators is invalid on the input itself; drop it
		if ('aria-controls' in filteredAttrs) {
			delete filteredAttrs['aria-controls']
		}

		return filteredAttrs
	})

	const showClear = computed(() => {
		if (!props.isClearable) return false
		if (props.disabled || (props.readonly && !props.allowIconButtonWhenReadonly)) return false
		return model.value !== undefined && model.value !== null && String(model.value) !== '' && String(model.value) !== '__/__/____'
	})

	const clearField = () => {
		model.value = ''
	}

	const isIconButtonDisabled = computed(() => (
		props.disabled || (props.readonly && !props.allowIconButtonWhenReadonly)
	))

	watch(model, (newValue) => {
		if (props.isClearable && newValue === '') {
			emit('clear')
		}
	})

	const isTextFieldEventTarget = (target: EventTarget | null): target is HTMLInputElement | HTMLTextAreaElement =>
		target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement

	const handlePrependIconClick = (event: MouseEvent) => {
		if (isIconButtonDisabled.value) return
		emit('prepend-icon-click', event)
	}

	const handleAppendIconClick = (event: MouseEvent) => {
		if (isIconButtonDisabled.value) return
		emit('append-icon-click', event)
	}

	const handleFocusEvent = (event: FocusEvent) => {
		if (!isTextFieldEventTarget(event.target)) return

		focused.value = true
		emit('focus', event)
	}

	const handleBlurEvent = (event: FocusEvent) => {
		if (!isTextFieldEventTarget(event.target)) return

		focused.value = false
		emit('blur', event)
	}

	const handleInput = (event: Event) => {
		if (props.type === 'number' || props.type === 'tel') {
			const target = event.target as HTMLInputElement | null

			if (target) {
				const sanitizedValue = sanitizeTypedValue(target.value)
				if (typeof sanitizedValue === 'string' && target.value !== sanitizedValue) {
					target.value = sanitizedValue
				}
			}
		}

		emit('input', event)
	}

	const handleBeforeInput = (event: InputEvent) => {
		if (props.type !== 'number' && props.type !== 'tel') {
			return
		}

		if (!event.data) {
			return
		}

		if (event.inputType === 'insertFromPaste') {
			return
		}

		const hasDisallowed = props.type === 'number'
			? hasDisallowedNumberCharacter(event.data)
			: event.data.replace(TEL_ALLOWED_CHARACTERS_PATTERN, '') !== event.data

		if (hasDisallowed) {
			event.preventDefault()
		}
	}

	const handleKeydown = (event: KeyboardEvent) => {
		if (!isTextFieldEventTarget(event.target)) return

		if ((props.type === 'number' || props.type === 'tel') && !event.ctrlKey && !event.metaKey && !event.altKey) {
			const allowedNonCharacterKeys = [
				'Backspace',
				'Delete',
				'Tab',
				'Escape',
				'Enter',
				'ArrowLeft',
				'ArrowRight',
				'ArrowUp',
				'ArrowDown',
				'Home',
				'End',
			]
			const isAllowedCharacter = props.type === 'number'
				? isAllowedNumberCharacter(event.key)
				: TEL_ALLOWED_SINGLE_CHARACTER_PATTERN.test(event.key)

			if (!allowedNonCharacterKeys.includes(event.key) && event.key?.length === 1 && !isAllowedCharacter) {
				event.preventDefault()
			}
		}

		// type=number est rendu en type=text : l'incrément clavier ↑/↓ est délégué au composable.
		handleStepKeydown(event)

		emit('keydown', event)
	}

	const isShouldDisplayAsterisk = computed(() => {
		return props.displayAsterisk && props.required
	})

	const labelWithAsterisk = computed(() => {
		return isShouldDisplayAsterisk.value ? `${props.label} *` : props.label
	})

	// Détermine si le helpText doit être affiché dans le composant VTextField ou en dessous
	const showHelpTextAsMessage = computed(() => {
		return props.helpText && !hasMessages.value
	})

	const showHelpTextBelow = computed(() => {
		// Afficher en dessous si il y a des messages d'erreur ET hideDetails n'est pas activé
		return props.helpText && hasMessages.value && !props.hideDetails
	})

	// Use title prop if provided, otherwise fall back to accessible label
	const titleValue = computed(() => {
		// If title is explicitly false, don't show any title
		if (props.title === false) return undefined
		// Otherwise use title if provided, or accessibleLabel as fallback
		return props.title || accessibleLabel.value
	})
	const accessibleLabel = computed(() => {
		let label = labelWithAsterisk.value

		// Add prefix content if provided
		if (props.prefix) {
			label += ` ${props.prefix}`
		}

		// Add suffix content if provided
		if (props.suffix) {
			label += ` ${props.suffix}`
		}

		return label
	})

	const dividerProps = {
		thickness: 2,
		length: '25px',
		color: 'primary',
		opacity: '1',
	}

	const syTextFieldRef = ref<ComponentPublicInstance | null>(null)

	// Le helpText affiché sous le champ (quand des messages occupent la zone de messages)
	// reste associé au champ via aria-describedby, comme lorsqu'il est affiché en hint.
	const helpTextId = `sy-text-field-help-${useId()}`

	const syncHelpTextDescribedby = () => {
		const inputElement = syTextFieldRef.value?.$el?.querySelector('input')
		if (!inputElement) return
		const ids = (inputElement.getAttribute('aria-describedby') ?? '')
			.split(' ')
			.filter((id: string) => id.trim() && id !== helpTextId)
		if (showHelpTextBelow.value) {
			ids.push(helpTextId)
		}
		if (ids.length > 0) {
			inputElement.setAttribute('aria-describedby', ids.join(' '))
		}
		else {
			inputElement.removeAttribute('aria-describedby')
		}
	}

	watch(showHelpTextBelow, syncHelpTextDescribedby, { flush: 'post' })

	onMounted(() => {
		nextTick(() => {
			const removeSvgRole = () => {
				const svgElements = syTextFieldRef.value?.$el?.querySelectorAll('svg[role="img"]')
				if (svgElements) {
					svgElements.forEach((svg) => {
						svg.removeAttribute('role')
					})
				}
			}

			const setAriaHidden = (selector: string) => {
				const element = syTextFieldRef.value?.$el?.querySelector(`${selector} span`)
				if (element) {
					element.setAttribute('aria-hidden', 'true')
				}
			}

			const addSrOnlySpan = (selector: string) => {
				const element = syTextFieldRef.value?.$el?.querySelector(selector)
				if (element && element.textContent) {
					const srSpan = document.createElement('span')
					srSpan.className = 'd-sr-only'
					srSpan.textContent = element.textContent
					element.appendChild(srSpan)
				}
			}

			const removeInputSizeAttr = () => {
				const inputElement = syTextFieldRef.value?.$el?.querySelector('input[size]')
				if (inputElement) {
					inputElement.removeAttribute('size')
				}
			}

			removeSvgRole()
			removeInputSizeAttr()
			setAriaHidden('.v-text-field__prefix')
			setAriaHidden('.v-text-field__suffix')
			addSrOnlySpan('.v-text-field__prefix')
			addSrOnlySpan('.v-text-field__suffix')

			// RGAA compliance: Associate error messages with input via aria-describedby
			const setupAriaDescribedby = () => {
				const inputElement = syTextFieldRef.value?.$el?.querySelector('input')
				const messagesContainer = syTextFieldRef.value?.$el?.querySelector('.v-messages')
				const detailsContainer = syTextFieldRef.value?.$el?.querySelector('.v-input__details')

				if (inputElement && messagesContainer) {
					// Create unique ID for messages container only
					const messagesId = `${inputElement.id || 'input'}-messages`
					messagesContainer.id = messagesId

					// Get existing aria-describedby value and combine with messages ID (avoid duplicates)
					const existingDescribedby = inputElement.getAttribute('aria-describedby')
					const existingIds = existingDescribedby ? existingDescribedby.split(' ').filter(id => id.trim()) : []

					// Only add messagesId if it's not already present
					if (!existingIds.includes(messagesId)) {
						existingIds.push(messagesId)
					}

					const describedbyIds = existingIds.join(' ').trim()

					// Associate input with messages via aria-describedby (preserve existing IDs)
					if (describedbyIds) {
						inputElement.setAttribute('aria-describedby', describedbyIds)
					}
					else {
						inputElement.removeAttribute('aria-describedby')
					}

					// Remove problematic ARIA attributes from details container (parent)
					if (detailsContainer) {
						// Remove any existing ID to avoid duplicates
						if (detailsContainer.id === messagesId) {
							detailsContainer.removeAttribute('id')
						}
						detailsContainer.removeAttribute('role')
						detailsContainer.removeAttribute('aria-live')
						detailsContainer.removeAttribute('aria-atomic')
					}

					// Also remove from messages container itself
					messagesContainer.removeAttribute('role')
					messagesContainer.removeAttribute('aria-live')
					messagesContainer.removeAttribute('aria-atomic')
				}
				else if (inputElement) {
					// No messages container, but preserve existing aria-describedby values
					const existingDescribedby = inputElement.getAttribute('aria-describedby')
					const messagesId = `${inputElement.id || 'input'}-messages`

					if (existingDescribedby) {
						// Remove only the messages ID if it exists, keep other IDs
						const describedbyIds = existingDescribedby
							.split(' ')
							.filter(id => id.trim() && id !== messagesId)
							.join(' ')
							.trim()

						if (describedbyIds) {
							inputElement.setAttribute('aria-describedby', describedbyIds)
						}
						else {
							inputElement.removeAttribute('aria-describedby')
						}
					}
				}
			}

			setupAriaDescribedby()
			syncHelpTextDescribedby()
		})

		// Watch for error state changes to update aria-describedby dynamically
		watch([hasError, errors], () => {
			nextTick(() => {
				const inputElement = syTextFieldRef.value?.$el?.querySelector('input')
				const messagesContainer = syTextFieldRef.value?.$el?.querySelector('.v-messages')
				const detailsContainer = syTextFieldRef.value?.$el?.querySelector('.v-input__details')

				if (inputElement && messagesContainer) {
					// Create unique ID for messages container only
					const messagesId = `${inputElement.id || 'input'}-messages`
					messagesContainer.id = messagesId

					// Get existing aria-describedby value and combine with messages ID (avoid duplicates)
					const existingDescribedby = inputElement.getAttribute('aria-describedby')
					const existingIds = existingDescribedby ? existingDescribedby.split(' ').filter(id => id.trim()) : []

					// Only add messagesId if it's not already present
					if (!existingIds.includes(messagesId)) {
						existingIds.push(messagesId)
					}

					const describedbyIds = existingIds.join(' ').trim()

					// Associate input with messages via aria-describedby (preserve existing IDs)
					if (describedbyIds) {
						inputElement.setAttribute('aria-describedby', describedbyIds)
					}
					else {
						inputElement.removeAttribute('aria-describedby')
					}

					// Remove problematic ARIA attributes from details container (parent)
					if (detailsContainer) {
						// Remove any existing ID to avoid duplicates
						if (detailsContainer.id === messagesId) {
							detailsContainer.removeAttribute('id')
						}
						detailsContainer.removeAttribute('role')
						detailsContainer.removeAttribute('aria-live')
						detailsContainer.removeAttribute('aria-atomic')
					}

					// Also remove from messages container itself
					messagesContainer.removeAttribute('role')
					messagesContainer.removeAttribute('aria-live')
					messagesContainer.removeAttribute('aria-atomic')
				}
				else if (inputElement) {
					// No messages container, but preserve existing aria-describedby values
					const existingDescribedby = inputElement.getAttribute('aria-describedby')
					const messagesId = `${inputElement.id || 'input'}-messages`

					if (existingDescribedby) {
						// Remove only the messages ID if it exists, keep other IDs
						const describedbyIds = existingDescribedby
							.split(' ')
							.filter(id => id.trim() && id !== messagesId)
							.join(' ')
							.trim()

						if (describedbyIds) {
							inputElement.setAttribute('aria-describedby', describedbyIds)
							// si erreur ajouter erreur dans aria-describedby
							if (hasError.value) {
								inputElement.setAttribute('aria-describedby', `${describedbyIds} ${messagesId}`)
							}
						}
						else {
							inputElement.removeAttribute('aria-describedby')
						}
					}
				}
			})
		})
	})

	defineExpose({
		validateOnSubmit: validate,
		clearField,
		clearValidation,
		errors: readonlyState(errors),
		warnings: readonlyState(warnings),
		successes: readonlyState(successes),
		hasError: readonlyState(hasError),
		hasWarning: readonlyState(hasWarning),
		hasSuccess: readonlyState(hasSuccess),
	})
</script>

<template>
	<div
		class="sy-textfield-container"
		:class="{
			'sy-textfield-readonly': isReadonlySurface,
			'sy-textfield-readonly-custom-bg': showReadonlyAppearance && !isReadonlySurface,
		}"
	>
		<VTextField
			:id="props.id"
			ref="syTextFieldRef"
			v-model="model"
			:autocomplete="props.autocomplete"
			:active="props.isActive"
			:title="titleValue"
			:aria-label="accessibleLabel"
			:aria-invalid="hasError ? 'true' : undefined"
			:aria-required="props.required ? 'true' : undefined"
			:base-color="props.baseColor"
			:bg-color="fieldBackgroundColor"
			:center-affix="props.centerAffix"
			:color="props.color"
			:counter="props.counter"
			:counter-value="props.counterValue"
			:density="props.density"
			:dirty="props.isDirty"
			:disabled="props.disabled"
			:error="hasError"
			:error-messages="errors"
			:flat="props.isFlat"
			:focused="props.isFocused"
			:hide-details="props.hideDetails"
			:hint="showHelpTextAsMessage ? props.helpText : props.hint"
			:label="labelWithAsterisk"
			:loading="props.loading"
			:maxlength="props.maxlength"
			:max-errors="props.maxErrors"
			:max-width="props.maxWidth"
			:messages="hasError ? errors : (hasWarning ? warnings : (hasSuccess ? (props.showSuccessMessages ? successes : []) : messages))"
			:min-width="props.minWidth"
			:name="props.name"
			:persistent-clear="props.displayPersistentClear"
			:persistent-counter="props.displayPersistentCounter"
			:persistent-hint="!!showHelpTextAsMessage || props.displayPersistentHint"
			:persistent-placeholder="props.displayPersistentPlaceholder"
			:placeholder="props.placeholder"
			:prefix="props.prefix"
			:readonly="props.readonly"
			:reverse="props.isReversed"
			:role="props.role"
			:rounded="props.rounded"
			:single-line="props.isOnSingleLine"
			:suffix="props.suffix"
			:theme="props.theme"
			:tile="props.isTiled"
			:type="nativeInputType"
			:inputmode="isNumberField ? 'decimal' : (props.type === 'tel' ? 'tel' : undefined)"
			:variant="props.variantStyle"
			:width="props.width"
			v-bind="forwardedAttrs"
			:class="{
				'error-field': hasError,
				'warning-field': hasWarning,
				'success-field': hasSuccess,
				'basic-field': !hasError && !hasWarning && !hasSuccess,
				'help-text-as-hint': showHelpTextAsMessage,
				'has-help-text-below': showHelpTextBelow,
			}"
			@focus="handleFocusEvent"
			@blur="handleBlurEvent"
			@beforeinput="handleBeforeInput"
			@input="handleInput"
			@keydown="handleKeydown"
		>
			<!-- Prepend -->
			<template
				v-if="props.prependIcon || props.prependTooltip || $slots['prepend']"
				#prepend
			>
				<slot name="prepend">
					<template v-if="props.prependTooltip">
						<VTooltip
							:text="props.prependTooltip"
							:location="props.tooltipLocation"
						>
							<template #activator="{ props: tooltipProps }">
								<SyIcon
									v-bind="tooltipProps"
									class="sy-text-field__tooltip-icon"
									:label="props.label ? `${props.label} - info` : 'Info'"
									color="primary"
									:icon="ICONS.info"
									role="button"
									:decorative="false"
								/>
							</template>
						</VTooltip>
					</template>
					<SyIcon
						v-else-if="props.prependIcon && !props.noIcon && disableClickButton"
						:color="iconColor"
						:icon="ICONS[props.prependIcon]"
						role="presentation"
						class="cursor-default"
						:decorative="true"
					/>
					<button
						v-else-if="props.prependIcon && !props.noIcon"
						type="button"
						class="sy-text-field__icon-button"
						:disabled="isIconButtonDisabled"
						:aria-disabled="isIconButtonDisabled ? 'true' : undefined"
						:aria-label="ICON_ACTION_LABELS[props.prependIcon](props.label)"
						:title="ICON_ACTION_LABELS[props.prependIcon](props.label)"
						@mousedown.prevent.stop
						@click.stop="handlePrependIconClick"
					>
						<SyIcon
							:color="iconColor"
							:icon="ICONS[props.prependIcon]"
							role="presentation"
							:decorative="true"
						/>
					</button>
				</slot>
			</template>

			<!-- Append -->
			<template
				v-if="props.appendIcon || props.appendTooltip || $slots['append']"
				#append
			>
				<slot name="append">
					<template v-if="props.appendTooltip">
						<VTooltip
							:text="props.appendTooltip"
							:location="props.tooltipLocation"
						>
							<template #activator="{ props: tooltipProps }">
								<SyIcon
									v-bind="tooltipProps"
									class="sy-text-field__tooltip-icon"
									:label="props.label ? `${props.label} - info` : 'Info'"
									color="primary"
									:icon="ICONS.info"
									role="button"
									:decorative="false"
								/>
							</template>
						</VTooltip>
					</template>
					<SyIcon
						v-else-if="props.appendIcon && !props.noIcon && disableClickButton"
						:color="iconColor"
						:icon="ICONS[props.appendIcon]"
						role="presentation"
						class="cursor-default"
						:decorative="true"
					/>
					<button
						v-else-if="props.appendIcon && !props.noIcon"
						type="button"
						class="sy-text-field__icon-button"
						:disabled="isIconButtonDisabled"
						:aria-disabled="isIconButtonDisabled ? 'true' : undefined"
						:aria-label="ICON_ACTION_LABELS[props.appendIcon](props.label)"
						:title="ICON_ACTION_LABELS[props.appendIcon](props.label)"
						@mousedown.prevent.stop
						@click.stop="handleAppendIconClick"
					>
						<SyIcon
							:color="iconColor"
							:icon="ICONS[props.appendIcon]"
							role="presentation"
							:decorative="true"
						/>
					</button>
				</slot>
			</template>

			<!-- Default slot passthrough: renders inside v-field__input (flex-wrap container) -->
			<template
				v-if="$slots.default"
				#default
			>
				<slot />
			</template>

			<!-- Prepend inner -->
			<template #prepend-inner>
				<slot name="prepend-inner">
					<SyIcon
						v-if="props.prependInnerIcon && !props.noIcon"
						:icon="ICONS[props.prependInnerIcon]"
						:decorative="true"
					/>
					<VDivider
						v-if="props.showDivider"
						class="mt-4 pa-1"
						v-bind="dividerProps"
						vertical
					/>
				</slot>
			</template>

			<!-- Append inner -->
			<template #append-inner>
				<slot name="append-inner">
					<!-- Keyboard-focusable clear button -->
					<VBtn
						v-if="showClear"
						class="v-btn v-btn--density-compact mr-1 sy-text-field__clear"
						:aria-label="locales.clear(props.label)"
						:title="props.label ? `Vider ${props.label}` : 'Vider'"
						:icon="mdiClose"
						variant="text"
						:ripple="false"
						@click.stop="clearField"
						@keydown.enter.stop
						@keydown.space.stop
					/>
					<FieldState
						v-if="!props.appendInnerIcon"
						:state="state"
					/>
					<SyIcon
						v-if="props.appendInnerIcon && !props.noIcon"
						:color="iconColor"
						:icon="ICONS[props.appendInnerIcon]"
						:decorative="true"
					/>
					<!-- Boutons d'incrément custom (remplacent le spinner natif, perdu en type=text) -->
					<div
						v-if="isNumberField && !props.areSpinButtonsHidden && !props.disabled && !props.readonly"
						class="sy-text-field__spinner"
					>
						<button
							type="button"
							tabindex="-1"
							class="sy-text-field__spinner-btn"
							:aria-label="locales.increment(props.label)"
							@click.stop="stepValue(1)"
						>
							<SyIcon
								:icon="mdiChevronUp"
								:decorative="true"
							/>
						</button>
						<button
							type="button"
							tabindex="-1"
							class="sy-text-field__spinner-btn"
							:aria-label="locales.decrement(props.label)"
							@click.stop="stepValue(-1)"
						>
							<SyIcon
								:icon="mdiChevronDown"
								:decorative="true"
							/>
						</button>
					</div>
				</slot>
			</template>

			<template #details>
				<slot name="details" />
				<!-- Zone de détails de Vuetify : le texte d'aide s'aligne sous le champ, comme les messages. -->
				<div
					v-if="showHelpTextBelow"
					:id="helpTextId"
					class="help-text-below mt-1"
				>
					{{ props.helpText }}
				</div>
			</template>

			<template #loader="{ color: loaderColor, isActive: loaderActive }">
				<VProgressLinear
					v-if="loaderActive"
					indeterminate
					rounded
					:color="loaderColor"
					:aria-label="locales.loading(props.label)"
				/>
			</template>
		</VTextField>
	</div>
</template>

<style lang="scss" scoped>
.sy-textfield-container {
	display: flex;
	flex-direction: column;
	width: 100%;
}

:deep(.v-icon) {
	opacity: 1 !important;
}

.warning-field {
	:deep(.v-icon__svg) {
		fill: rgb(var(--v-theme-on-warning-variant)) !important;
	}

	:deep(.v-label.v-field-label) {
		color: rgb(var(--v-theme-on-warning-variant)) !important;
	}

	:deep(.v-field) {
		color: rgb(var(--v-theme-on-warning-variant)) !important;

		--v-medium-emphasis-opacity: 1;

		.v-field__outline {
			--v-field-border-opacity: 1;

			color: rgb(var(--v-theme-on-warning-variant)) !important;
		}
	}

	:deep(.v-messages) {
		opacity: 1 !important;

		.v-messages__message {
			color: rgb(var(--v-theme-on-warning-variant)) !important;
		}
	}
}

/* stylelint-disable-next-line selector-class-pattern */
.text-icon-base {
	:deep(.v-icon__svg) {
		fill: rgb(var(--v-theme-primary)) !important;
	}
}

.error-field {
	:deep(.v-icon__svg) {
		fill: rgb(var(--v-theme-error)) !important;
	}

	:deep(.v-field) {
		color: rgb(var(--v-theme-error)) !important;

		--v-medium-emphasis-opacity: 1;

		.v-field__outline {
			--v-field-border-opacity: 1;

			color: rgb(var(--v-theme-error)) !important;
		}
	}

	:deep(.v-messages) {
		opacity: 1 !important;

		.v-messages__message {
			color: rgb(var(--v-theme-error)) !important;
		}
	}
}

.success-field {
	:deep(.v-icon__svg) {
		fill: rgb(var(--v-theme-on-success-variant)) !important;
	}

	:deep(.v-label.v-field-label) {
		color: rgb(var(--v-theme-border-success)) !important;
	}

	:deep(.v-field) {
		color: rgb(var(--v-theme-on-success-variant)) !important;

		--v-medium-emphasis-opacity: 1;

		.v-field__outline {
			--v-field-border-opacity: 1;

			color: rgb(var(--v-theme-on-success-variant)) !important;
		}
	}

	:deep(.v-messages) {
		opacity: 1 !important;

		.v-messages__message {
			color: rgb(var(--v-theme-on-success-variant)) !important;
		}
	}
}

.basic-field {
	:deep(.v-field:not(.v-field--disabled) .v-field-label--floating),
	:deep(.v-field:not(.v-field--disabled) .v-text-field__prefix),
	:deep(.v-field:not(.v-field--disabled) .v-text-field__suffix) {
		--v-medium-emphasis-opacity: 1;
	}

	:deep(.v-icon:not(.sy-text-field__tooltip-icon) .v-icon__svg) {
		fill: rgb(var(--v-theme-on-surface));
	}

	:deep(.v-field--focused .v-field__outline) {
		color: rgb(var(--v-theme-primary)) !important;
		opacity: 1 !important;
	}

	:deep(.v-input__prepend .v-icon:focus-visible),
	:deep(.v-input__append .v-icon:focus-visible) {
		outline: 2px solid rgb(var(--v-theme-primary));
		outline-offset: 2px;
	}
}

:deep(.sy-text-field__clear .v-icon__svg) {
	fill: rgb(var(--v-theme-on-surface)) !important;
}

.sy-text-field__spinner {
	display: flex;
	flex-direction: column;
	align-self: center;
	margin-left: 2px;
}

.sy-text-field__spinner-btn {
	display: flex;
	align-items: center;
	justify-content: center;
	width: 20px;
	height: 13px;
	padding: 0;
	border: none;
	background: transparent;
	color: rgb(var(--v-theme-on-surface));
	cursor: pointer;
}

.sy-text-field__spinner-btn:hover {
	color: rgb(var(--v-theme-primary));
}

.sy-text-field__spinner-btn :deep(.v-icon) {
	width: 18px;
	height: 18px;
	font-size: 18px;
}

.sy-text-field__clear {
	transition: none !important;
}

.sy-text-field__icon-button {
	display: inline-flex;
	align-items: center;
	justify-content: center;
	padding: 0;
	border: 0;
	background: transparent;
	color: inherit;
	cursor: pointer;
}

.sy-text-field__clear:hover :deep(.v-btn__overlay) {
	opacity: 0 !important;
}

:deep(.v-field__clearable),
:deep(.v-field__clearable *) {
	transition: none !important;
}

// Quand le helpText occupe la position du message (état neutre ou succès sans message texte),
// il conserve sa couleur neutre quel que soit l'état du champ (ne prend pas le vert de succès).
.help-text-as-hint {
	:deep(.v-messages) {
		opacity: 1 !important;

		.v-messages__message {
			color: rgb(var(--v-theme-on-surface)) !important;
			opacity: var(--v-medium-emphasis-opacity) !important;
		}
	}

	&.v-input--disabled :deep(.v-messages .v-messages__message) {
		opacity: 1 !important;
	}
}

.help-text-below {
	// Passe à la ligne sous le message (et l'éventuel compteur), dans la colonne du champ
	flex-basis: 100%;
	order: 1;
	color: rgb(var(--v-theme-on-surface));
	opacity: var(--v-medium-emphasis-opacity);
	font-size: var(--v-fontSize-liensEtLibelles);
	line-height: 1.2;
}

.has-help-text-below :deep(.v-input__details) {
	flex-wrap: wrap;
}

.v-input--disabled .help-text-below {
	opacity: 1;
}

.sy-textfield-readonly-custom-bg {
	// Le libellé flottant se trouve dans l'outline. Tous deux doivent hériter
	// du premier plan contrasté de Vuetify, y compris au focus (bordure épaissie).
	:deep(.v-input:not(.error-field, .warning-field, .success-field) .v-field__outline),
	:deep(.v-input:not(.error-field, .warning-field, .success-field) .v-label.v-field-label) {
		color: inherit !important;
	}
}

.sy-textfield-readonly {
	$neutral-fields: '.v-input:not(.warning-field, .success-field)';

	:deep(input.v-field__input) {
		color: rgb(var(--v-theme-on-surface));
	}

	:deep(#{$neutral-fields} .v-field:not(.v-field--focused, .v-field--error) .v-field__outline) {
		--v-field-border-opacity: 1;

		color: rgb(var(--v-theme-border-variant, var(--v-border-color))) !important;
	}

	:deep(#{$neutral-fields} .v-field:not(.v-field--error) .v-label.v-field-label) {
		color: rgb(var(--v-theme-on-surface)) !important;
		opacity: 1;
	}

	:deep(#{$neutral-fields} .v-field:not(.v-field--error) .v-label.v-field-label--floating) {
		color: rgb(var(--v-theme-border-variant, var(--v-border-color))) !important;
	}
}
</style>
