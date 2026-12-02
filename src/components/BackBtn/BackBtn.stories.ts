import type { Meta, StoryObj } from '@storybook/vue3-vite'

import BackBtn from './BackBtn.vue'
import SyAlert from '@/components/SyAlert/SyAlert.vue'

import { VSheet } from 'vuetify/components'
import '../../stories/styles/shared.css'

const meta = {
	title: 'Composants/Boutons/BackBtn',
	component: BackBtn,
	parameters: {
		design: { url: 'https://www.figma.com/design/m2tWjSODYdgi5POFx0cmJr/Synapse?node-id=4185-7659' },
		layout: 'fullscreen',
	},
	argTypes: {
		dark: {
			control: 'boolean',
		},
		hideBackIcon: {
			control: 'boolean',
		},
		locales: {
			description: 'Surcharge des chaînes affichées à l\'utilisateur (libellé du bouton). Les valeurs par défaut sont définies dans le fichier `locales.ts` du composant. La prop accepte un objet partiel : seules les clés renseignées surchargent les valeurs par défaut, le reste est conservé.',
			control: 'object',
			table: {
				type: { summary: 'object', detail: `{
	label: string,
}` },
				category: 'props',
			},
		},
		color: {
			control: { type: 'text' },
			description: 'Couleur du texte du text et icone parmi la palette du thème.',
			table: {
				type: {
					summary: 'string',
				},
			},
		},
		backgroundColor: {
			control: { type: 'text' },
			description: 'Couleur de fond du bouton parmi la palette du thème.',
			table: {
				type: {
					summary: 'string',
				},
				defaultValue: {
					summary: 'white',
				},
			},
		},
	},
} as Meta<typeof BackBtn>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
	parameters: {
		sourceCode: [
			{
				name: 'Template',
				code: `<template>
	<VSheet class="pa-4">
		<BackBtn />
	</VSheet>
</template>
				`,
			},
			{
				name: 'Script',
				code: `<script setup lang="ts">
	import { BackBtn } from '@cnamts/synapse'
</script>
				`,
			},
		],
	},
	args: {
		dark: false,
	},
	render: (args) => {
		return {
			components: { BackBtn, VSheet },
			setup() {
				return { args }
			},
			template: `
				<VSheet
					v-if="args.dark"
					color="primary"
					class="pa-4"
				>
					<BackBtn v-bind="args" />
					</VSheet>
					<VSheet
						v-else
						class="pa-4"
					>
					<BackBtn v-bind="args" />
				</VSheet>
			`,
		}
	},
}

export const Dark: Story = {
	parameters: {
		sourceCode: [
			{
				name: 'Template',
				code: `<template>
	<VSheet color="primary" class="pa-4">
		<BackBtn dark />
	</VSheet>
</template>
				`,
			},
			{
				name: 'Script',
				code: `<script setup lang="ts">
	import { BackBtn } from '@cnamts/synapse'
</script>
				`,
			},
		],
	},
	args: {
		dark: true,
	},
	render: (args) => {
		return {
			components: { BackBtn, VSheet },
			setup() {
				return { args }
			},
			template: `
				<VSheet
					color="primary"
					class="pa-4"
				>
				<BackBtn v-bind="args" />
				</VSheet>
			`,
		}
	},
}

export const HideBackIcon: Story = {
	parameters: {
		sourceCode: [
			{
				name: 'Template',
				code: `<template>
	<VSheet class="pa-4">
		<BackBtn hide-back-icon />
	</VSheet>
</template>
				`,
			},
			{
				name: 'Script',
				code: `<script setup lang="ts">
	import { BackBtn } from '@cnamts/synapse'
</script>
				`,
			},
		],
	},
	args: {
		hideBackIcon: true,
	},
	render: (args) => {
		return {
			components: { BackBtn },
			setup() {
				return { args }
			},
			template: `
				<VSheet class="pa-4">
					<BackBtn v-bind="args" />
				</VSheet>
			`,
		}
	},
}

export const DarkAndHideBackIcon: Story = {
	parameters: {
		sourceCode: [
			{
				name: 'Template',
				code: `<template>
	<VSheet 
		color="primary"
		class="pa-4"
	>
		<BackBtn
			dark 
			hide-back-icon 
		/>
	</VSheet>
</template>
				`,
			},
			{
				name: 'Script',
				code: `<script setup lang="ts">
	import { BackBtn } from '@cnamts/synapse'
</script>
				`,
			},
		],
	},
	args: {
		dark: true,
		hideBackIcon: true,
	},
	render: (args) => {
		return {
			components: { BackBtn },
			setup() {
				return { args }
			},
			template: `
				<VSheet
					color="primary"
					class="pa-4"
				>
				<BackBtn v-bind="args" />
				</VSheet>
			`,
		}
	},
}

export const Info: Story = {
	render: (args) => {
		return {
			components: { SyAlert },
			setup() {
				return { args }
			},
			template: `
				<SyAlert v-model="args.modelValue" :type="args.type" :variant="tonal" :closable="false">
					<template #default>Par défaut, le composant BackBtn n'effectue aucune action, vous devez
						implémenter une redirection ou une action lors du clic sur le bouton.
					</template>
				</SyAlert>
			`,
		}
	},
	tags: ['!dev', '!manifest'],
}
