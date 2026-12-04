// Lab entry point (`@cnamts/synapse/lab`): experimental components whose API
// is not yet stable. Consumers opt in explicitly, so their API can evolve in a
// minor release without a breaking change. Once stabilized (and after the a11y
// audit), components graduate to the main entry (`@cnamts/synapse`).
export { default as SyDatePicker } from '@/components/SyDatePicker/SyDatePicker.vue'
export type { SyDatePickerMode, SyDatePickerMultiple, SyDatePickerProps, SyDatePickerRange, SyDatePickerValue } from '@/components/SyDatePicker/types'
