import { createServer } from 'node:http'
import { randomBytes } from 'node:crypto'
import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { decide, emptyState, readJson } from './engine.mjs'
import { renderReport } from './report.mjs'
import { assessUpgrade } from './upgrade.mjs'

export function createReviewServer(directory, { demo = false, graph, versions = {} } = {}) {
	const token = randomBytes(32).toString('hex')
	return createServer(async (request, response) => {
		const finish = (status, type, body) => {
			response.writeHead(status, {
				'Content-Type': type, 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff',
				'Content-Security-Policy': 'default-src \'none\'; style-src \'self\'; form-action \'self\'; base-uri \'none\'; frame-ancestors \'none\'',
			})
			response.end(body)
		}
		try {
			const port = request.socket.localPort
			if (![`127.0.0.1:${port}`, `localhost:${port}`].includes(request.headers.host)) return finish(403, 'text/plain; charset=utf-8', 'Hôte refusé')
			const url = new URL(request.url, `http://${request.headers.host}`)
			if (request.method === 'POST' && ['/decision', '/upgrade'].includes(url.pathname)) {
				if (request.headers.origin && request.headers.origin !== url.origin) return finish(403, 'text/plain; charset=utf-8', 'Origine refusée')
				let body = ''
				for await (const chunk of request) {
					body += chunk.toString()
					if (body.length > 20000) return finish(413, 'text/plain; charset=utf-8', 'Formulaire trop long')
				}
				const form = new URLSearchParams(body)
				if (form.get('token') !== token) return finish(403, 'text/plain; charset=utf-8', 'Jeton refusé')
				if (url.pathname === '/upgrade') {
					const from = form.get('from') ?? '', to = form.get('to') ?? ''
					if (demo && (from !== '3.12.2' || to !== '3.12.3')) throw new Error('Démonstration fictive disponible pour 3.12.2 → 3.12.3. Utiliser le mode live pour une autre cible.')
					const assessment = await assessUpgrade({ directory, from, to, graph, versions,
						releases: demo ? [{ version: '3.12.3', title: 'Release fictive 3.12.3', body: 'Fiction : VDialog focus restoration updated.\nFiction : ajustement des espacements et du focus visible.', url: 'https://github.com/vuetifyjs/vuetify/releases' }] : undefined,
					})
					response.writeHead(303, { Location: `/?upgrade=${assessment.id}#evaluation` })
					return response.end()
				}
				await decide(directory, form.get('id'), form.get('status'), form.get('reviewer'), form.get('comment'))
				response.writeHead(303, { Location: `/?saved=1#alert-${encodeURIComponent(form.get('id'))}` })
				return response.end()
			}
			if (request.method !== 'GET') return finish(405, 'text/plain; charset=utf-8', 'Méthode refusée')
			if (url.pathname === '/style.css') return finish(200, 'text/css; charset=utf-8', await readFile(new URL('./style.css', import.meta.url)))
			const state = await readJson(join(directory, 'state.json'), emptyState())
			if (url.pathname.startsWith('/evidence/')) {
				const id = url.pathname.slice('/evidence/'.length)
				if (!state.alerts.some(alert => [alert.before, alert.after].includes(id))) return finish(404, 'text/plain; charset=utf-8', 'Preuve inconnue')
				return finish(200, 'application/json; charset=utf-8', JSON.stringify(await readJson(join(directory, 'snapshots', `${id}.json`)), null, 2))
			}
			if (url.pathname !== '/') return finish(404, 'text/plain; charset=utf-8', 'Page inconnue')
			return finish(200, 'text/html; charset=utf-8', renderReport(state, {
				demo, token, filter: url.searchParams.get('status') ?? 'all', version: url.searchParams.get('version') ?? 'all',
				upgrade: url.searchParams.get('upgrade') ?? 'all', currentVersion: versions.vuetify,
				includeGeneral: !url.searchParams.has('version') || url.searchParams.get('general') === '1',
				message: url.searchParams.has('saved') ? 'Décision enregistrée.' : '',
			}))
		}
		catch (error) { finish(400, 'text/plain; charset=utf-8', error.message) }
	})
}
