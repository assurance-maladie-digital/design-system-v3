import type { Meta, StoryObj } from '@storybook/vue3-vite'
import FileList from './FileList.vue'
import { fn } from 'storybook/test'
import { VIcon } from 'vuetify/components'
import { mdiCardAccountDetailsOutline, mdiCertificateOutline } from '@mdi/js'

const meta = {
	title: 'Composants/Données/FileList',
	component: FileList,
	argTypes: {
		'uploadList': {
			description: 'Liste des fichiers à uploader',
			control: 'object',
			table: {
				type: {
					summary: 'Object[]',
					detail: `Array<{
	id: string,
	title: string,
	state: 'initial' | 'success' | 'error' | 'loading'
	fileName?: string,
	optional?: boolean,
	progress?: number,
	showUploadBtn?: boolean
	showPreviewBtn?: boolean
	showDeleteBtn?: boolean
}>`,
				},
				category: 'props',
			},
		},
		'locales': {
			description: 'Surcharge des chaînes affichées à l\'utilisateur (libellés et messages liés aux documents). Les valeurs par défaut sont définies dans le fichier `locales.ts` du composant. La prop accepte un objet partiel : seules les clés renseignées surchargent les valeurs par défaut, le reste est conservé.',
			control: 'object',
			table: {
				type: { summary: 'object', detail: `{
	optionalDocument: string,
	see: string,
	delete: string,
	import: string,
	uploading: string,
	success: string,
	error: string,
	errorOccurred: string,
}` },
				category: 'props',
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
		'onUpload': {
			description: 'Événement déclenché lors du clic sur le bouton d\'upload',
			action: 'upload',
			table: {
				category: 'events',
				type: {
					summary: 'Object',
					detail: `{
	id: string,
	title: string,
	state: 'initial' | 'error',
	fileName: undefined,
	optional?: boolean,
	progress?: number,
	showUploadBtn: true
	showPreviewBtn?: boolean
	showDeleteBtn?: boolean
}`,
				},
			},
		},
		'onDelete': {
			description: 'Événement déclenché lors du clic sur le bouton de suppression',
			action: 'delete',
			table: {
				category: 'events',
				type: {
					summary: 'Object',
					detail: `{
	id: string,
	title: string,
	state: 'success',
	fileName?: string,
	optional?: boolean,
	showUploadBtn?: boolean
	showPreviewBtn?: boolean
	showDeleteBtn: true
}`,
				},
			},
		},
		'onPreview': {
			description: 'Événement déclenché lors du clic sur le bouton de prévisualisation',
			action: 'preview',
			table: {
				category: 'events',
				type: {
					summary: 'Object',
					detail: `{
	id: string,
	title: string,
	state: 'success',
	fileName: string,
	optional?: boolean,
	showUploadBtn?: boolean
	showPreviewBtn: true
	showDeleteBtn?: boolean
}`,
				},
			},
		},
		// eslint-disable-next-line @typescript-eslint/ban-ts-comment
		// @ts-ignore - 'file-icon-${item.id}' storybook can't infer dynamic slot name
		'file-icon-${item.id}': {
			description: 'Icône du fichier',
			control: 'none',
			table: {
				category: 'slots',
				type: {
					summary: 'Object',
					detail: `{
	state: 'initial' | 'success' | 'error' | 'loading',
}`,
				},
			},
		},
		'seeLabel': {
			description: 'Label du bouton de prévisualisation',
			control: 'text',
			table: {
				category: 'props',
				type: {
					summary: 'string',
				},
				defaultValue: {
					summary: 'Voir le fichier',
				},
			},
		},
		'deleteLabel': {
			description: 'Label du bouton de suppression',
			control: 'text',
			table: {
				category: 'props',
				type: { summary: 'string',
				},
				defaultValue: {
					summary: 'Supprimer le fichier',
				},
			},
		},
		'importLabel': {
			description: 'Label du bouton d\'upload',
			control: 'text',
			table: {
				category: 'props',
				type: {
					summary: 'string',
				},
				defaultValue: {
					summary: 'Importer le fichier',
				},
			},
		},
	},
	parameters: {
		design: { url: 'https://www.figma.com/design/m2tWjSODYdgi5POFx0cmJr/Synapse?node-id=22777-64343' },
		controls: {
			exclude: ['upload', 'preview', 'delete', '`file-icon-${item.id}`'],
		},
	},
} satisfies Meta<typeof FileList>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
	args: {
		uploadList: [
			{
				id: 'residenceCertificate',
				title: 'Attestation de domicile',
				state: 'initial',
			},
			{
				id: 'identityCard',
				title: 'Carte d\'identité',
				state: 'initial',
			},
			{
				id: 'paySlip',
				title: 'Fiche de paie',
				state: 'initial',
			},
		],
		onUpload: fn(),
		onDelete: fn(),
		onPreview: fn(),
	},
	parameters: {
		a11y: {
			disable: false,
		},
		sourceCode: [
			{
				name: 'Template',
				code: `
<template>
	<FileList
		:uploadList="uploadList"
	/>
</template>
				`,
			},
			{
				name: 'Script',
				code: `
<script setup lang="ts">
import { FileList } from '@cnamts/synapse'
import { ref } from 'vue'

const uploadList = ref([
	{
		id: 'residenceCertificate',
		title: 'Attestation de domicile',
		state: 'initial',
	},
	{
		id: 'identityCard',
		title: 'Carte d\\'identité',
		state: 'initial',
	},
	{
		id: 'paySlip',
		title: 'Fiche de paie',
		state: 'initial',
	},
])

</script>
				`,
			},
		],
	},

}

export const States: Story = {
	args: {
		uploadList: [
			{
				id: 'residenceCertificate',
				title: 'Attestation de domicile',
				fileName: 'file1.jpg',
				state: 'success',
			},
			{
				id: 'identityCard',
				title: 'Carte d\'identité',
				state: 'loading',
			},
			{
				id: 'paySlip',
				title: 'Fiche de paie',
				state: 'error',
			},
		],
		onUpload: fn(),
		onDelete: fn(),
		onPreview: fn(),
	},
	parameters: {
		a11y: {
			disable: false,
		},
		sourceCode: [
			{
				name: 'Template',
				code: `
<template>
	<FileList
		:uploadList="uploadList"
	/>
</template>
				`,
			},
			{
				name: 'Script',
				code: `
<script setup lang="ts">
import { FileList } from '@cnamts/synapse'
import { ref } from 'vue'

const uploadList = ref([
	{
		id: 'residenceCertificate',
		title: 'Attestation de domicile',
		fileName: 'file1.jpg',
		state: 'success',
	},
	{
		id: 'identityCard',
		title: 'Carte d\\'identité',
		state: 'loading',
	},
	{
		id: 'paySlip',
		title: 'Fiche de paie',
		state: 'error',
	},
])

</script>
				`,
			},
		],
	},
}

export const OptionalDocument: Story = {
	args: {
		uploadList: [
			{
				id: 'residenceCertificate',
				title: 'Attestation de domicile',
				state: 'initial',
			},
			{
				id: 'identityCard',
				title: 'Carte d\'identité',
				state: 'initial',
				optional: true,
			},
			{
				id: 'paySlip',
				title: 'Fiche de paie',
				state: 'initial',
				optional: true,
			},
		],
		onUpload: fn(),
		onDelete: fn(),
		onPreview: fn(),
	},
	parameters: {
		a11y: {
			disable: false,
		},
		sourceCode: [
			{
				name: 'Template',
				code: `
<template>
	<FileList
		:uploadList="uploadList"
	/>
</template>
				`,
			},
			{
				name: 'Script',
				code: `
<script setup lang="ts">
import { FileList } from '@cnamts/synapse'
import { ref } from 'vue'

const uploadList = ref([
	{
		id: 'residenceCertificate',
		title: 'Attestation de domicile',
		state: 'initial',
	},
	{
		id: 'identityCard',
		title: 'Carte d\\'identité',
		state: 'initial',
		optional: true,
	},
	{
		id: 'paySlip',
		title: 'Fiche de paie',
		state: 'initial',
		optional: true,
	},
])

</script>
				`,
			},
		],
	},
}

export const Actions: Story = {
	args: {
		uploadList: [
			{
				id: 'residenceCertificate',
				title: 'Attestation de domicile',
				fileName: 'file1.jpg',
				state: 'success',
				showDeleteBtn: true,
				showPreviewBtn: true,
			},
			{
				id: 'identityCard',
				title: 'Carte d\'identité',
				state: 'initial',
				showUploadBtn: false,
			},
			{
				id: 'paySlip',
				title: 'Fiche de paie',
				fileName: 'file2.jpg',
				state: 'success',
				showDeleteBtn: false,
				showPreviewBtn: false,
			},
		],
		onUpload: fn(),
		onDelete: fn(),
		onPreview: fn(),
	},
	parameters: {
		a11y: {
			disable: false,
		},
		sourceCode: [
			{
				name: 'Template',
				code: `
<template>
	<FileList
		:uploadList="uploadList"
	/>
</template>
				`,
			},
			{
				name: 'Script',
				code: `	
<script setup lang="ts">
import { FileList } from '@cnamts/synapse'
import { ref } from 'vue'

const uploadList = ref([
	{
		id: 'residenceCertificate',
		title: 'Attestation de domicile',
		fileName: 'file1.jpg',
		state: 'success',
		showDeleteBtn: true,
		showPreviewBtn: true,
	},
	{
		id: 'identityCard',
		title: 'Carte d\\'identité',
		state: 'initial',
		showUploadBtn: false,
	},
	{
		id: 'paySlip',
		title: 'Fiche de paie',
		fileName: 'file2.jpg',
		state: 'success',
		showDeleteBtn: false,
		showPreviewBtn: false,
	},
])

</script>
				`,
			},
		],
	},
}

export const Customization: Story = {
	args: {
		uploadList: [
			{
				id: 'residenceCertificate',
				title: 'Attestation de domicile',
				state: 'initial',
			},
			{
				id: 'identityCard',
				title: 'Carte d\'identité',
				state: 'initial',
			},
		],
		onUpload: fn(),
		onDelete: fn(),
		onPreview: fn(),
	},
	render: args => ({
		components: { FileList, VIcon },
		setup() {
			return { args, mdiCertificateOutline, mdiCardAccountDetailsOutline }
		},
		template: `
			<FileList
				:uploadList="args.uploadList"
				:maxWidth="600"
				:minWidth="400"
				:width="'50%'"
				@upload="args.onUpload"
				@delete="args.onDelete"
				@preview="args.onPreview"
			>
				<template #file-icon-residenceCertificate>
					<VIcon
						color="primary"
					>{{ mdiCertificateOutline }}</VIcon>
				</template>
				<template #file-icon-identityCard>
					<VIcon
						color="primary"
					>{{ mdiCardAccountDetailsOutline }}</VIcon>
				</template>
			</FileList>
		`,
	}),
	parameters: {
		a11y: {
			disable: false,
		},
		sourceCode: [
			{
				name: 'Template',
				code: `
<template>
	<FileList
		:uploadList="uploadList"
		:maxWidth="600"
		:minWidth="400"
		:width="'50%'"
		@upload="onUpload"
		@delete="onDelete"
		@preview="onPreview"
	>
		<template #file-icon-residenceCertificate>
			<VIcon
				color="primary"
			>{{ mdiCertificateOutline }}</VIcon>
		</template>
		<template #file-icon-identityCard>
			<VIcon
				color="primary"
			>{{ mdiCardAccountDetailsOutline }}</VIcon>
		</template>
	</FileList>
</template>
				`,
			},
			{
				name: 'Script',
				code: `
<script setup lang="ts">
import { FileList } from '@cnamts/synapse'
import { VIcon } from 'vuetify/components'
import { ref } from 'vue'
import { mdiCertificateOutline, mdiCardAccountDetailsOutline } from '@mdi/js'

const uploadList = ref([
	{
		id: 'residenceCertificate',
		title: 'Attestation de domicile',
		state: 'initial',
	},
	{
		id: 'identityCard',
		title: 'Carte d\\'identité',
		state: 'initial',
	},
])

const onUpload = () => {}
const onDelete = () => {}
const onPreview = () => {}
</script>
				`,
			},
		],
	},
}
