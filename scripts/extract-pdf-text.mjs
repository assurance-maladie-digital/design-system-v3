import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { getDocument } from 'pdfjs-dist/legacy/build/pdf.mjs'

const pdfPath = process.argv[2]
if (!pdfPath) {
	console.error('usage: node extract-pdf-text.mjs <fichier.pdf>')
	process.exit(1)
}

const doc = await getDocument({ url: path.resolve(pdfPath), disableWorker: true }).promise
for (let i = 1; i <= doc.numPages; i++) {
	const page = await doc.getPage(i)
	const content = await page.getTextContent()
	console.log(`--- page ${i} ---`)
	for (const item of content.items) {
		const str = 'str' in item ? item.str : ''
		if (str.trim()) console.log(str)
	}
}
await doc.destroy()
