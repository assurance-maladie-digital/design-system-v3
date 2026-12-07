<script setup lang="ts">
	import { mdiArrowLeft, mdiHome } from '@mdi/js'
	import { computed } from 'vue'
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
	import type { PageLayoutHeaderInfos } from './types'

	const props = withDefaults(defineProps<{
		ameliproHeaderInfos?: PageLayoutHeaderInfos
		version?: string
		contentColor?: string
		hideSkipLink?: boolean
		locales?: DeepPartial<typeof defaultLocales>
	}>(), {
		ameliproHeaderInfos: undefined,
		version: undefined,
		contentColor: 'transparent',
		hideSkipLink: false,
		locales: () => ({}),
	})

	defineSlots<{
		default: () => unknown
	}>()

	const locales = useLocales(defaultLocales, () => props.locales)

	const emit = defineEmits<{
		(e: 'account'): void
		(e: 'logout'): void
		(e: 'back'): void
		(e: 'footer-event', item: string): void
	}>()

	const serviceName = computed(() => props.ameliproHeaderInfos?.serviceName)

	const homeLink = computed(() => {
		const href = props.ameliproHeaderInfos?.homeHref
		return href ? { href } : undefined
	})

	const userSummary = computed(() => props.ameliproHeaderInfos?.userInformationSummaryInfos)

	// Le header n'a de place que pour le nom et deux lignes d'information.
	const additionalInformation = computed(() => {
		const summary = userSummary.value
		if (!summary) {
			return ''
		}
		return [
			summary.nomCabinet || summary.categorieSpecialite,
			summary.adresseLigne1,
			summary.adresseLigne2,
		].filter(Boolean).slice(0, 2).join('\n')
	})

	const userMenuInfos = computed(() => props.ameliproHeaderInfos?.userMenuInfos)
	const userMenuDetails = computed(() => userMenuInfos.value?.userMenuDetailsInfos)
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
		<HeaderBar
			width="100%"
			:home-link="homeLink"
		>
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
				v-if="userSummary"
				#header-side
			>
				<UserMenuBtn
					:full-name="userSummary.userName"
					:additional-information="additionalInformation"
					hide-logout-btn
					:vuetify-options="{ menu: { minWidth: '320px' } }"
					class="mr-2 mr-sm-4"
				>
					<template #menu-header>
						<div class="sy-page-layout__user-menu-details">
							<div class="ma-6">
								<p v-if="userMenuDetails?.userName">
									<strong>{{ userMenuDetails.userName }}</strong>
								</p>
								<p v-if="userMenuDetails?.profil">
									{{ userMenuDetails.profil }}
								</p>
								<p v-if="userMenuDetails?.rpps">
									{{ locales.rpps(userMenuDetails.rpps) }}
								</p>
								<p v-if="userMenuDetails?.adeli">
									{{ locales.adeli(userMenuDetails.adeli) }}
								</p>
								<p v-if="userMenuDetails?.email">
									{{ locales.email(userMenuDetails.email) }}
								</p>
								<p
									v-if="userMenuInfos?.lastConnexion"
									class="text-caption"
								>
									{{ locales.lastConnexion(userMenuInfos.lastConnexion) }}
								</p>
							</div>
							<div class="d-flex ma-6">
								<VBtn
									class="flex-grow-1"
									color="primary"
									variant="text"
									@click="emit('account')"
								>
									{{ locales.accountLabel }}
								</VBtn>
								<VBtn
									class="flex-grow-1"
									color="primary"
									variant="text"
									@click="emit('logout')"
								>
									{{ locales.logoutLabel }}
								</VBtn>
							</div>
						</div>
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
