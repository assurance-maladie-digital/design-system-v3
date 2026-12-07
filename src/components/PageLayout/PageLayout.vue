<script setup lang="ts">
	import { computed, useSlots } from 'vue'
	import { useDisplay } from 'vuetify'
	import FooterBar from '@/components/FooterBar/FooterBar.vue'
	import HeaderBar from '@/components/HeaderBar/HeaderBar.vue'
	import PageContainer from '@/components/PageContainer/PageContainer.vue'
	import SkipLink from '@/components/SkipLink/SkipLink.vue'
	import UserMenuBtn from '@/components/UserMenuBtn/UserMenuBtn.vue'
	import { useLocales } from '@/composables/useLocales'
	import type { DeepPartial } from '@/utils/locales/mergeLocales'
	import { locales as defaultLocales } from './locales'
	import type {
		PageLayoutContainerProps,
		PageLayoutFooterProps,
		PageLayoutHeaderProps,
		PageLayoutUserMenuItem,
		PageLayoutUserMenuProps,
	} from './types'

	const props = withDefaults(defineProps<{
		header?: PageLayoutHeaderProps
		userMenu?: PageLayoutUserMenuProps
		footer?: PageLayoutFooterProps
		container?: PageLayoutContainerProps
		hideSkipLink?: boolean
		locales?: DeepPartial<typeof defaultLocales>
	}>(), {
		header: () => ({}),
		userMenu: undefined,
		footer: () => ({}),
		container: () => ({}),
		hideSkipLink: false,
		locales: () => ({}),
	})

	defineSlots<{
		'default': () => unknown
		'header-side': () => unknown
		'header-append': () => unknown
		'custom-footer': (props: { width: string }) => unknown
		'user-menu-header-list-item': () => unknown
		'user-menu-header': () => unknown
	}>()

	const locales = useLocales(defaultLocales, () => props.locales)

	const emit = defineEmits<{
		(e: 'logout'): void
		(e: 'footer-event', item: string): void
	}>()

	const userMenuValue = defineModel<PageLayoutUserMenuItem | null>('userMenuValue', { default: null })

	const slots = useSlots()
	const { smAndDown } = useDisplay()

	const userMenuBtnProps = computed(() => {
		if (!props.userMenu) {
			return undefined
		}
		const { fullName, additionalInformation, menuItems, hideLogoutBtn, hideUserIcon, isMobileView, logoutText } = props.userMenu
		return { fullName, additionalInformation, menuItems, hideLogoutBtn, hideUserIcon, isMobileView, logoutText }
	})

	const showUserMenu = computed(() => {
		if (!props.userMenu) {
			return false
		}
		return !(props.userMenu.hideOnMobile && smAndDown.value)
	})
</script>

<template>
	<div class="sy-page-layout d-flex flex-column">
		<SkipLink
			v-if="!hideSkipLink"
			target="#main"
			:label="locales.skipLinkLabel"
		/>
		<PageContainer
			v-bind="container"
			class="sy-page-layout__container"
		>
			<template #prepend="{ width }">
				<HeaderBar
					v-bind="header"
					:width="width"
				>
					<template
						v-if="slots['header-side'] || showUserMenu"
						#header-side
					>
						<slot name="header-side">
							<UserMenuBtn
								v-if="showUserMenu"
								v-bind="userMenuBtnProps"
								v-model="userMenuValue"
								@logout="emit('logout')"
							>
								<template
									v-if="slots['user-menu-header-list-item']"
									#header-list-item
								>
									<slot name="user-menu-header-list-item" />
								</template>
								<template
									v-if="slots['user-menu-header']"
									#menu-header
								>
									<slot name="user-menu-header" />
								</template>
							</UserMenuBtn>
						</slot>
					</template>
					<template
						v-if="slots['header-append']"
						#append
					>
						<slot name="header-append" />
					</template>
				</HeaderBar>
			</template>

			<main
				id="main"
				tabindex="-1"
				class="sy-page-layout__main"
			>
				<slot />
			</main>

			<template #append="{ width }">
				<slot
					name="custom-footer"
					:width="width"
				>
					<FooterBar
						v-bind="footer"
						:width="width"
						@event="emit('footer-event', $event)"
					/>
				</slot>
			</template>
		</PageContainer>
	</div>
</template>

<style lang="scss" scoped>
.sy-page-layout {
	min-height: 100vh;
	width: 100%;
}

.sy-page-layout__container {
	flex: 1;
}

.sy-page-layout__container > :deep(.vd-page-container__content) {
	flex: 1;
}

.sy-page-layout__main:focus {
	outline: none;
}
</style>
