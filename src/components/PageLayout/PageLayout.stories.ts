import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { fn } from 'storybook/test'
import PageLayout from './PageLayout.vue'
import type { PageLayoutFooterInfos, PageLayoutHeaderInfos } from './types'

const headerInfos: PageLayoutHeaderInfos = {
	serviceName: 'PAM',
	homeHref: '/',
	userInformationSummaryInfos: {
		userName: 'John Doe',
		categorieSpecialite: 'Endocrinologue',
		nomCabinet: 'Polyclinique des nuages',
		adresseLigne1: '69 rue du Nirvana',
		adresseLigne2: '00 000 ESPACE',
	},
	userMenuInfos: {
		lastConnexion: 'le 22/10/2023 à 14h56',
		userMenuDetailsInfos: {
			userName: 'Mr John Doe',
			rpps: '14567892',
			adeli: '254685',
			email: 'mrJohnDoe@yahoo.fr',
		},
	},
}

const headerInfosCode = `{
		serviceName: 'PAM',
		homeHref: '/',
		userInformationSummaryInfos: {
			userName: 'John Doe',
			categorieSpecialite: 'Endocrinologue',
			nomCabinet: 'Polyclinique des nuages',
			adresseLigne1: '69 rue du Nirvana',
			adresseLigne2: '00 000 ESPACE',
		},
		userMenuInfos: {
			lastConnexion: 'le 22/10/2023 à 14h56',
			userMenuDetailsInfos: {
				userName: 'Mr John Doe',
				rpps: '14567892',
				adeli: '254685',
				email: 'mrJohnDoe@yahoo.fr',
			},
		},
	}`

const footerInfos: PageLayoutFooterInfos = {
	version: '0.1.0-SNAPSHOT',
	a11yCompliance: 'non-conforme',
	noSiteMap: true,
	aboutHref: '/inscription/#/apropos',
	configurationHref: '/inscription/#/aide?scroll=configuration',
	legalNoticeHref: '/inscription/#/mentionslegales',
	cguHref: '/inscription/#/cgu',
	noA11y: true,
	backOffice: false,
}

const footerInfosCode = `{
		version: '0.1.0-SNAPSHOT',
		a11yCompliance: 'non-conforme',
		noSiteMap: true,
		aboutHref: '/inscription/#/apropos',
		configurationHref: '/inscription/#/aide?scroll=configuration',
		legalNoticeHref: '/inscription/#/mentionslegales',
		cguHref: '/inscription/#/cgu',
		noA11y: true,
		backOffice: false,
	}`

const meta = {
	title: 'Composants/Layout/PageLayout',
	component: PageLayout,
	parameters: {
		design: null, // pas de maquette Figma pour ce composant
		layout: 'fullscreen',
	},
	argTypes: {
		'headerInfos': {
			control: 'object',
			description: 'Informations de l\'en-tête : `serviceName` (bandeau et titre de niveau 1), `homeHref` (lien du logo), `userInformationSummaryInfos` (menu utilisateur fermé) et `userMenuInfos` (menu utilisateur ouvert)',
			table: { category: 'props', type: { summary: 'PageLayoutHeaderInfos | undefined' } },
		},
		'mainId': {
			control: 'text',
			description: 'Identifiant du `<main>`, également utilisé comme cible du lien d\'évitement',
			table: { category: 'props', type: { summary: 'string' }, defaultValue: { summary: 'main' } },
		},
		'footerInfos': {
			control: 'object',
			description: 'Informations du pied de page : `version`, `a11yCompliance` (`non-conforme`, `partiellement-conforme` ou `conforme`), `aboutHref`, `configurationHref`, `legalNoticeHref`, `cguHref` (lien masqué sans href), `noSiteMap` (plan du site affiché seulement avec `false`, route `sitemap`), `noA11y` (masque le lien d\'accessibilité, route `a11yStatement`) et `backOffice`',
			table: { category: 'props', type: { summary: 'PageLayoutFooterInfos | undefined' } },
		},
		'contentColor': {
			control: 'text',
			description: 'Couleur de fond du contenu principal (couleur du thème ou valeur CSS)',
			table: { category: 'props', type: { summary: 'string' }, defaultValue: { summary: 'transparent' } },
		},
		'hideSkipLink': {
			control: 'boolean',
			description: 'Masque le lien d\'évitement vers le contenu principal',
			table: { category: 'props', type: { summary: 'boolean' }, defaultValue: { summary: 'false' } },
		},
		'locales': {
			control: 'object',
			description: 'Surcharge des libellés (`skipLinkLabel`, `backLabel`, `accountLabel`, `logoutLabel`, `rpps`, `adeli`, `email`, `lastConnexion`, `logoAlt`, `phoneNumberAlt`, `sitemapLabel`, `aboutLabel`, `configurationLabel`, `legalNoticeLabel`, `cguLabel`, `a11yLabel`, `a11yCompliance`)',
			table: { category: 'props', type: { summary: 'DeepPartial<typeof locales>' } },
		},
		'default': {
			control: false,
			description: 'Contenu principal, rendu dans `<main>` (identifiant `mainId`)',
			table: { category: 'slots', type: { summary: 'VNode' } },
		},
		'onAccount': {
			action: 'account',
			description: 'Émis au clic sur le bouton « Mon compte » du menu utilisateur',
			table: { category: 'events', type: { summary: '() => void' } },
		},
		'onLogout': {
			action: 'logout',
			description: 'Émis au clic sur le bouton « Déconnexion » du menu utilisateur',
			table: { category: 'events', type: { summary: '() => void' } },
		},
		'onBack': {
			action: 'back',
			description: 'Émis au clic sur le bouton « Précédent » du bandeau',
			table: { category: 'events', type: { summary: '() => void' } },
		},
		'onFooter-event': {
			action: 'footer-event',
			description: 'Émis au clic sur un lien du pied de page, avec le texte du lien',
			table: { category: 'events', type: { summary: '(item: string) => void' } },
		},
	},
	args: {
		'onAccount': fn(),
		'onLogout': fn(),
		'onBack': fn(),
		'onFooter-event': fn(),
	},
} satisfies Meta<typeof PageLayout>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
	parameters: {
		sourceCode: [
			{
				name: 'Template',
				code: `<template>
	<PageLayout
		:header-infos="headerInfos"
		:footer-infos="footerInfos"
		@back="onBack"
		@account="onAccount"
		@logout="onLogout"
	/>
</template>`,
			},
			{
				name: 'Script',
				code: `<script setup lang="ts">
	import { PageLayout, type PageLayoutFooterInfos, type PageLayoutHeaderInfos } from '@cnamts/synapse'

	const headerInfos: PageLayoutHeaderInfos = ${headerInfosCode}

	const footerInfos: PageLayoutFooterInfos = ${footerInfosCode}

	function onBack(): void {
		// Retour à la page précédente
	}

	function onAccount(): void {
		// Ouvrir le compte utilisateur
	}

	function onLogout(): void {
		// Déconnexion de l'utilisateur
	}
</script>`,
			},
		],
	},
	args: { headerInfos, footerInfos },
	render: args => ({
		components: { PageLayout },
		setup: () => ({ args }),
		template: '<PageLayout v-bind="args" />',
	}),
}

export const WithoutUserMenu: Story = {
	parameters: {
		sourceCode: [
			{
				name: 'Template',
				code: `<template>
	<PageLayout
		:header-infos="{ serviceName: 'PAM', homeHref: '/' }"
		:footer-infos="{ version: '0.1.0-SNAPSHOT' }"
		@back="onBack"
	/>
</template>`,
			},
			{
				name: 'Script',
				code: `<script setup lang="ts">
	import { PageLayout } from '@cnamts/synapse'

	function onBack(): void {
		// Retour à la page précédente
	}
</script>`,
			},
		],
	},
	args: { headerInfos: { serviceName: 'PAM', homeHref: '/' }, footerInfos: { version: '0.1.0-SNAPSHOT' } },
	render: args => ({
		components: { PageLayout },
		setup: () => ({ args }),
		template: '<PageLayout v-bind="args" />',
	}),
}

export const WithoutServiceName: Story = {
	parameters: {
		sourceCode: [
			{
				name: 'Template',
				code: `<template>
	<PageLayout
		:header-infos="headerInfos"
		:footer-infos="{ version: '0.1.0-SNAPSHOT' }"
		@account="onAccount"
		@logout="onLogout"
	>
		<h1>Titre de la page</h1>
	</PageLayout>
</template>`,
			},
			{
				name: 'Script',
				code: `<script setup lang="ts">
	import { PageLayout, type PageLayoutHeaderInfos } from '@cnamts/synapse'

	const headerInfos: PageLayoutHeaderInfos = {
		homeHref: '/',
		userInformationSummaryInfos: {
			userName: 'John Doe',
			categorieSpecialite: 'Endocrinologue',
		},
		userMenuInfos: {
			userMenuDetailsInfos: {
				userName: 'Mr John Doe',
				email: 'mrJohnDoe@yahoo.fr',
			},
		},
	}

	function onAccount(): void {
		// Ouvrir le compte utilisateur
	}

	function onLogout(): void {
		// Déconnexion de l'utilisateur
	}
</script>`,
			},
		],
	},
	args: {
		headerInfos: {
			homeHref: '/',
			userInformationSummaryInfos: { userName: 'John Doe', categorieSpecialite: 'Endocrinologue' },
			userMenuInfos: { userMenuDetailsInfos: { userName: 'Mr John Doe', email: 'mrJohnDoe@yahoo.fr' } },
		},
		footerInfos: { version: '0.1.0-SNAPSHOT' },
	},
	render: args => ({
		components: { PageLayout },
		setup: () => ({ args }),
		template: '<PageLayout v-bind="args"><h1>Titre de la page</h1></PageLayout>',
	}),
}

export const Empty: Story = {
	parameters: {
		sourceCode: [
			{
				name: 'Template',
				code: `<template>
	<PageLayout />
</template>`,
			},
			{
				name: 'Script',
				code: `<script setup lang="ts">
	import { PageLayout } from '@cnamts/synapse'
</script>`,
			},
		],
	},
	render: args => ({
		components: { PageLayout },
		setup: () => ({ args }),
		template: '<PageLayout v-bind="args" />',
	}),
}
