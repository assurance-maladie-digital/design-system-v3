<script setup lang="ts">
	import useCustomizableOptions from '@/composables/useCustomizableOptions'
	import { mdiClose } from '@mdi/js'
	import { computed, nextTick, ref, toRef, useAttrs, useId, watch } from 'vue'
	import type { VBtn, VDialog } from 'vuetify/components'
	import { useDisplay } from 'vuetify/lib/framework.mjs'
	import { config } from './config'
	import { locales } from './locales'
	import type { DialogBoxOwnProps } from './types'
	import { useDraggable } from './useDraggable'
	import SyHeading from '@/components/SyHeading/SyHeading.vue'
	import SyIconButton from '@/components/Customs/SyIconButton/SyIconButton.vue'

	// Fallthrough attrs are bound explicitly on the VDialog, so the automatic root fallthrough
	// must be disabled to avoid double application.
	defineOptions({ inheritAttrs: false })

	const props = withDefaults(defineProps<DialogBoxOwnProps>(), {
		title: undefined,
		width: '800px',
		cancelBtnText: locales.cancelBtn,
		confirmBtnText: locales.confirmBtn,
		hideActions: false,
		persistent: false,
		autofocusValidateBtn: false,
		headingLevel: 2,
		scrollable: false,
		scrim: undefined,
	})

	defineEmits(['cancel', 'confirm', 'update:modelValue'])
	defineSlots<{
		default?: () => undefined
		title?: (props: { id: string }) => undefined
		actions?: () => undefined
	}>()

	const dialog = defineModel<boolean>({
		default: false,
	})

	const confirmBtn = ref<VBtn | null>(null)
	// Restore the focus to the last active element when the dialog is closed
	let activeElement: HTMLElement | null = null
	watch(dialog, (newValue) => {
		if (newValue) {
			// document is undefined during SSR: skip focus capture on the server
			activeElement = typeof document !== 'undefined' && document.activeElement instanceof HTMLElement
				? document.activeElement
				: null
			if (props.autofocusValidateBtn) {
				nextTick(() => {
					confirmBtn.value?.$el.focus()
				})
			}
			else if (props.draggable) {
				nextTick(() => {
					dialogContent.value?.$el.querySelector('.sy-dialog-box-title')?.focus()
				})
			}
		}
		else if (activeElement) {
			activeElement.focus()
		}
	}, { immediate: true })

	const id = `dialog-${useId()}`
	const dialogContent = ref<VDialog | undefined>(undefined)

	const options = useCustomizableOptions(config, props)

	const closeIcon = mdiClose

	async function getSelectableElements(): Promise<HTMLElement[]> {
		const parentNode = dialogContent?.value?.$el // Is undefined when dialog is closed

		if (!parentNode) {
			return []
		}

		const elements = Array.from<HTMLElement>(parentNode.querySelectorAll(
			'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
		))

		return elements.filter(element => (
			!element.hasAttribute('disabled')
			&& !element.getAttribute('aria-hidden')
		))
	}

	async function handleFocus(e: KeyboardEvent): Promise<void> {
		const selectableElements = await getSelectableElements()

		const focused = selectableElements.findIndex(
			(el: HTMLElement) => el === e.target,
		)

		const isOutside = focused === -1
		const lastElement = selectableElements.length - 1

		if (!e.shiftKey && (isOutside || focused === lastElement)) {
			e.preventDefault()
			selectableElements[0]?.focus()
		}
		else if (e.shiftKey && (isOutside || focused === 0)) {
			e.preventDefault()
			selectableElements[lastElement]?.focus()
		}
	}

	// Consumer-provided scrim takes precedence; otherwise the component decides: transparent
	// scrim when draggable (floating window over visible content), opaque scrim otherwise.
	const effectiveScrim = computed(() => props.scrim ?? (props.draggable ? 'transparent' : true))

	// retainFocus is locked by DialogBox (it manages the Tab cycle and focus restoration itself):
	// strip any consumer value (camelCase or kebab-case) from the fallthrough attrs so it never
	// reaches the VDialog. Called at render time (not in a computed): Vue always re-renders a
	// component whose attrs change, so this sees fresh attrs even on an initial mount with none.
	const attrs = useAttrs()
	function omitRetainFocus(source: Record<string, unknown>): Record<string, unknown> {
		const rest = { ...source }
		delete rest.retainFocus
		delete rest['retain-focus']
		return rest
	}

	const display = useDisplay()

	const {
		isGrabbing,
		startDragging,
		moveToLeft,
		moveToRight,
		moveToBottom,
		moveToTop,
	} = useDraggable(toRef(props, 'draggable'), dialogContent)
</script>

<template>
	<VDialog
		v-model="dialog"
		:scrim="effectiveScrim"
		v-bind="omitRetainFocus(attrs)"
		:width="props.width"
		:persistent="props.persistent"
		:retain-focus="false"
		aria-modal="true"
		class="sy-dialog-box"
		:aria-labelledby="id"
		@keydown.tab="handleFocus"
	>
		<VCard
			v-bind="options.card"
			ref="dialogContent"
			:class="{
				'sy-dialog-box-draggable': props.draggable,
				'sy-dialog-box-draggable--active': props.draggable && isGrabbing,
				'sy-dialog-box--scrollable': props.scrollable,
			}"
			:aria-label="props.draggable ? locales.draggable : undefined"
		>
			<VCardTitle
				class="sy-dialog-box-title"
				v-bind="options.cardTitle"
				:title="props.draggable ? locales.dragInstruction : undefined"
				:aria-label="props.draggable ? locales.dragInstructionLabel : undefined"
				:tabindex="props.draggable ? 0 : undefined"
				@mousedown="startDragging"
				@keydown.left.self="moveToLeft"
				@keydown.right.self="moveToRight"
				@keydown.up.self="moveToTop"
				@keydown.down.self="moveToBottom"
			>
				<slot
					:id="id"
					name="title"
				>
					<SyHeading
						v-if="title"
						:id="id"
						:class="headingLevel === 2 ? 'text-h4 font-weight-bold' : 'font-weight-bold'"
						:level="headingLevel"
					>
						{{ props.title }}
					</SyHeading>
				</slot>

				<VSpacer v-bind="options.spacer" />

				<SyIconButton
					v-if="!props.persistent"
					class="sy-dialog-box-close-btn"
					v-bind="options.closeBtn"
					:icon="closeIcon"
					:label="locales.closeBtn"
					@click-icon-button="dialog = false"
				/>
			</VCardTitle>

			<div
				class="px-6"
				:class="{ 'sy-dialog-box-content--scrollable': props.scrollable }"
				:tabindex="props.scrollable ? 0 : undefined"
				:role="props.scrollable ? 'region' : undefined"
				:aria-label="props.scrollable ? (props.title || locales.scrollableContent) : undefined"
				v-bind="options.cardText"
			>
				<slot />
			</div>

			<div
				v-if="!props.hideActions"
				v-bind="options.cardActions"
				:class="options.actionsSlot?.class"
				class="sy-dialog-box-actions-ctn"
			>
				<VSpacer v-bind="options.actionsSpacer" />

				<slot name="actions">
					<template v-if="display.xs.value">
						<VBtn
							v-bind="options.confirmBtn"
							data-test-id="confirm-btn"
							@click="$emit('confirm')"
						>
							{{ props.confirmBtnText }}
						</VBtn>

						<VBtn
							v-bind="options.cancelBtn"
							@click="$emit('cancel')"
						>
							{{ props.cancelBtnText }}
						</VBtn>
					</template>
					<template v-else>
						<VBtn
							class="sy-dialog-box-cancel-btn"
							v-bind="options.cancelBtn"
							@click="$emit('cancel')"
						>
							{{ props.cancelBtnText }}
						</VBtn>

						<VBtn
							v-bind="options.confirmBtn"
							ref="confirmBtn"
							class="sy-dialog-box-confirm-btn"
							:class="props.autofocusValidateBtn ? 'sy-dialog-box-confirm-btn--autofocus' : ''"
							data-test-id="confirm-btn"
							@click="$emit('confirm')"
						>
							{{ props.confirmBtnText }}
						</VBtn>
					</template>
				</slot>
			</div>
		</VCard>
	</VDialog>
</template>

<style lang="scss" scoped>
.sy-dialog-box-actions :deep(.v-btn) {
	box-shadow: none;
}

.sy-dialog-box-title {
	line-height: normal;
	flex-shrink: 0;
}

.v-btn--icon {
	color: rgb(var(--v-theme-primary));
}

// Bouton dans le flux du titre (align-start) : centré sur la première ligne du titre par défaut
// (`text-h4`, hauteur de ligne 26px), sans agrandir l'en-tête : (26px - 32px) / 2.
// Maquette : bouton de 44px aligné sur le bord du contenu. Le nôtre fait 32px, on le rentre donc de
// (44px - 32px) / 2 pour garder la croix à la même position.
.sy-dialog-box-close-btn {
	flex-shrink: 0;
	margin-block: -3px;
	margin-inline-end: 6px;
}

h2 {
	overflow-wrap: anywhere;
	text-wrap: balance;
}

// Fermer / Annuler / Confirmer sont des `.v-btn` standalone : leur ring DS (2px primary, offset 3px)
// et le masquage de l'overlay au focus sont déjà assurés par l'override global `_btns.scss`. Aucune
// règle scoped nécessaire.
// Cas particulier `autofocusValidateBtn` : le bouton de validation est focusé par programme à
// l'ouverture, or `:focus-visible` peut ne pas s'appliquer sur un focus programmatique. On force
// donc le ring DS sur `:focus` pour qu'il soit visible dès l'ouverture, aligné sur le bouton
// (offset 3px, comme `_btns.scss`).
.sy-dialog-box-confirm-btn--autofocus:focus {
	outline: 2px solid rgb(var(--v-theme-primary));
	outline-offset: 3px;
}

.sy-dialog-box-actions-ctn {
	display: flex;
	flex-direction: column;
	justify-content: stretch;
	gap: 16px;
	flex-shrink: 0;
}

.sy-dialog-box-draggable .sy-dialog-box-title {
	cursor: grab;

	&:focus-visible {
		outline: 2px solid rgb(var(--v-theme-primary));
		outline-offset: -2px;
		border-radius: 3px;
	}
}

.sy-dialog-box-draggable--active .sy-dialog-box-title {
	cursor: grabbing;
	user-select: none;
}

.sy-dialog-box--scrollable {
	display: flex;
	flex-direction: column;
	max-height: calc(100vh - 48px);
}

.sy-dialog-box-content--scrollable {
	overflow-y: auto;
	min-height: 0;

	// Région scrollable focusable au clavier (tabindex 0, role="region") : ring DS inset pour
	// signaler le focus sans déborder de la carte ni chevaucher le titre/les actions.
	&:focus-visible {
		outline: 2px solid rgb(var(--v-theme-primary));
		outline-offset: -2px;
	}
}

@media screen and (width >= 600px) {
	.sy-dialog-box-actions-ctn {
		flex-direction: row;
	}
}
</style>
