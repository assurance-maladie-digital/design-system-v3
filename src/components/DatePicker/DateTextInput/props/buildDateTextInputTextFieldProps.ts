import type { Ref } from 'vue'
import type { DateTextInputProps } from '../../types'

export const buildDateTextInputTextFieldProps = (
	props: DateTextInputProps,
	errorMessages: Ref<string[]>,
	warningMessages: Ref<string[]>,
	successMessages: Ref<string[]>,
	isOnError: Ref<boolean>,
	isOnWarning: Ref<boolean>,
	isOnSuccess: Ref<boolean>,
	ariaLabel: string,
) => ({
	'append-icon': props.displayIcon && props.displayAppendIcon ? 'calendar' : undefined,
	'disabled': props.disabled,
	'disable-click-button': props.disableClickButton,
	// Le SyTextField imbriqué est toujours inerte : la validation est portée par la
	// couche unifiée du DateTextInput (comme pour PhoneField / PasswordField). En mode
	// Vuetify, l'item VForm est hébergé par la couche DatePicker (useDatePickerValidation),
	// pas par le champ enfant.
	'disable-error-handling': true,
	'error-messages': errorMessages.value,
	'label': props.label,
	'placeholder': props.placeholder,
	'no-icon': props.noIcon,
	'prepend-icon': props.displayIcon && props.displayPrependIcon && !props.displayAppendIcon ? 'calendar' : undefined,
	'readonly': props.readonly,
	'required': props.required,
	'variant-style': props.isOutlined ? 'outlined' : 'underlined',
	'warning-messages': warningMessages.value,
	'success-messages': successMessages.value,
	'has-error': isOnError.value,
	'has-warning': isOnWarning.value,
	'has-success': isOnSuccess.value,
	'show-success-messages': props.showSuccessMessages,
	'bg-color': props.bgColor,
	'is-clearable': props.clearable && !props.readonly,
	'aria-label': ariaLabel,
	'is-validate-on-blur': props.isValidateOnBlur,
	'density': props.density,
	'title': props.title,
	'help-text': props.helpText,
	'hide-details': props.hideDetails,
	'hint': props.hint,
	'display-persistent-hint': props.persistentHint,
})
