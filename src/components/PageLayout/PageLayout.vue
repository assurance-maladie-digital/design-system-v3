<script setup lang="ts">
	import { mdiArrowLeft, mdiHome } from '@mdi/js'
	import { computed, useSlots } from 'vue'
	import { useDisplay } from 'vuetify'
	import ameliProLogo from '@/components/LogoBrandSection/assets/ameli-pro.svg'
	import phoneNumberImg from '@/assets/amelipro/img/numero_3608.svg'
	import SyIcon from '@/components/Customs/SyIcon/SyIcon.vue'
	import FooterBar from '@/components/FooterBar/FooterBar.vue'
	import HeaderBar from '@/components/HeaderBar/HeaderBar.vue'
	import SkipLink from '@/components/SkipLink/SkipLink.vue'
	import SyHeading from '@/components/SyHeading/SyHeading.vue'
	import UserMenuBtn from '@/components/UserMenuBtn/UserMenuBtn.vue'
	import { useLocales } from '@/composables/useLocales'
	import type { DeepPartial } from '@/utils/locales/mergeLocales'
	import { locales as defaultLocales } from './locales'
	import type { PageLayoutUserMenuItem, PageLayoutUserMenuProps } from './types'

	const props = withDefaults(defineProps<{
		userMenu?: PageLayoutUserMenuProps
		serviceName?: string
		version?: string
		contentColor?: string
		hideSkipLink?: boolean
		locales?: DeepPartial<typeof defaultLocales>
	}>(), {
		userMenu: undefined,
		serviceName: undefined,
		version: undefined,
		contentColor: 'transparent',
		hideSkipLink: false,
		locales: () => ({}),
	})

	defineSlots<{
		'default': () => unknown
		'user-menu-header-list-item': () => unknown
		'user-menu-header': () => unknown
	}>()

	const locales = useLocales(defaultLocales, () => props.locales)

	const emit = defineEmits<{
		(e: 'logout'): void
		(e: 'back'): void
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
	<VThemeProvider
		theme="ap"
		with-background
		class="sy-page-layout theme-ap d-flex flex-column"
	>
		<SkipLink
			v-if="!hideSkipLink"
			target="#main"
			:label="locales.skipLinkLabel"
		/>
		<HeaderBar width="100%">
			<template #logo-brand-content>
				<span class="sy-page-layout__brand d-flex align-center">
					<svg
						width="22"
						height="64"
						fill="#0c419a"
						role="img"
						focusable="false"
						aria-hidden="true"
						xmlns="http://www.w3.org/2000/svg"
						viewBox="0 0 22 64"
						class="vd-divider"
					>
						<path d="M14.3 49.3c-.2 0-.4-.2-.4-.4V14.2c0-.2.2-.4.4-.4.3 0 .5.2.5.4v34.7c0 .2-.2.4-.5.4Z" />
					</svg>
					<SyIcon
						:icon="mdiHome"
						decorative
						class="sy-page-layout__home-icon d-none d-sm-inline-flex mr-2"
					/>
					<img
						:src="ameliProLogo"
						:alt="locales.ameliProLogoAlt"
					>
				</span>
			</template>
			<template
				v-if="showUserMenu"
				#header-side
			>
				<UserMenuBtn
					v-bind="userMenuBtnProps"
					v-model="userMenuValue"
					class="mr-2 mr-sm-4"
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
			</template>
			<template
				v-if="serviceName"
				#append
			>
				<div class="sy-page-layout__service-bar bg-primary px-4 px-md-14">
					<div class="d-flex align-center">
						<VBtn
							variant="text"
							color="white"
							class="sy-page-layout__back-btn text-none px-2"
							:prepend-icon="mdiArrowLeft"
							@click="emit('back')"
						>
							{{ locales.backLabel }}
						</VBtn>
						<VDivider
							vertical
							color="white"
							class="sy-page-layout__service-bar-divider mx-4"
						/>
					</div>
					<SyHeading
						:level="1"
						class="sy-page-layout__service-name text-subtitle-2 font-weight-bold text-uppercase"
					>
						{{ serviceName }}
					</SyHeading>
				</div>
			</template>
		</HeaderBar>

		<VSheet
			id="main"
			tag="main"
			tabindex="-1"
			:color="contentColor"
			class="sy-page-layout__main py-10 px-4 px-md-14"
		>
			<slot />
		</VSheet>

		<FooterBar
			:version="version"
			@event="emit('footer-event', $event)"
		>
			<template #prepend>
				<li class="d-flex mx-4">
					<img
						:src="phoneNumberImg"
						:alt="locales.phoneNumberAlt"
					>
				</li>
			</template>
		</FooterBar>
	</VThemeProvider>
</template>

<style lang="scss" scoped>
.sy-page-layout {
	min-height: 100vh;
	width: 100%;
}

.sy-page-layout__home-icon {
	color: #0c419a;
}

@media screen and (width <= 599px) {
	.sy-page-layout__brand img {
		height: 48px;
		width: auto;
	}
}

.sy-page-layout__service-bar {
	display: grid;
	grid-template-columns: 1fr auto 1fr;
	align-items: center;
	min-height: 40px;
}

.sy-page-layout__service-bar-divider {
	height: 24px;
	align-self: center;
	opacity: 1;
}

.sy-page-layout__service-name {
	margin: 0;
	color: rgb(var(--v-theme-on-primary));
	text-align: center;
}

.sy-page-layout__main {
	flex: 1;
}

.sy-page-layout__main:focus {
	outline: none;
}
</style>
