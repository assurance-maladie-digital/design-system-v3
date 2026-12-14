<script lang="ts" setup>
	import { ref, watch, computed, onMounted, useSlots, useId, type PropType, nextTick } from 'vue'
	import { useDisplay } from 'vuetify'
	import slugify from 'slugify'
	import SyIcon from '@/components/Customs/SyIcon/SyIcon.vue'

	type Item = string | Record<string, unknown>

	const props = defineProps({
		modelValue: {
			type: [Object, String, null],
			default: null,
		},
		menuItems: {
			type: Array as PropType<Item[]>,
			default: () => [],
		},
		label: {
			type: String,
			default: 'Menu utilisateur',
		},
		required: {
			type: Boolean,
			default: false,
		},
		menuId: {
			type: String,
			default: 'custom-btn-select-menu',
		},
		textKey: {
			type: String,
			default: 'text',
		},
		valueKey: {
			type: String,
			default: 'value',
		},
		iconKey: {
			type: String,
			default: 'icon',
		},
		primaryInfo: {
			type: String,
			default: 'Information principale',
		},
		secondaryInfo: {
			type: String,
			default: undefined,
		},
		hideIcon: {
			type: Boolean,
			default: false,
		},
		hideLogoutBtn: {
			type: Boolean,
			default: false,
		},
		isMobileView: {
			type: Boolean,
			default: false,
		},
		iconOnly: {
			type: Boolean,
			default: false,
		},
		showIdentityInList: {
			type: Boolean,
			default: false,
		},
		options: {
			type: Object,
			default: () => ({ menu: {}, btn: {}, list: {} }),
		},
	})

	const emit = defineEmits(['update:modelValue', 'logout'])
	const slots = useSlots()
	const { smAndDown } = useDisplay()

	const isOpen = ref(false)
	const selectedItem = ref<Record<string, unknown> | string | null>(props.modelValue as Record<string, unknown> | string | null)
	const buttonRef = ref<HTMLElement | null>(null)
	const buttonWidth = ref('')

	onMounted(() => {
		if (buttonRef.value && !isMobileVersion.value) {
			buttonWidth.value = `${buttonRef.value.getBoundingClientRect().width}px`
		}
	})

	const selectItem = (item: Item | null) => {
		selectedItem.value = item
		emit('update:modelValue', item)
		isOpen.value = false
	}

	const formattedItems = computed(() => {
		return props.menuItems.map((item) => {
			if (typeof item === 'string') {
				return { [props.textKey]: item, [props.valueKey]: item }
			}
			return item
		})
	})

	const btnPadding = computed(() => {
		if (props.hideIcon) {
			return 'pa-1 pa-sm-2'
		}
		return isMobileVersion.value ? 'pa-1' : 'pa-1 pa-sm-3'
	})

	// Bloc d'identité (primaryInfo / secondaryInfo) affiché en tête du menu déroulant
	// lorsque le bouton est en mode icône seule (iconOnly) : l'identité, masquée dans
	// l'activateur, est alors reportée dans le menu pour rester accessible.
	const hasIdentityInList = computed(() => {
		return props.showIdentityInList && props.iconOnly && !slots['menu-header'] && Boolean(props.primaryInfo)
	})

	const activatorLabel = computed(() => {
		if (props.iconOnly && !hasIdentityInList.value) {
			return [props.label, props.primaryInfo, props.secondaryInfo].filter(Boolean).join(', ')
		}

		if (isMobileVersion.value && !props.iconOnly) {
			return [props.label, props.secondaryInfo].filter(Boolean).join(', ')
		}

		return props.label
	})

	const hasMenuListContent = computed(() => {
		return Boolean(formattedItems.value.length || !props.hideLogoutBtn || slots.default || slots['footer-list-item'])
	})

	const hasListContent = computed(() => {
		return Boolean(slots['menu-header'] || hasIdentityInList.value || hasMenuListContent.value)
	})

	const isMobileVersion = computed(() => {
		return props.isMobileView || smAndDown.value || props.iconOnly
	})

	watch(() => props.modelValue, (newValue) => {
		selectedItem.value = newValue
	})

	const generatedId = ref(`custom-btn-select-${useId()}`)

	// Deux instances sur une même page ne doivent pas partager l'id du menu ni de ses
	// options : aria-controls et aria-activedescendant deviendraient ambigus pour les
	// aides techniques.
	const uniqueMenuId = computed(() => props.menuId === 'custom-btn-select-menu' ? `${generatedId.value}-menu` : props.menuId)

	function getSelectedValue() {
		if (!selectedItem.value) return undefined
		if (typeof selectedItem.value === 'string') return selectedItem.value
		return selectedItem.value[props.textKey] as string
	}

	// Index de l'option sélectionnée dans la liste : permet de référencer son id via
	// aria-activedescendant sans le recalculer depuis le libellé.
	const selectedItemIndex = computed(() => {
		const selectedText = getSelectedValue()
		if (!selectedText) return -1
		return formattedItems.value.findIndex(item => slugify(item[props.textKey] as string) === slugify(selectedText))
	})

	const content = ref<HTMLElement | null>(null)
	const focusableSelector = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'

	watch(isOpen, async (newVal) => {
		if (newVal) {
			await nextTick()
			content.value?.querySelector<HTMLElement>(focusableSelector)?.focus()
		}
		else {
			await nextTick()
			document.getElementById(generatedId.value)!.focus()
		}
	})

	defineExpose({
		isOpen,
		formattedItems,
		selectedItem,
	})
</script>

<template>
	<div
		ref="buttonRef"
		class="sy-user-menu-btn-ctn d-inline-block"
	>
		<VMenu
			:id="uniqueMenuId"
			v-model="isOpen"
			class="sy-user-menu"
			:disabled="!hasListContent"
			location="bottom end"
			transition="fade-transition"
			offset="8"
			v-bind="props.options['menu']"
			scroll-strategy="none"
			z-index="9999"
		>
			<template #activator="{ props: menuProps }">
				<VBtn
					:id="generatedId"
					:class="[btnPadding, { 'rounded-circle': iconOnly }]"
					:height="iconOnly ? 'auto' : undefined"
					:icon="iconOnly"
					:size="iconOnly ? 'x-large' : 'default'"
					:width="iconOnly ? 'auto' : undefined"
					color="primary"
					class="sy-user-menu-btn"
					v-bind="{
						...menuProps,
						// VMenu pose `aria-controls` en permanence, alors que l'overlay n'est monté qu'à
						// la première ouverture : tant que le menu est fermé, l'attribut pointe vers un
						// identifiant absent du document. On ne l'expose donc que lorsque la cible existe.
						'aria-controls': isOpen ? menuProps['aria-controls'] : undefined,
						// `aria-owns` rattacherait le popin au bouton dans l'arbre d'accessibilité : le nom
						// du bouton, calculé depuis son contenu, absorberait alors tout le menu ouvert.
						// `aria-controls` et `aria-expanded` suffisent à relier le bouton au popin (#2863).
						'aria-owns': undefined,
						// Sans liste de rôle menu dans le popin (seul `menu-header`), ce n'est pas un menu :
						// le bouton s'annonce alors comme un simple bouton qui ouvre ou ferme un panneau.
						'aria-haspopup': hasMenuListContent ? 'menu' : undefined,
						...props.options['btn'],
					}"
				>
					<span
						:class="['text-'+props?.options['btn']?.color]"
						class="d-flex align-center ga-2"
					>
						<slot name="prepend-icon" />
						<span class="d-sr-only">{{ activatorLabel }}</span>
						<span
							v-if="!isMobileVersion && !iconOnly"
							class="d-flex flex-column align-end py-1"
						>
							<span
								:class="`text-${props?.options['btn']?.textColor}`"
								class="text-h6 font-weight-bold"
							>
								{{ props.primaryInfo }}
							</span>
							<span
								:class="`text-${props?.options['btn']?.textColor}`"
								class="subtitle text-grey-darken-2 font-weight-regular text-right"
							>
								{{ props.secondaryInfo }}
							</span>
						</span>
						<span
							v-if="isMobileVersion && !iconOnly"
							:class="`text-${props?.options['btn']?.textColor}`"
							class="font-weight-bold text-caption"
						>
							{{ props.primaryInfo }}
						</span>
						<slot name="append-icon" />
					</span>
				</VBtn>
			</template>
			<slot name="content">
				<div
					ref="content"
					class="sy-user-menu-content"
				>
					<slot name="menu-header" />
					<div
						v-if="hasIdentityInList"
						:id="`${generatedId}-identity`"
						class="sy-user-menu-identity px-4 py-3"
						v-bind="props.options['identityListItem']"
					>
						<slot name="header-list-item">
							<p class="text-body-2 font-weight-bold mb-0">
								{{ props.primaryInfo }}
							</p>
							<p
								v-if="secondaryInfo"
								class="identity-secondary-info text-caption text-grey-darken-3 font-weight-regular mb-0"
							>
								{{ props.secondaryInfo }}
							</p>
						</slot>
					</div>
					<VList
						v-if="hasMenuListContent"
						tag="ul"
						role="menu"
						v-bind="props.options['list']"
						:aria-labelledby="generatedId"
						:aria-activedescendant="selectedItemIndex >= 0 ? `${uniqueMenuId}-item-${selectedItemIndex}` : undefined"
					>
						<VListItem
							v-for="(item, index) in formattedItems"
							:id="`${uniqueMenuId}-item-${index}`"
							:key="index"
							tag="li"
							:class="`text-${props?.options['list']?.textColor}`"
							v-bind="props.options['list']"
							:href="item.link"
							:to="item.to"
							:tabindex="0"
							role="menuitem"
							:aria-current="selectedItem === item ? 'page' : undefined"
							@click="selectItem(item)"
						>
							<template
								v-if="item[props.iconKey]"
								#prepend
							>
								<SyIcon
									:icon="item[props.iconKey] as string"
									decorative
								/>
							</template>
							<VListItemTitle class="item-title">
								{{ item[props.textKey] }}
							</VListItemTitle>
						</VListItem>
						<slot />
						<slot name="footer-list-item" />
					</VList>
				</div>
			</slot>
		</VMenu>
	</div>
</template>

<style lang="scss" scoped>
.sy-user-menu-btn-ctn {
	position: relative;
	z-index: 1;

	.v-btn.v-btn--density-default {
		height: auto !important;
	}

	.v-btn {
		text-transform: none !important;
	}
}

.subtitle {
	font-size: 0.875rem;
	line-height: 1.5;
	white-space: pre-line;
}

.sy-user-menu-content {
	// Contient la marge haute de l'encart d'identité : sans cela, elle fusionne avec celle
	// du conteneur et décale tout le popin vers le bas au lieu d'espacer l'encart.
	display: flow-root;
	background-color: rgb(var(--v-theme-surface));
	border-radius: inherit;
}

.identity-secondary-info {
	white-space: pre-line;
}

.item-title {
	white-space: normal;
}

:deep(.v-list-item__prepend) {
	display: unset !important;
}

// Le contenu du VMenu est téléporté hors du composant, mais ce bloc est rendu par son propre
// template : il porte l'attribut de scope, les styles scopés l'atteignent donc sans passer par
// un override global.
// L'encart garde un espace autour de lui, y compris au-dessus maintenant qu'il est hors de la liste.
.sy-user-menu-identity {
	margin: 8px;
	background: rgba(var(--v-theme-interaction-dark), 0.2);
	color: rgba(var(--v-theme-on-surface), var(--v-high-emphasis-opacity, 0.87));

	// Même arrondi que la liste : Vuetify pose 4px sur `.v-menu > .v-overlay__content` et la
	// `.v-list` en hérite. `inherit` reprend donc la valeur calculée du parent et suivra
	// automatiquement si l'arrondi du menu change.
	border-radius: inherit;
}

// La marge basse de l'encart sépare déjà la liste : son padding haut doublerait l'espace.
.sy-user-menu-identity + .v-list {
	padding-top: 0;
}
</style>
