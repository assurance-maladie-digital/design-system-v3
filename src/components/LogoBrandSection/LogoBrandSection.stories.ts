import type { Meta, StoryObj } from '@storybook/vue3-vite'
import LogoBrandSection from './LogoBrandSection.vue'

const meta = {
	title: 'Composants/Données/LogoBrandSection',
	component: LogoBrandSection,
	parameters: {
		design: { url: 'https://www.figma.com/design/m2tWjSODYdgi5POFx0cmJr/Synapse?node-id=350-7580' },
	},
	argTypes: {
		'locales': {
			description: 'Surcharge des chaînes affichées à l\'utilisateur (libellés des logos, lien d\'accueil et titre du compte entreprise). Les valeurs par défaut sont définies dans le fichier `locales.ts` du composant. La prop accepte un objet partiel : seules les clés renseignées surchargent les valeurs par défaut, le reste est conservé. `homeLinkPrefix` est conservé pour compatibilité mais ne produit plus de libellé secondaire.',
			control: 'object',
			table: {
				type: { summary: 'object', detail: `{
	homeLinkPrefix: string,
	logoCnam: string,
	logoAmeli: string,
	logoAmeliPro: string,
	logoCompteAmeli: string,
	compteEntreprise: {
		title: {
			text: string,
			highlight: string,
		},
		subTitle: string,
	},
	homeLinkLabel: string,
}` },
				category: 'props',
			},
		},
		'headingLevelTitle': {
			control: {
				type: 'select',
			},
			options: [1, 2, 3, 4, 5, 6],
			description: 'Le niveau de titre pour le serviceTitle.',
		},
		'headingLevelSubtitle': {
			control: {
				type: 'select',
			},
			options: [1, 2, 3, 4, 5, 6],
			description: 'Le niveau de titre pour le serviceSubTitle.',
		},
		'theme': {
			description: 'Applique un preset de style à la section.',
			control: {
				type: 'select',
			},
			options: [
				'ameli',
				'ameli-pro',
				'cnam',
				'compte-ameli',
				'compte-entreprise',
				'default',
				'risque-pro',
			],
		},
		'serviceTitle': {
			description: 'Le titre du service (titre de niveau 1).',
		},
		'serviceSubTitle': {
			description: 'Le sous-titre du service (titre de niveau 2).',
		},
		'mobileVersion': {
			control: {
				type: 'boolean',
			},
			description: 'Affiche la version mobile.',
		},
		'reduceLogo': {
			control: {
				type: 'boolean',
			},
			description: 'Affiche la version Avatar du logo de l’Assurance Maladie s’il y a une marque secondaire. Sinon, masque la signature.<br> Déprécié, la ronde seule ne devrait plus être utilisée.',
		},
		'homeLink': {
			description: 'Le lien vers la page d’accueil. Fournir un objet vide pour désactiver le lien. Le nom accessible combine ariaLabel, les textes visibles des logos et locales.homeLinkLabel, séparés par des virgules. Une marque déjà présente dans ariaLabel est omise.',
			table: {
				type: {
					summary: '{ href?: string, to?: RouteLocationRaw, ariaLabel?: string }',
				},
				defaultValue: { summary: `{ href: '/'}` },
			},
		},
		'default': {
			control: {
				type: 'text',
			},
			description: 'Slot pour remplacer le contenu et afficher une marque partenaire.',
			table: {
				type: {
					summary: '{}',
				},
			},
		},
		'brand-content': {
			control: {
				type: 'text',
			},
			description: 'Slot pour personnaliser le contenu de la marque.',
			table: {
				type: {
					summary: '{}',
				},
			},
		},
	},
	args: {
		theme: 'default',
		headingLevelSubtitle: 2,
		headingLevelTitle: 1,
	},
} satisfies Meta<typeof LogoBrandSection>

export default meta

type Story = StoryObj<typeof LogoBrandSection>

export const Default: Story = {
	args: {
		headingLevelSubtitle: 2,
		headingLevelTitle: 1,
		serviceTitle: 'Synapse',
		serviceSubTitle: 'Documentation du Design System',
	},
	parameters: {
		sourceCode: [
			{
				name: 'Template',
				code: `
				<template>
					<LogoBrandSection
						:heading-level-title="headingLevelTitle"
						:heading-level-subtitle="headingLevelSubtitle"
						service-title="Synapse"
						service-sub-title="Documentation du Design System"
					/>
				</template>
				`,
			},
			{
				name: 'Script',
				code: `
				<script setup lang="ts">
					import { LogoBrandSection } from '@cnamts/synapse'
				</script>
				`,
			},
		],
	},
}

export const WithBrand: Story = {
	args: {
		serviceTitle: 'Synapse',
		serviceSubTitle: ' Documentation du Design System',
		headingLevelTitle: 1,
		headingLevelSubtitle: 2,
	},
	render: (args) => {
		return {
			components: { LogoBrandSection },
			setup() {
				return { args }
			},
			template: `
				<LogoBrandSection v-bind="args">
					<img
						src="/logo-msa.svg"
						alt="MSA, sécurité sociale agricole : santé, famille, retraite, services"
						width="115px"
						height="52px"
						class="ml-8 my-auto"
					/>
				</LogoBrandSection>
			`,
		}
	},
	parameters: {
		sourceCode: [
			{
				name: 'Template',
				code: `
				<template>
					<LogoBrandSection>
						<img src="/logo-msa.svg" alt="MSA, sécurité sociale agricole : santé, famille, retraite, services" width="115px" height="52px" class="ml-8 my-auto">
					</LogoBrandSection>
				</template>
				`,
			},
			{
				name: 'Script',
				code: `
				<script setup lang="ts">
					import { LogoBrandSection } from '@cnamts/synapse'
				</script>
				`,
			},
		],
	},
}

export const CustomHomeLink: Story = {
	args: {
		theme: 'ameli-pro',
		homeLink: { href: '/', ariaLabel: 'Accueil AmeliPro' },
		locales: { homeLinkLabel: 'Retour au portail' },
	},
}
