import type { CustomizableOptions } from '@/composables/useCustomizableOptions'
import type { VDialog } from 'vuetify/components'

export type DialogBoxOwnProps = {
	title?: string
	width?: VDialog['$props']['width']
	cancelBtnText?: string
	confirmBtnText?: string
	hideActions?: boolean
	persistent?: boolean
	autofocusValidateBtn?: boolean
	draggable?: boolean
	headingLevel?: 1 | 2 | 3 | 4 | 5 | 6
	scrollable?: boolean
	scrim?: VDialog['$props']['scrim']
} & CustomizableOptions

export type DialogBoxVuetifyProps = VDialog['$props']

/**
 * VDialog props kept out of DialogBox's public contract and forced at runtime: DialogBox owns
 * focus management, so `retainFocus` is always false (any consumer value is stripped from the
 * fallthrough attrs).
 */
export type DialogBoxLockedVuetifyProps = 'retainFocus'

export type DialogBoxPublicProps = Omit<
	DialogBoxVuetifyProps,
	keyof DialogBoxOwnProps | DialogBoxLockedVuetifyProps
> & DialogBoxOwnProps
