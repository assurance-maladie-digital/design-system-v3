import { JSDOM } from 'jsdom'

const MAX_BYTES = 5_000_000

async function getText(url, fetcher) {
	const parsed = new URL(url)
	if (parsed.protocol !== 'https:') throw new Error('Une source de présentation doit utiliser HTTPS')
	const response = await fetcher(url, { signal: AbortSignal.timeout(30000) })
	if (!response.ok) throw new Error(`Présentation HTTP ${response.status}`)
	if (Number(response.headers.get('content-length')) > MAX_BYTES) throw new Error('Ressource de présentation trop volumineuse')
	let text = ''
	const decoder = new TextDecoder()
	for await (const chunk of response.body) {
		text += decoder.decode(chunk, { stream: true })
		if (text.length > MAX_BYTES) throw new Error('Ressource de présentation trop volumineuse')
	}
	text += decoder.decode()
	return { text, finalUrl: response.url || url }
}

/** Collecte complémentaire : TinyFetch nettoie le HTML et peut enlever le CSS. */
export async function collectPresentation(source, { fetcher = fetch, renderedHtml } = {}) {
	const page = await getText(source.url, fetcher)
	const dom = new JSDOM(page.text)
	const rendered = renderedHtml ? new JSDOM(renderedHtml) : null
	try {
		const document = dom.window.document
		const main = (rendered?.window.document ?? document).querySelector(source.selectors?.join(',') ?? 'main')
		const sheets = []
		const seen = new Set()
		const visitSheet = async (url) => {
			if (seen.has(url)) return
			if (seen.size >= 20) throw new Error('Plus de 20 feuilles CSS : réduire le périmètre')
			seen.add(url)
			const sheet = await getText(url, fetcher)
			sheets.push({ url: sheet.finalUrl, text: sheet.text })
			// Suit les @import courants ; le texte complet reste une preuve.
			for (const match of sheet.text.matchAll(/@import\s+(?:url\(\s*)?["']([^"']+)["']/g)) {
				await visitSheet(new URL(match[1], sheet.finalUrl).href)
			}
		}
		for (const link of document.querySelectorAll('link[rel~="stylesheet"][href]')) {
			await visitSheet(new URL(link.getAttribute('href'), page.finalUrl).href)
		}
		const inline = [...document.querySelectorAll('style')].map(node => node.textContent)
		const attributes = []
		for (const node of [document.documentElement, document.body]) {
			if (node.hasAttribute('class') || node.hasAttribute('style')) attributes.push(`${node.tagName.toLowerCase()} class=${node.getAttribute('class') ?? ''} style=${node.getAttribute('style') ?? ''}`)
		}
		const visit = (node, path) => {
			if (node.matches('nav,footer,aside,[role="navigation"],[role="contentinfo"]')) return
			if (node.hasAttribute('class') || node.hasAttribute('style')) attributes.push(`${path} class=${node.getAttribute('class') ?? ''} style=${node.getAttribute('style') ?? ''}`)
			;[...node.children].forEach((child, index) => visit(child, `${path}/${child.tagName.toLowerCase()}[${index + 1}]`))
		}
		if (main) visit(main, main.tagName.toLowerCase())
		// Les URL de bundles hachées restent dans les preuves, pas dans le diff CSS.
		const blocks = [...sheets.map((sheet, index) => `Feuille CSS ${index + 1}\n${sheet.text}`), ...inline.map((text, index) => `Style intégré ${index + 1}\n${text}`), ...attributes]
		if (!blocks.length) throw new Error('Aucun style observable : inspection dans un navigateur nécessaire')
		return { raw: blocks.join('\n\n'), html: page.text, renderedHtml, stylesheets: sheets, finalUrl: page.finalUrl, provider: 'http-presentation',
			coverage: main ? 'CSS et attributs HTML' : 'CSS uniquement',
			warnings: main ? [] : ['Contenu principal généré par JavaScript : attributs du DOM non couverts.'],
		}
	}
	finally {
		dom.window.close()
		rendered?.window.close()
	}
}

export function withPresentationSources(config) {
	return { ...config, sources: config.sources.flatMap(source => source.kind === 'releases'
		? [source]
		: [source, {
				...source, id: `${source.id}-styles`, label: `${source.label} — présentation`, kind: 'presentation',
				checks: ['Comparer le rendu avant/après sur CNAM, PA, AmeliPro et thème sombre.', 'Vérifier contrastes, focus visible, zoom et redistribution à 320 pixels.', 'Exécuter les tests visuels ciblés ; confirmer les baselines officielles en CI.'],
			}]) }
}
