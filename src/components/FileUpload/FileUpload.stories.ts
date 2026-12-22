import { fn } from 'storybook/test'
import FileUpload from './FileUpload.vue'
import type { Meta, StoryObj } from '@storybook/vue3-vite'

import NotificationBar from '@/components/NotificationBar/NotificationBar.vue'
import { useNotificationService } from '@/services/NotificationService'
import { mdiCloudUpload } from '@mdi/js'
import { VIcon } from 'vuetify/components'
import { computed, ref } from 'vue'
import FileList from '../FileList/FileList.vue'

const meta = {
	title: 'Composants/Formulaires/FileUpload',
	component: FileUpload,
	argTypes: {
		'locales': {
			description: 'Surcharge des chaînes affichées à l\'utilisateur (titres, boutons, messages d\'erreur liés au téléversement). Les valeurs par défaut sont définies dans le fichier `locales.ts` du composant. La prop accepte un objet partiel : seules les clés renseignées surchargent les valeurs par défaut, le reste est conservé.',
			control: 'object',
			table: {
				type: { summary: 'object', detail: `{
	fileUploadTitle: string,
	or: string,
	chooseFile: (multiple: boolean) => string,
	infoText: (max: string, ext: string[]) => string,
	fileSizeUnits: unknown[],
	dropFilesHere: (multiple: boolean) => string,
	errorSize: (fileName: string, max: string) => string,
	errorExtension: (fileName: string, ext: string[]) => string,
}` },
				category: 'props',
			},
		},
		'modelValue': {
			description: 'La/Les fichiers de l\'utilisateur',
			control: 'file',
			table: {
				type: {
					summary: 'File[]',
				},
				disable: false,
				category: 'props',
			},
		},
		'disabled': {
			description: 'Désactive le champ',
			control: 'boolean',
			table: {
				type: {
					summary: 'boolean',
				},
				defaultValue: {
					summary: 'false',
				},
			},
		},
		'multiple': {
			description: 'Autorise l\'envoi de plusieurs fichiers',
			control: 'boolean',
			table: {
				type: {
					summary: 'boolean',
				},
				defaultValue: {
					summary: 'false',
				},
			},
		},
		'fileSizeMax': {
			description: 'Taille maximale des fichiers en octets',
			control: 'number',
			table: {
				type: {
					summary: 'number',
				},
				defaultValue: {
					summary: '10485760',
				},
			},
		},
		'fileSizeUnits': {
			description: 'Unité de taille des fichiers',
			control: 'object',
			table: {
				type: {
					summary: 'string[]',
				},
				defaultValue: {
					summary: '[\'o\', \'Ko\', \'Mo\', \'Go\', \'To\']',
				},
			},
		},
		'allowedExtensions': {
			description: 'Extensions de fichiers autorisées, un tableau vide autorise toutes les extensions',
			control: 'object',
			table: {
				type: {
					summary: 'string[]',
				},

				defaultValue: {
					summary: '[\'pdf\', \'jpg\', \'jpeg\', \'png\']',
				},
			},
		},
		'maxWidth': {
			description: 'Largeur maximale du composant',
			control: 'text',
			table: {
				type: {
					summary: 'number | string',
				},
				category: 'props',
			},
		},
		'minWidth': {
			description: 'Largeur minimale du composant',
			control: 'text',
			table: {
				type: {
					summary: 'number | string',
				},
				category: 'props',
			},
		},
		'width': {
			description: 'Largeur du composant',
			control: 'text',
			table: {
				type: {
					summary: 'number | string',
				},
				category: 'props',
			},
		},
		'onUpdate:modelValue': {
			description: 'Événement émis lorsqu\'un fichier est ajouté ou supprimé',
			table: {
				type: {
					summary: 'File[]',
				},
				category: 'events',
			},
		},
		'onError': {
			description: 'Événement émis lorsqu\'une erreur de validation survient',
			table: {
				type: {
					summary: 'string[]',
				},
				category: 'events',
			},
		},
		'default': {
			description: 'Intérieur de champ',
			control: 'text',
			table: {
				category: 'slots',
				type: {
					summary: undefined,
				},
			},
		},
		'icon': {
			description: 'Icône supérieur',
			control: 'text',
			table: {
				category: 'slots',
				type: {
					summary: undefined,
				},
			},
		},
		'action-text': {
			description: 'Texte de l\'appel à l\'action',
			control: 'text',
			table: {
				category: 'slots',
				type: {
					summary: undefined,
				},
			},
		},
		'or': {
			description: 'Texte de séparation entre le cta et le bouton',
			control: 'text',
			table: {
				category: 'slots',
				type: {
					summary: undefined,
				},
			},
		},
		'button-text': {
			description: 'Texte du bouton',
			control: 'text',
			table: {
				category: 'slots',
				type: {
					summary: undefined,
				},
			},
		},
	},
	parameters: {
		design: { url: 'https://www.figma.com/design/m2tWjSODYdgi5POFx0cmJr/Synapse?node-id=22777-64285' },
		controls: {
			exclude: ['error', 'update:modelValue', 'slotName'],
		},
		docs: {
			controls: {
				sort: 'requiredFirst',
			},
		},
	},
} satisfies Meta<typeof FileUpload>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
	args: {
		'modelValue': [],
		'multiple': false,
		'onUpdate:modelValue': fn(),
		'onError': fn(),
	},
	render: args => ({
		components: { FileUpload },
		setup() {
			return { args }
		},
		template: `<div>
			<FileUpload
				v-model="args.modelValue"
				v-bind="args"
			/>
			<ul class="ma-2">
				<li v-for="file in args.modelValue" :key="file.name">{{ file.name }}</li>
			</ul>
		</div>`,
	}),
	parameters: {
		sourceCode: [
			{
				name: 'Template',
				code: `
<template>
	<main>
		<FileUpload
			v-model="modelValue"
		/>
		<ul class="ma-2">
			<li v-for="file in modelValue" :key="file.name">{{ file.name }}</li>
		</ul>
	</main>
</template>
				`,
			},
			{
				name: 'Script',
				code: `
<script setup lang="ts">
	import { FileUpload } from '@cnamts/synapse'
	import { ref } from 'vue'

	const modelValue = ref<File[]>([])

</script>
				`,
			},
		],
	},
}

export const MultipleFiles: Story = {
	args: {
		'modelValue': [],
		'multiple': true,
		'onUpdate:modelValue': fn(),
		'onError': fn(),
	},
	render: args => ({
		components: { FileUpload, NotificationBar },
		setup() {
			const { addNotification } = useNotificationService()
			const sendError = (e: string[]) => {
				addNotification({
					id: Date.now().toString(),
					message: e.join(', '),
					type: 'error',
					timeout: -1,
				})
			}
			return { args, sendError }
		},
		template: `<div>
			<NotificationBar />
			<FileUpload
				v-model="args.modelValue"
				v-bind="args"
				@error="sendError"
			/>
			<ul class="ma-2">
				<li v-for="file in args.modelValue" :key="file.name">{{ file.name }}</li>
			</ul>
		</div>`,
	}),
	parameters: {
		sourceCode: [
			{
				name: 'Template',
				code: `
<template>
	<div>
		<FileUpload
			v-model="files"
			:multiple="true"
			@error="sendError"
		/>
		<ul class="ma-2">
			<li v-for="file in files" :key="file.name">{{ file.name }}</li>
		</ul>
		<NotificationBar />
	</div>
</template>
				`,
			},
			{
				name: 'Script',
				code: `
<script setup lang="ts">
	import { FileUpload, NotificationBar, useNotificationService } from '@cnamts/synapse'
	import { ref } from 'vue'

	const files = ref<File[]>([])

	const { addNotification } = useNotificationService()
	const sendError = (e: string[]) => {
		addNotification({
			id: Date.now().toString(),
			message: e.join(', '),
			type: 'error',
			timeout: -1,
		})
	}

</script>
				`,
			},
		],
	},
}

export const Customization: Story = {
	args: {
		'modelValue': [],
		'onUpdate:modelValue': fn(),
		'onError': fn(),
		'width': '50%',
		'minWidth': '300px',
		'maxWidth': '600px',
	},
	render: args => ({
		components: { FileUpload, VIcon },
		setup() {
			return { args, uploadIcon: mdiCloudUpload }
		},
		template: `<div>
			<FileUpload
				v-model="args.modelValue"
				v-bind="args"
				class="bg-primary elevation-3 px-4 py-3 border-0 rounded-0"
			>
				<span class="d-flex align-center text-white">
					<VIcon
						size="25"
						color="white"
						class="mr-4"
					>
						{{ uploadIcon }}
					</VIcon>

					Sélectionner un fichier
				</span>
			</FileUpload>
			<ul class="ma-2">
				<li v-for="file in args.modelValue" :key="file.name">{{ file.name }}</li>
			</ul>
		</div>`,
	}),
	parameters: {
		sourceCode: [
			{
				name: 'Template',
				code: `
<template>
	<div>
		<FileUpload
			v-model="files"
			width="50%"
			min-width="300px"
			max-width="600px"
			class="bg-primary elevation-3 px-4 py-3 border-0 rounded-0"
		>
			<span class="d-flex align-center text-white">
				<v-icon size="25" color="white" class="mr-4">
					{{ uploadIcon }}
				</v-icon>
				Sélectionner un fichier
			</span>
		</FileUpload>
		<ul class="ma-2">
			<li v-for="file in files" :key="file.name">{{ file.name }}</li>
		</ul>
	</div>
</template>
				`,
			},
			{
				name: 'Script',
				code: `
<script setup lang="ts">
	import { FileUpload } from '@cnamts/synapse'
	import { mdiCloudUpload } from '@mdi/js'
	import { ref } from 'vue'
	import { VIcon } from 'vuetify/components'

	const files = ref<File[]>([])

	const uploadIcon = mdiCloudUpload
</script>
				`,
			},
		],
	},
}

export const WithFileList: Story = {
	args: {
		'modelValue': [],
		'onUpdate:modelValue': fn(),
		'onError': fn(),
		'multiple': true,
	},
	render: args => ({
		components: { FileUpload, FileList },
		setup() {
			const model = ref<Array<File>>([])

			const uploadList = computed(
				() => model.value.map(item => ({
					id: item.name,
					title: item.name,
					state: 'success',
				})),
			)

			function removeFile(itemToRemove: { id: string }) {
				model.value = model.value.filter(item => item.name !== itemToRemove.id)
			}
			return { args, uploadList, removeFile, model }
		},
		template: `<div style="max-width: 600px">
			<FileUpload
				v-bind="args"
				v-model="model"
			/>
			<FileList
				:uploadList="uploadList"
				@delete="removeFile"
			/>
		</div>`,
	}),
	parameters: {
		sourceCode: [
			{
				name: 'Template',
				code: `
<template>
	<div style="max-width: 600px">
		<FileUpload
			v-model="model"
			:multiple="true"
		/>
		<FileList
			:uploadList="uploadList"
			@delete="removeFile"
		/>
	</div>
</template>
				`,
			},
			{
				name: 'Script',
				code: `
<script setup lang="ts">
	import { FileUpload, FileList } from '@cnamts/synapse'
	import { ref, computed } from 'vue'

	const model = ref<Array<File>>([])
	const uploadList = computed(
		() => model.value.map(item => ({
			id: item.name,
			title: item.name,
			state: 'success',
		})),
	)

	function removeFile(itemToRemove: { id: string }) {
		model.value = model.value.filter(file => file.name !== itemToRemove.id)
	}
</script>
				`,
			},
		],
	},
}
