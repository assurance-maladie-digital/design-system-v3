import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { fn } from 'storybook/test'
import { VBtn } from 'vuetify/components'
import PageLayout from './PageLayout.vue'
import type { PageLayoutFooterProps, PageLayoutHeaderProps, PageLayoutUserMenuProps } from './types'

const header: PageLayoutHeaderProps = {
	serviceTitle: 'Mon espace',
	serviceSubtitle: 'Service de santé',
}

const userMenu: PageLayoutUserMenuProps = {
	fullName: 'Dr. Jean Dupont',
	additionalInformation: 'Cabinet médical',
	menuItems: [
		{ text: 'Mon profil', value: 'profil' },
		{ text: 'Paramètres', value: 'parametres' },
	],
}

const footer: PageLayoutFooterProps = {
	version: '3.0.0',
	a11yCompliance: 'partially-compliant',
}

const content = `<h2 class="text-h5 mb-4">Bienvenue dans votre espace professionnel</h2>
<p>
	Le lorem ipsum est, en imprimerie, une suite de mots sans signification utilisée
	à titre provisoire pour calibrer une mise en page.
</p>`

const indent = (code: string, spaces: number): string => code
	.split('\n')
	.map(line => `${' '.repeat(spaces)}${line}`)
	.join('\n')

const meta = {
	title: 'Composants/Layout/PageLayout',
	component: PageLayout,
	parameters: {
		design: null, // pas de maquette Figma pour ce composant
		layout: 'fullscreen',
	},
	argTypes: {
		'header': {
			control: 'object',
			description: 'Props transmises au `HeaderBar` (`serviceTitle`, `serviceSubtitle`, `homeLink`, `headingLevelTitle`, `sticky`, `hideWhenDown`, `homeAriaLabel`)',
			table: { category: 'props', type: { summary: 'PageLayoutHeaderProps' } },
		},
		'userMenu': {
			control: 'object',
			description: 'Props transmises au `UserMenuBtn`, plus `hideOnMobile`. Sans cette prop, aucun menu utilisateur n\'est affiché',
			table: { category: 'props', type: { summary: 'PageLayoutUserMenuProps | undefined' } },
		},
		'footer': {
			control: 'object',
			description: 'Props transmises au `FooterBar` (`version`, `a11yCompliance`, routes, liens…)',
			table: { category: 'props', type: { summary: 'PageLayoutFooterProps' } },
		},
		'container': {
			control: 'object',
			description: 'Props transmises au `PageContainer` (`size`, `spacing`, `color`)',
			table: { category: 'props', type: { summary: 'PageLayoutContainerProps' } },
		},
		'hideSkipLink': {
			control: 'boolean',
			description: 'Masque le lien d\'évitement vers le contenu principal',
			table: { category: 'props', type: { summary: 'boolean' }, defaultValue: { summary: 'false' } },
		},
		'locales': {
			control: 'object',
			description: 'Surcharge des libellés (`skipLinkLabel`)',
			table: { category: 'props', type: { summary: '{ skipLinkLabel?: string }' } },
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
		'header-side': {
			control: false,
			description: 'Remplace le menu utilisateur dans l\'en-tête (ex. bouton « Se connecter »)',
			table: { category: 'slots', type: { summary: 'VNode' } },
		},
		'header-append': {
			control: false,
			description: 'Contenu sous l\'en-tête (bandeau, navigation…)',
			table: { category: 'slots', type: { summary: 'VNode' } },
		},
		'custom-footer': {
			control: false,
			description: 'Remplace le `FooterBar`. Reçoit `{ width }` pour s\'aligner sur le contenu',
			table: { category: 'slots', type: { summary: '{ width: string }' } },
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
		'onFooter-event': {
			action: 'footer-event',
			description: 'Émis au clic sur un lien du `FooterBar`, avec le texte du lien',
			table: { category: 'events', type: { summary: '(item: string) => void' } },
		},
	},
	args: {
		'onLogout': fn(),
		'onFooter-event': fn(),
	},
} satisfies Meta<typeof PageLayout>

export default meta

type Story = StoryObj<typeof meta>

const defaultScript = `<script setup lang="ts">
	import { PageLayout } from '@cnamts/synapse'

	const menuItems = [
		{ text: 'Mon profil', value: 'profil' },
		{ text: 'Paramètres', value: 'parametres' },
	]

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
		:header="{ serviceTitle: 'Mon espace', serviceSubtitle: 'Service de santé' }"
		:user-menu="{ fullName: 'Dr. Jean Dupont', additionalInformation: 'Cabinet médical', menuItems }"
		:footer="{ version: '3.0.0', a11yCompliance: 'partially-compliant' }"
		@logout="onLogout"
	>
${indent(content, 2)}
	</PageLayout>
</template>`,
			},
			{ name: 'Script', code: defaultScript },
		],
	},
	args: { header, userMenu, footer },
	render: args => ({
		components: { PageLayout },
		setup: () => ({ args }),
		template: `<PageLayout v-bind="args">${content}</PageLayout>`,
	}),
}

export const WithoutUserMenu: Story = {
	parameters: {
		sourceCode: [
			{
				name: 'Template',
				code: `<template>
	<PageLayout
		:header="{ serviceTitle: 'Mon espace', serviceSubtitle: 'Service de santé' }"
		:footer="{ version: '3.0.0', a11yCompliance: 'partially-compliant' }"
	>
		<template #header-side>
			<VBtn
				color="primary"
				@click="onLogin"
			>
				Se connecter
			</VBtn>
		</template>
${indent(content, 2)}
	</PageLayout>
</template>`,
			},
			{
				name: 'Script',
				code: `<script setup lang="ts">
	import { PageLayout } from '@cnamts/synapse'
	import { VBtn } from 'vuetify/components'

	function onLogin(): void {
		// Redirection vers la page de connexion
	}
</script>`,
			},
		],
	},
	args: { header, footer },
	render: args => ({
		components: { PageLayout, VBtn },
		setup: () => ({ args }),
		template: `<PageLayout v-bind="args">
			<template #header-side>
				<VBtn color="primary">Se connecter</VBtn>
			</template>
			${content}
		</PageLayout>`,
	}),
}

const bannerTemplate = `<template #header-append>
	<div class="bg-primary d-flex align-center justify-center" style="min-height: 48px;">
		<p class="text-white font-weight-medium mb-0">Mon Espace Personnel</p>
	</div>
</template>`

export const WithHeaderAppend: Story = {
	parameters: {
		sourceCode: [
			{
				name: 'Template',
				code: `<template>
	<PageLayout
		:header="{ serviceTitle: 'Mon espace', serviceSubtitle: 'Service de santé' }"
		:user-menu="{ fullName: 'Dr. Jean Dupont', additionalInformation: 'Cabinet médical', menuItems }"
		:footer="{ version: '3.0.0', a11yCompliance: 'partially-compliant' }"
		@logout="onLogout"
	>
${indent(bannerTemplate, 2)}
${indent(content, 2)}
	</PageLayout>
</template>`,
			},
			{ name: 'Script', code: defaultScript },
		],
	},
	args: { header, userMenu, footer },
	render: args => ({
		components: { PageLayout },
		setup: () => ({ args }),
		template: `<PageLayout v-bind="args">${bannerTemplate}${content}</PageLayout>`,
	}),
}

export const HideUserMenuOnMobile: Story = {
	parameters: {
		sourceCode: [
			{
				name: 'Template',
				code: `<template>
	<PageLayout
		:header="{ serviceTitle: 'Mon espace', serviceSubtitle: 'Service de santé' }"
		:user-menu="{ fullName: 'Dr. Jean Dupont', additionalInformation: 'Cabinet médical', menuItems, hideOnMobile: true }"
		:footer="{ version: '3.0.0', a11yCompliance: 'partially-compliant' }"
		@logout="onLogout"
	>
${indent(content, 2)}
	</PageLayout>
</template>`,
			},
			{ name: 'Script', code: defaultScript },
		],
	},
	args: { header, userMenu: { ...userMenu, hideOnMobile: true }, footer },
	render: args => ({
		components: { PageLayout },
		setup: () => ({ args }),
		template: `<PageLayout v-bind="args">${content}</PageLayout>`,
	}),
}

const customFooterTemplate = `<template #custom-footer="{ width }">
	<footer
		class="bg-grey-lighten-3 pa-4 mx-auto"
		:style="{ width }"
	>
		<p class="mb-0">Pied de page personnalisé</p>
	</footer>
</template>`

export const CustomFooter: Story = {
	parameters: {
		sourceCode: [
			{
				name: 'Template',
				code: `<template>
	<PageLayout
		:header="{ serviceTitle: 'Mon espace', serviceSubtitle: 'Service de santé' }"
		:user-menu="{ fullName: 'Dr. Jean Dupont', additionalInformation: 'Cabinet médical', menuItems }"
		@logout="onLogout"
	>
${indent(customFooterTemplate, 2)}
${indent(content, 2)}
	</PageLayout>
</template>`,
			},
			{ name: 'Script', code: defaultScript },
		],
	},
	args: { header, userMenu },
	render: args => ({
		components: { PageLayout },
		setup: () => ({ args }),
		template: `<PageLayout v-bind="args">${customFooterTemplate}${content}</PageLayout>`,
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
