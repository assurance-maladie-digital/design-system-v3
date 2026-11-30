<script setup lang="ts">
	import { LogoSize } from '@/components/Logo/LogoSize'
	import { cnamLightTheme } from '@/designTokens/tokens/cnam/cnamLightTheme'
	import { computed } from 'vue'
	import Logo from '../Logo/Logo.vue'
	import { computeLogoLabel } from '../Logo/logoLabel'
	import { dividerDimensionsMapping } from './dividerDimensionsMapping'
	import { locales as defaultLocales } from './locales'
	import { secondaryLogoMapping } from './secondaryLogoMapping'
	import type { Theme } from './types'
	import SyHeading from '@/components/SyHeading/SyHeading.vue'
	import { useLocales } from '@/composables/useLocales'
	import { useHomeLinkFallback, type HomeLink } from '@/composables/useHomeLinkFallback'
	import type { DeepPartial } from '@/utils/locales/mergeLocales'

	const props = withDefaults(
		defineProps<{
			theme?: Theme
			serviceTitle?: string
			serviceSubTitle?: string
			mobileVersion?: boolean
			reduceLogo?: boolean
			homeLink?: HomeLink
			headingLevelTitle?: 1 | 2 | 3 | 4 | 5 | 6
			headingLevelSubtitle?: 1 | 2 | 3 | 4
			locales?: DeepPartial<typeof defaultLocales>
		}>(), {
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
		})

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
			return secondaryLogoMapping[props.theme as keyof typeof secondaryLogoMapping]
		}
		return null
	})

	const hasSecondaryLogo = computed(() => {
		return Boolean(secondaryLogo.value)
	})

	const hasSecondaryLogoLink = computed(() => {
		return (
			props.theme === 'ameli-pro'
			|| props.theme === 'ameli'
		)
	})

	const { containerComponent: logoContainerComponent, linkAttrs: homeLinkAttrs } = useHomeLinkFallback(() => props.homeLink)

	// Le conteneur est un vrai lien (`a`/`router-link`) ou un simple `<div>` quand il n'y a pas de lien.
	const isHomeLink = computed(() => logoContainerComponent.value !== 'div')

	// Les logos de marque secondaire liés (ameli, ameli-pro) partagent le lien d'accueil :
	// un seul lien évite deux tabulations et deux annonces « retour accueil » consécutives.
	// Comme avant, un slot par défaut fourni remplace le séparateur et le logo secondaire.
	const secondaryLogoInHomeLink = computed(() => {
		return hasSecondaryLogoLink.value && hasSecondaryLogo.value && !slots.default
	})

	const avatar = computed(() => {
		return props.reduceLogo ? hasSecondaryLogo.value : false
	})

	// Texte restitué par le logo principal, calculé comme dans Logo.vue selon les
	// variantes d'affichage (avatar, signature cachée, organisme caché, risque-pro).
	const mainLogoLabel = computed(() => {
		return computeLogoLabel({
			avatar: avatar.value,
			hideSignature: hideSignature.value,
			hideOrganism: isCompteAmeliMobile.value,
			risquePro: isRisquePro.value,
		})
	})

	// Le nom accessible du lien d'accueil est porté par le lien (aria-label), pas par l'image.
	// WCAG 2.5.3 (Label in Name) : il contient, dans l'ordre du DOM, les textes visibles
	// du lien — le texte du logo principal, puis celui du logo secondaire (« AmeliPro »,
	// « ameli.fr ») quand il est fusionné dans le lien — puis le `ariaLabel` éventuel
	// et le libellé générique (une concaténation naïve produisait « undefined Retour … »).
	const homeLinkLabel = computed(() => {
		return [
			mainLogoLabel.value,
			secondaryLogoInHomeLink.value ? secondaryLogo.value?.alt : undefined,
			props.homeLink?.ariaLabel ?? props.homeLink?.['aria-label'],
			locales.value.homeLinkLabel,
		]
			.filter(Boolean)
			.join(' ')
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
	<div
		:style="{ height: height }"
		class="vd-logo-brand-section d-flex flex-wrap"
	>
		<component
			:is="logoContainerComponent"
			v-bind="homeLinkAttrs"
			:aria-label="isHomeLink ? homeLinkLabel : undefined"
			class="vd-home-link"
		>
			<Logo
				:hide-signature="hideSignature"
				:hide-organism="isCompteAmeliMobile"
				:risque-pro="isRisquePro"
				:avatar="avatar"
				:size="logoSize"
				:class="{ 'mr-2': avatar }"
			/>

			<!-- Logo de marque secondaire lié (ameli, ameli-pro) : fusionné dans le lien d'accueil -->
			<template v-if="secondaryLogoInHomeLink">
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
				<img
					:src="secondaryLogo!.src"
					:alt="isHomeLink ? '' : secondaryLogo!.alt"
				>
			</template>
		</component>

		<slot>
			<svg
				v-if="showDivider && !secondaryLogoInHomeLink"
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
				v-if="secondaryLogo && !hasSecondaryLogoLink"
				class="vd-home-link"
			>
				<img
					:src="secondaryLogo.src"
					:alt="secondaryLogo.alt"
				>
			</div>

			<div
				v-else-if="!secondaryLogo && showBrandContent"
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
	</div>
</template>

<style lang="scss" scoped>
.vd-logo-brand-section {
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

	// Le lien peut contenir le logo principal, le séparateur et le logo secondaire :
	// flex pour les aligner verticalement comme le faisait le conteneur externe.
	.vd-home-link {
		display: flex;
		align-items: center;
	}

	// cursor: pointer uniquement quand le conteneur est interactif (a, router-link)
	a.vd-home-link,
	.vd-home-link[href] {
		cursor: pointer;
	}
}
</style>
