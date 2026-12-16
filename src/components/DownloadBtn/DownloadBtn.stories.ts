import { fn, userEvent, within } from 'storybook/test'
import type { Meta, StoryObj } from '@storybook/vue3-vite'
import axios from 'axios'
import { VSheet } from 'vuetify/components'
import DownloadBtn from './DownloadBtn.vue'
import NotificationBar from '../NotificationBar/NotificationBar.vue'
import { useNotificationService } from '@/services/NotificationService'

const meta = {
	title: 'Composants/Boutons/DownloadBtn',
	component: DownloadBtn,
	parameters: {
		design: { url: 'https://www.figma.com/design/m2tWjSODYdgi5POFx0cmJr/Synapse?node-id=4166-6691' },
		layout: 'fullscreen',
		controls: {
			exclude: ['getFileInfo', 'download', 'state', 'onError', 'onSuccess'],
		},
	},
	argTypes: {
		locales: {
			description: 'Surcharge des chaînes affichées à l\'utilisateur (texte affiché pendant le téléchargement). Les valeurs par défaut sont définies dans le fichier `locales.ts` du composant. La prop accepte un objet partiel : seules les clés renseignées surchargent les valeurs par défaut, le reste est conservé.',
			control: 'object',
			table: {
				type: { summary: 'object', detail: `{
	loader: string,
}` },
				category: 'props',
			},
		},
		default: {
			control: { type: 'text' },
			table: {
				category: 'slots',
			},
		},
		dark: {
			control: 'boolean',
			description: 'Applique le thème sombre.',
			table: {
				type: {
					summary: 'boolean',
				},
			},
		},
		filePromise: {
			control: false,
			description: 'Une fonction retournant une valeur de retour de Axios `Promise<AxiosResponse>`. <br>Exemple: `() => axios.get("https://run.mocky.io/v3/884c25f5-6dc2-4c01-b8d9-26c54042f94f")`',
			table: {
				category: 'props',
			},
		},
		fallbackFilename: {
			control: { type: 'text' },
			description: 'Le nom du fichier téléchargé si celui ci n\'est pas disponible dans la réponse.',
			table: {
				type: {
					summary: 'string',
				},
			},
		},
		vuetifyOptions: {
			control: { type: 'object' },
			description: 'Options pour personnaliser les composants Vuetify utilisés en interne.',
			table: {
				type: {
					summary: 'object',
					detail: `{
	btn: Record<string, any>,
	icon: Record<string, any>,
}`,
				},
				defaultValue: {
					summary: 'config',
					detail: ` {
	btn: {
		variant: 'outlined',
		color: 'primary',
		class: 'text-wrap',
		minHeight: '36px',
		height: 'auto',
	},
	icon: {
		color: 'primary',
		class: 'mr-3',
	},
}`,
				},
				category: 'props',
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
	args: {
		vuetifyOptions: {
			btn: {
				variant: 'outlined',
				color: 'primary',
				class: 'text-wrap',
				minHeight: '36px',
				height: 'auto',
			},
			icon: {
				color: 'primary',
				class: 'mr-3',
			},
		},
	},
	decorators: [() => ({ template: '<div class="pa-4"><story/></div>' })],
} satisfies Meta<typeof DownloadBtn>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
	parameters: {
		sourceCode: [
			{
				name: 'Template',
				code: `<template>
	<DownloadBtn
		:file-promise="download"
		@error="onError"
		@success="onSuccess"
	>
		Télécharger
	</DownloadBtn>
</template>
				`,
			},
			{
				name: 'Script',
				code: `<script setup lang="ts">
	import { DownloadBtn } from '@cnamts/synapse'
	import axios from 'axios'
	
	const download = () => {
        return axios.get('https://run.mocky.io/v3/884c25f5-6dc2-4c01-b8d9-26c54042f94f')
	}
	
	const onError = () => {}
	const onSuccess = () => {}
</script>
				`,
			},
		],
	},
	args: {
		filePromise: () => axios.get('https://run.mocky.io/v3/884c25f5-6dc2-4c01-b8d9-26c54042f94f'),
		default: 'Télécharger',
		onError: fn(),
		onSuccess: fn(),
	},
}

export const Error: Story = {
	parameters: {
		sourceCode: [
			{
				name: 'Template',
				code: `<template>
	<DownloadBtn
		:file-promise="download"
		@error="onError"
		@success="onSuccess"
	>
		Télécharger
	</DownloadBtn>
</template>
				`,
			},
			{
				name: 'Script',
				code: `<script setup lang="ts">
	import { DownloadBtn } from '@cnamts/synapse'
	import axios from 'axios'
	
	const download = () => {
        return axios.get('https://')
	}
	
	const onError = () => {}
	const onSuccess = () => {}
</script>
				`,
			},
		],
	},
	args: {
		filePromise: () => axios.get('https://'),
		default: 'Télécharger',
		onError: fn(),
		onSuccess: fn(),
	},
}

export const Loading: Story = {
	parameters: {
		sourceCode: [
			{
				name: 'Template',
				code: `<template>
	<DownloadBtn
		:file-promise="download"
		@error="onError"
		@success="onSuccess"
	>
		Télécharger
	</DownloadBtn>
</template>
				`,
			},
			{
				name: 'Script',
				code: `<script setup lang="ts">
	import { DownloadBtn } from '@cnamts/synapse'
	import axios from 'axios'
	
	const download = () => {
        return new Promise(() => { setTimeout(() => {}, 100000) })
	}
</script>
				`,
			},
		],
	},
	args: {
		filePromise: () => new Promise(() => { setTimeout(() => {}, 100000) }),
		default: 'Télécharger',
		onError: fn(),
		onSuccess: fn(),
	},
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement)
		const btn = canvas.getByRole('button')
		userEvent.click(btn)
	},
}

export const Dark: Story = {
	name: 'Dark theme',
	parameters: {
		sourceCode: [
			{
				name: 'Template',
				code: `<template>
	<VSheet color="primary" class="pa-4">
		<DownloadBtn
			dark
			:file-promise="download"
			@error="onError"
			@success="onSuccess"
		>
			Télécharger
		</DownloadBtn>
	</VSheet>
</template>
				`,
			},
			{
				name: 'Script',
				code: `<script setup lang="ts">
	import { DownloadBtn } from '@cnamts/synapse'
	import axios from 'axios'
	
	const download = () => {
        return new Promise(() => { setTimeout(() => {}, 100000) })
	}
	
	const onError = () => {}
	const onSuccess = () => {}
</script>
				`,
			},
		],
	},
	render: args => ({
		components: { VSheet, DownloadBtn },
		setup() {
			return { args }
		},
		template: `
			<VSheet color="primary" class="pa-4">
				<DownloadBtn v-bind="args">{{ args.default }}</DownloadBtn>
			</VSheet>
		`,
	}),
	args: {
		dark: true,
		filePromise: () => axios.get('https://run.mocky.io/v3/884c25f5-6dc2-4c01-b8d9-26c54042f94f'),
		default: 'Télécharger',
		onError: fn(),
		onSuccess: fn(),
	},
}

export const Notify: Story = {
	parameters: {
		sourceCode: [
			{
				name: 'Template',
				code: `<template>
	<div>
		<NotificationBar />
		<DownloadBtn
			:file-promise="download"
			@error="notify('Une error est survenue', 'error')"
			@success="notify('Votre attestation a été téléchargée', 'success')"
		>
			Télécharger
		</DownloadBtn>
	</div>
</template>
				`,
			},
			{
				name: 'Script',
				code: `<script setup lang="ts">
	import { DownloadBtn, NotificationBar } from '@cnamts/synapse'
	
	import axios from 'axios'
	
	const download = () => {
        return new Promise(() => { setTimeout(() => {}, 100000) })
	}
    
    const { addNotification } = useNotificationService()
    
    const notify = (message: string, type: 'error' | 'success') => {
		const notification = {
			id: Date.now().toString(),
			message,
			type,
			timeout: -1,
		}
		addNotification(notification)
	}
</script>
				`,
			},
		],
	},
	args: {
		filePromise: () => axios.get('https://run.mocky.io/v3/884c25f5-6dc2-4c01-b8d9-26c54042f94f'),
		default: 'Télécharger',
		onError: fn(),
		onSuccess: fn(),
	},
	name: 'Notification',
	render: args => ({
		components: { NotificationBar, DownloadBtn },
		setup() {
			const { addNotification } = useNotificationService()

			const notify = (message: string, type: 'error' | 'success') => {
				const notification = {
					id: Date.now().toString(),
					message,
					type,
					timeout: -1,
				}
				addNotification(notification)
			}
			return { args, notify }
		},
		template: `
			<div>
				<NotificationBar />
				<div class="d-flex">
					<DownloadBtn
						:file-promise="args.filePromise"
						:btn="{ color: 'primary'}"
						@error="notify('Une error est survenue', 'error')"
						@success="notify('Votre attestation a été téléchargée', 'success')"
					>
						{{ args.default }}
					</DownloadBtn>
				</div>
			</div>
		`,
	}),
}

export const Customization: Story = {
	name: 'Customisation',
	parameters: {
		sourceCode: [
			{
				name: 'Template',
				code: `<template>
	<DownloadBtn
		:file-promise="download"
		:vuetify-options="vuetifyOptions"
		@error="onError"
		@success="onSuccess"
	>
		Télécharger
	</DownloadBtn>
</template>
				`,
			},
			{
				name: 'Script',
				code: `<script setup lang="ts">
	import { DownloadBtn } from '@cnamts/synapse'
	import axios from 'axios'
	
	const download = () => {
        return axios.get('https://run.mocky.io/v3/884c25f5-6dc2-4c01-b8d9-26c54042f94f')
	}
	
	const onError = () => {}
	const onSuccess = () => {}
    
    const vuetifyOptions = {
		btn: {
			variant: 'flat',
			ripple: true,
			color: 'secondary',
		},
		icon: {
			class: 'ml-2 mr-2',
			color: 'white',
		},
	}
</script>
				`,
			},
		],
	},
	args: {
		filePromise: () => axios.get('https://run.mocky.io/v3/884c25f5-6dc2-4c01-b8d9-26c54042f94f'),
		default: 'Télécharger',
		onError: fn(),
		onSuccess: fn(),
		vuetifyOptions: {
			btn: {
				variant: 'flat',
				ripple: true,
				color: 'secondary',
			},
			icon: {
				class: 'ml-2 mr-2',
				color: 'white',
			},
		},
	},
}
