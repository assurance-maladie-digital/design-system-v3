import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { fn } from 'storybook/test'
import PageLayout from './PageLayout.vue'
import type { PageLayoutUserMenuProps } from './types'

const userMenu: PageLayoutUserMenuProps = {
	fullName: 'Dr Georges Duval',
	additionalInformation: '68 av Roger Salengro\n01500 Ambérieu en Bugey',
	menuItems: [
		{ text: 'Mon profil', value: 'profil' },
		{ text: 'Paramètres', value: 'parametres' },
	],
}

const serviceName = 'NOM DU TÉLÉSERVICE'

const version = '0.0'

const meta = {
	title: 'Composants/Layout/PageLayout',
	component: PageLayout,
	parameters: {
		design: null, // pas de maquette Figma pour ce composant
		layout: 'fullscreen',
	},
	argTypes: {
		'userMenu': {
			control: 'object',
			description: 'Props transmises au `UserMenuBtn`, plus `hideOnMobile`. Sans cette prop, aucun menu utilisateur n\'est affiché',
			table: { category: 'props', type: { summary: 'PageLayoutUserMenuProps | undefined' } },
		},
		'serviceName': {
			control: 'text',
			description: 'Nom du téléservice, affiché en titre de niveau 1 dans le bandeau sous l\'en-tête. Sans cette prop, le bandeau n\'est pas affiché',
			table: { category: 'props', type: { summary: 'string | undefined' } },
		},
		'version': {
			control: 'text',
			description: 'Version de l\'application, affichée dans le pied de page. Sans cette prop, aucune version n\'est affichée',
			table: { category: 'props', type: { summary: 'string | undefined' } },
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
			description: 'Surcharge des libellés (`skipLinkLabel`, `backLabel`, `ameliProLogoAlt`, `phoneNumberAlt`)',
			table: { category: 'props', type: { summary: 'DeepPartial<typeof locales>' } },
		},
		'userMenuValue': {
			control: false,
			description: 'Élément sélectionné dans le menu utilisateur (`v-model:user-menu-value`)',
			table: { category: 'props', type: { summary: 'PageLayoutUserMenuItem | null' } },
		},
		'default': {
			control: false,
			description: 'Contenu principal, rendu dans `<main id="main">`',
			table: { category: 'slots', type: { summary: 'VNode' } },
		},
		'user-menu-header': {
			control: false,
			description: 'Transmis au slot `menu-header` du `UserMenuBtn`',
			table: { category: 'slots', type: { summary: 'VNode' } },
		},
		'user-menu-header-list-item': {
			control: false,
			description: 'Transmis au slot `header-list-item` du `UserMenuBtn` (bloc d\'identité en vue mobile)',
			table: { category: 'slots', type: { summary: 'VNode' } },
		},
		'onLogout': {
			action: 'logout',
			description: 'Émis au clic sur le bouton de déconnexion du menu utilisateur',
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
		'onLogout': fn(),
		'onBack': fn(),
		'onFooter-event': fn(),
	},
} satisfies Meta<typeof PageLayout>

export default meta

type Story = StoryObj<typeof meta>

const userMenuScript = `<script setup lang="ts">
	import { PageLayout } from '@cnamts/synapse'

	const userMenu = {
		fullName: 'Dr Georges Duval',
		additionalInformation: '68 av Roger Salengro\\n01500 Ambérieu en Bugey',
		menuItems: [
			{ text: 'Mon profil', value: 'profil' },
			{ text: 'Paramètres', value: 'parametres' },
		],
	}

	function onBack(): void {
		// Retour à la page précédente
	}

	function onLogout(): void {
		// Déconnexion de l'utilisateur
	}
</script>`

export const Default: Story = {
	parameters: {
		sourceCode: [
			{
				name: 'Template',
				code: `<template>
	<PageLayout
		:user-menu="userMenu"
		service-name="NOM DU TÉLÉSERVICE"
		version="0.0"
		@back="onBack"
		@logout="onLogout"
	/>
</template>`,
			},
			{ name: 'Script', code: userMenuScript },
		],
	},
	args: { userMenu, serviceName, version },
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
		service-name="NOM DU TÉLÉSERVICE"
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
	args: { serviceName },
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
		:user-menu="userMenu"
		@logout="onLogout"
	>
		<h1>Titre de la page</h1>
	</PageLayout>
</template>`,
			},
			{
				name: 'Script',
				code: `<script setup lang="ts">
	import { PageLayout } from '@cnamts/synapse'

	const userMenu = {
		fullName: 'Dr Georges Duval',
		additionalInformation: '68 av Roger Salengro\\n01500 Ambérieu en Bugey',
	}

	function onLogout(): void {
		// Déconnexion de l'utilisateur
	}
</script>`,
			},
		],
	},
	args: { userMenu: { fullName: userMenu.fullName, additionalInformation: userMenu.additionalInformation } },
	render: args => ({
		components: { PageLayout },
		setup: () => ({ args }),
		template: '<PageLayout v-bind="args"><h1>Titre de la page</h1></PageLayout>',
	}),
}

export const HideUserMenuOnMobile: Story = {
	parameters: {
		sourceCode: [
			{
				name: 'Template',
				code: `<template>
	<PageLayout
		:user-menu="{ ...userMenu, hideOnMobile: true }"
		service-name="NOM DU TÉLÉSERVICE"
		@back="onBack"
		@logout="onLogout"
	/>
</template>`,
			},
			{ name: 'Script', code: userMenuScript },
		],
	},
	args: { userMenu: { ...userMenu, hideOnMobile: true }, serviceName },
	render: args => ({
		components: { PageLayout },
		setup: () => ({ args }),
		template: '<PageLayout v-bind="args" />',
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
