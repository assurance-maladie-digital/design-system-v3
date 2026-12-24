<script setup lang="ts">
	import { LogoSize } from '@/components/Logo/LogoSize'
	import { cnamLightTheme } from '@/designTokens/tokens/cnam/cnamLightTheme'
	import { computed } from 'vue'
	import type { RouteLocationRaw } from 'vue-router'
	import Logo from '../Logo/Logo.vue'
	import { locales as logoLocales } from '../Logo/locales'
	import { dividerDimensionsMapping } from './dividerDimensionsMapping'
	import { locales as defaultLocales } from './locales'
	import { secondaryLogoMapping } from './secondaryLogoMapping'
	import type { Theme } from './types'
	import SyHeading from '@/components/SyHeading/SyHeading.vue'
	import { useLocales } from '@/composables/useLocales'
	import { useHomeLinkFallback } from '@/composables/useHomeLinkFallback'
	import type { DeepPartial } from '@/utils/locales/mergeLocales'

	const props = withDefaults(
		defineProps<{
			theme?: Theme
			serviceTitle?: string
			serviceSubTitle?: string
			mobileVersion?: boolean
			reduceLogo?: boolean
			homeLink?: {
				ariaLabel?: string
				to?: RouteLocationRaw
				href?: string
			}
			headingLevelTitle?: 1 | 2 | 3 | 4 | 5 | 6
			headingLevelSubtitle?: 1 | 2 | 3 | 4
			locales?: DeepPartial<typeof defaultLocales>
		}>(),
		{
			theme: 'default',
			serviceTitle: undefined,
			serviceSubTitle: undefined,
			mobileVersion: false,
			reduceLogo: false,
			headingLevelTitle: 1,
			headingLevelSubtitle: 2,
			homeLink: () => ({
				href: '/',
			}),
			locales: () => ({}),
		},
	)

	const locales = useLocales(defaultLocales, () => props.locales)

	const slots = defineSlots<{
		'default'(): unknown
		'brand-content'(): unknown
	}>()

	const service = computed(() => {
		if (props.theme === 'compte-entreprise') {
			const { title, subTitle } = locales.value.compteEntreprise

			return {
				title,
				subTitle,
			}
		}

		return {
			title: props.serviceTitle || '',
			subTitle: props.serviceSubTitle || '',
		}
	})

	const mobileWithSecondaryLogo = computed(() => {
		return props.mobileVersion && hasSecondaryLogo.value
	})

	const height = computed(() => {
		if (mobileWithSecondaryLogo.value) {
			return '32px'
		}

		return props.mobileVersion ? '40px' : '64px'
	})

	const isRisquePro = computed(() => {
		return !props.reduceLogo && props.theme === 'risque-pro'
	})

	const isCompteEntreprise = computed(() => {
		return props.theme === 'compte-entreprise'
	})

	const isCompteAmeliMobile = computed(() => {
		return props.theme === 'compte-ameli' && props.mobileVersion
	})

	const hideSignature = computed(() => {
		return (
			props.reduceLogo
			|| isCompteEntreprise.value
			|| isCompteAmeliMobile.value
		)
	})

	const secondaryLogo = computed(() => {
		if (props.theme in secondaryLogoMapping) {
			const logo = secondaryLogoMapping[props.theme as keyof typeof secondaryLogoMapping]
			return { src: logo.src, alt: locales.value[logo.localeKey] }
		}
		return null
	})

	const hasSecondaryLogo = computed(() => {
		return Boolean(secondaryLogo.value)
	})

	const secondaryLogoIsDecorative = computed(() => {
		return (
			props.theme === 'ameli-pro'
			|| props.theme === 'ameli'
			|| isCompteAmeliMobile.value
		)
	})

	const { containerComponent: logoContainerComponent, linkAttrs: homeLinkAttrs } = useHomeLinkFallback(() => props.homeLink)

	const groupSecondaryLogo = computed(() => {
		return secondaryLogoIsDecorative.value && !slots.default && logoContainerComponent.value !== 'div'
	})

	// Le lien porte les informations des logos effectivement rendus dans son contenu.
	const homeLinkLabel = computed(() => {
		const brand = groupSecondaryLogo.value ? secondaryLogo.value?.alt : undefined
		const primaryLogoLabels = avatar.value
			? []
			: [
				isCompteAmeliMobile.value ? undefined : logoLocales.organism,
				logoLocales.assuranceMaladie,
				isRisquePro.value ? logoLocales.risquePro : undefined,
				!hideSignature.value && !isRisquePro.value ? logoLocales.signature : undefined,
			]
		const parts: string[] = []
		for (const part of [props.homeLink?.ariaLabel, brand, ...primaryLogoLabels, locales.value.homeLinkLabel]) {
			const label = part?.trim()
			if (label && !parts.some(existing => existing.toLocaleLowerCase().includes(label.toLocaleLowerCase()))) {
				parts.push(label)
			}
		}
		return parts.join(', ')
	})

	const avatar = computed(() => {
		return props.reduceLogo ? hasSecondaryLogo.value : false
	})

	const hasBrandSlot = computed(() => {
		return Boolean(slots['brand-content'])
	})

	const showBrandContent = computed(() => {
		return Boolean(
			service.value.title || service.value.subTitle || hasBrandSlot.value || hasSecondaryLogo.value,
		)
	})

	const showDivider = computed(() => {
		if (props.reduceLogo) {
			return false
		}

		return showBrandContent.value
	})

	const showServiceSubTitle = computed(() => {
		return Boolean(
			service.value.title && service.value.subTitle && !props.mobileVersion,
		)
	})

	const dividerColor = computed(() => {
		switch (props.theme) {
		case 'cnam':
		case 'ameli-pro':
			return cnamLightTheme.secondary
		case 'compte-entreprise':
			return cnamLightTheme.risquePro
		default:
			return cnamLightTheme.primary
		}
	})

	const dividerDimensions = computed(() => {
		if (props.mobileVersion) {
			return hasSecondaryLogo.value
				? dividerDimensionsMapping.xSmall
				: dividerDimensionsMapping.small
		}
		return dividerDimensionsMapping.normal
	})

	const logoSize = computed(() => {
		if (props.mobileVersion) {
			return hasSecondaryLogo.value
				? LogoSize.X_SMALL
				: LogoSize.SMALL
		}
		return LogoSize.NORMAL
	})
</script>

<template>
	<component
		:is="groupSecondaryLogo ? logoContainerComponent : 'div'"
		v-bind="groupSecondaryLogo ? homeLinkAttrs : {}"
		:aria-label="groupSecondaryLogo ? homeLinkLabel : undefined"
		:class="{ 'vd-home-link flex-nowrap': groupSecondaryLogo, 'flex-wrap': !groupSecondaryLogo }"
		:style="{ height: height }"
		class="vd-logo-brand-section d-flex"
	>
		<component
			:is="groupSecondaryLogo ? 'div' : logoContainerComponent"
			v-bind="groupSecondaryLogo ? {} : homeLinkAttrs"
			:aria-label="!groupSecondaryLogo && logoContainerComponent !== 'div' ? homeLinkLabel : undefined"
			class="vd-home-link"
		>
			<Logo
				:hide-signature="hideSignature"
				:hide-organism="isCompteAmeliMobile"
				:risque-pro="isRisquePro"
				:aria-hidden="logoContainerComponent === 'div' ? undefined : true"
				:avatar="avatar"
				:size="logoSize"
				:class="{ 'mr-2': avatar }"
			/>
		</component>

		<slot>
			<svg
				v-if="showDivider"
				:width="dividerDimensions.width"
				:style="{ height: dividerDimensions.height }"
				:fill="dividerColor"
				focusable="false"
				aria-hidden="true"
				xmlns="http://www.w3.org/2000/svg"
				viewBox="0 0 22 64"
				class="vd-divider"
			>
				<path d="M14.3 49.3c-.2 0-.4-.2-.4-.4V14.2c0-.2.2-.4.4-.4.3 0 .5.2.5.4v34.7c0 .2-.2.4-.5.4Z" />
			</svg>

			<div
				v-if="secondaryLogo"
				class="vd-home-link"
			>
				<img
					:src="secondaryLogo.src"
					:alt="groupSecondaryLogo ? '' : secondaryLogo.alt"
				>
			</div>

			<div
				v-else-if="showBrandContent"
				class="vd-title-container d-flex justify-center flex-column text-primary"
			>
				<slot name="brand-content">
					<SyHeading
						v-if="service.title"
						:class="{
							'vd-compte-entreprise-title': isCompteEntreprise,
							'vd-title text-caption text-md-subtitle-1 font-weight-medium': headingLevelTitle === 1,
							'vd-title text-caption font-weight-medium': headingLevelTitle !== 1,
						}"
						:level="headingLevelTitle"
					>
						<template v-if="typeof service.title === 'string'">
							<span>
								{{ service.title }}
							</span>
						</template>

						<template v-else>
							<span>
								{{ service.title.text }}
							</span>
							<span>
								{{ service.title.highlight }}
							</span>
						</template>
					</SyHeading>

					<SyHeading
						v-if="showServiceSubTitle"
						class="vd-title text-caption"
						:level="headingLevelSubtitle"
					>
						{{ service.subTitle }}
					</SyHeading>
				</slot>
			</div>
		</slot>
	</component>
</template>

<style lang="scss" scoped>
.vd-logo-brand-section {
	&.vd-home-link {
		width: max-content;

		.vd-home-link {
			height: 100%;
		}

		img {
			display: block;
		}
	}

	.vd-title-container {
		overflow: hidden;
	}

	:deep(.vd-title) {
		line-height: 1.45 !important;
	}

	.vd-compte-entreprise-title {
		font-weight: 700 !important;

		span {
			color: rgb(var(--v-theme-risque-pro));
		}
	}

	:deep(img) {
		width: auto;
		height: 100%;
		flex: none;
	}

	svg,
	.vd-home-link {
		flex: none;
	}

	// cursor: pointer uniquement quand le conteneur est interactif (a, router-link)
	a.vd-home-link,
	.vd-home-link[href] {
		cursor: pointer;
	}
}
</style>
