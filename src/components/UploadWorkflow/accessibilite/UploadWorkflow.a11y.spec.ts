// @vitest-environment jsdom

import { afterEach, describe, expect, it, vi } from 'vitest'
import { enableAutoUnmount, mount } from '@vue/test-utils'
import { axe } from 'vitest-axe'
import { assertNoA11yViolations } from '@tests/unit/accessibility/axeUtils'
import UploadWorkflow from '@/components/UploadWorkflow/UploadWorkflow.vue'

enableAutoUnmount(afterEach)

vi.mock('pdfjs-dist', () => ({
	GlobalWorkerOptions: { workerSrc: 'mock-worker' },
	getDocument: () => ({
		promise: Promise.resolve({
			numPages: 1,
			getPage: () => Promise.resolve({
				getViewport: () => ({ width: 600, height: 800 }),
				render: () => ({ promise: Promise.resolve() }),
			}),
		}),
	}),
}))

// Scénario d’accessibilité : zone de dépôt de fichier simple, sans fichier sélectionné,
// avec les textes d’aide par défaut.

describe('UploadWorkflow – accessibility (axe)', () => {
	it('has no obvious axe violations', async () => {
		const wrapper = mount(UploadWorkflow, {
			attachTo: document.body,
			props: {
				uploadList: [
					{
						id: '1',
						title: 'Carte d\'identité',
					},
					{
						id: '2',
						title: 'Facture de soin',
						optional: true,
					},
					{
						id: '3',
						title: 'Relevé d\'identité bancaire',
						optional: true,
					},
				],
			},
		})

		const results = await axe(wrapper.element as HTMLElement)
		assertNoA11yViolations(results, 'UploadWorflow', {
			ignoreRules: ['region'],
		})
	})

	it('has no obvious axe violations in the modal of file selection', async () => {
		const wrapper = mount(UploadWorkflow, {
			attachTo: document.body,
			props: {
				uploadList: [
					{
						id: 'ID',
						title: 'Carte d\'identité',
					},
					{
						id: 'bill',
						title: 'Facture de soin',
					},
				],
			},
		})

		const file: File = new File([''], 'uploadInField.pdf', {
			type: 'application/pdf',
		})

		await wrapper.find('input').trigger('drop', {
			dataTransfer: {
				files: [file],
			},
		})

		const results = await axe(document.body)
		assertNoA11yViolations(results, 'UploadWorkflow - file selection modal', {
			ignoreRules: ['region'],
		})
	})

	it('has no obvious axe violations in the modal of file preview', async () => {
		const wrapper = mount(UploadWorkflow, {
			attachTo: document.body,
			props: {
				uploadList: [
					{
						id: 'ID',
						title: 'Carte d\'identité',
						showPreviewBtn: true,
					},
					{
						id: 'bill',
						title: 'Facture de soin',
					},
				],
				modelValue: [
					{
						fileName: 'file1.pdf',
						file: new File([''], 'file1.pdf', {
							type: 'application/pdf',
						}),
						id: 'ID',
						title: 'Carte d\'identité',
					},
				],
			},
		})

		await wrapper.find('.file-item button').trigger('click')

		const results = await axe(document.body)
		assertNoA11yViolations(results, 'UploadWorkflow - file preview modal', {
			ignoreRules: ['region'],
		})
	})

	it.each([
		{ stage: 'before confirmation', slot: 'modal-description', confirmed: false },
		{ stage: 'after confirmation', slot: 'preview-description', confirmed: true },
	])('has no obvious axe violations for a readonly PDF $stage', async ({ stage, slot, confirmed }) => {
		const bill = { id: 'bill', title: 'Facture de soin', showPreviewBtn: true }
		const file = new File(['%PDF-1.4'], 'facture.pdf', { type: 'application/pdf' })
		// jsdom ne fournit pas File.arrayBuffer(), utilisé par le lecteur PDF.
		file.arrayBuffer = () => Promise.resolve(new ArrayBuffer(8))
		const alternative = 'Facture de soin du 4 décembre, montant de 25 euros.'
		const wrapper = mount(UploadWorkflow, {
			attachTo: document.body,
			props: {
				readonlyPreview: true,
				showFilePreview: true,
				uploadList: [bill],
				modelValue: confirmed ? [{ ...bill, state: 'success', file, fileName: file.name }] : [],
			},
			slots: { [slot]: `<p>${alternative}</p>` },
		})

		if (confirmed) {
			await wrapper.get('.file-item__action-preview').trigger('click')
		}
		else {
			await wrapper.get('.sy-file-upload').trigger('drop', { dataTransfer: { files: [file] } })
		}

		const dialog = await vi.waitFor(() => {
			const openDialog = document.querySelector('[role="dialog"]')
			if (!(openDialog instanceof HTMLElement) || !openDialog.querySelector('[role="document"] canvas')) {
				throw new Error('The readonly PDF must be rendered inside the dialog')
			}
			return openDialog
		})
		expect(dialog.textContent).toContain(alternative)
		assertNoA11yViolations(await axe(dialog), `UploadWorkflow - readonly PDF ${stage}`, {
			ignoreRules: ['region'],
		})
	})
})
