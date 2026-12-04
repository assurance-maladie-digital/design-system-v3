import type { Ref } from 'vue'
import type { DatePickerCommonProps } from '../../types'
import { locales } from '../../locales'

export const buildCalendarModeActivatorTextFieldProps = (
	props: DatePickerCommonProps,
	labelWithAsterisk: Ref<string | undefined>,
	errorMessages: Ref<string[]>,
	warningMessages: Ref<string[]>,
	successMessages: Ref<string[]>,
	hasError: Ref<boolean>,
	hasWarning: Ref<boolean>,
	isOnSuccess: Ref<boolean>,
) => ({
	'aria-label': labelWithAsterisk.value || props.placeholder || locales.label,
	'aria-labelledby': undefined,
	'append-icon': props.displayIcon && props.displayAppendIcon ? 'calendar' : undefined,
	'error-messages': errorMessages.value,
	'warning-messages': warningMessages.value,
	'success-messages': successMessages.value,
	'has-error': hasError.value,
	'has-warning': hasWarning.value,
	'has-success': isOnSuccess.value,
	'required': props.required,
	'disabled': props.disabled,
	'disable-click-button': props.textFieldActivator,
	'allow-icon-button-when-readonly': true,
	'readonly': true,
	// L'activateur est inerte : l'item VForm du mode Vuetify est hébergé par la couche
	// de validation du DatePicker (useDatePickerValidation), pas par le champ enfant.
	'disable-error-handling': true,
	'label': labelWithAsterisk.value,
	'placeholder': props.placeholder,
	'no-icon': props.noIcon,
	'prepend-icon': props.displayIcon && !props.displayAppendIcon ? 'calendar' : undefined,
	'variant-style': props.isOutlined ? 'outlined' : 'underlined',
	'show-success-messages': props.showSuccessMessages,
	'bg-color': props.bgColor,
	'density': props.density,
	'hide-details': props.hideDetails,
	'display-asterisk': false,
	'is-clearable': props.clearable && !props.readonly,
	'auto-clamp': props.autoClamp,
	'title': props.title === false ? props.title : props.title || props.placeholder,
	'help-text': props.helpText,
	'hint': props.hint,
	'display-persistent-hint': props.persistentHint,
})
