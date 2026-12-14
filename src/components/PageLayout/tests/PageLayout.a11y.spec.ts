// @vitest-environment jsdom

import { describe, it, expect, afterEach } from 'vitest'
import { mount } from '@vue/test-utils'
import { axe } from 'vitest-axe'
import { createRouter, createMemoryHistory } from 'vue-router'
import { assertNoA11yViolations } from '@tests/unit/accessibility/axeUtils'
import { createVuetifyInstance } from '@/vuetifyConfig'
import PageLayout from '../PageLayout.vue'

const router = createRouter({
	history: createMemoryHistory(),
	routes: [
		{ path: '/', component: { template: '<div />' } },
		...['sitemap', 'help', 'cgu', 'cookies', 'legalNotice', 'a11yStatement'].map(name => ({
			path: `/${name}`,
			name,
			component: { template: '<div />' },
		})),
	],
})

type MountOptions = Parameters<typeof mount<typeof PageLayout>>[1]

function mountLayout(options: MountOptions = {}) {
	return mount(PageLayout, {
		...options,
		global: { plugins: [router, createVuetifyInstance()] },
		attachTo: document.body,
	})
}

const headerInfos = {
	serviceName: 'PAM',
	homeHref: '/',
	userInformationSummaryInfos: {
		userName: 'John Doe',
		categorieSpecialite: 'Endocrinologue',
		nomCabinet: 'Polyclinique des nuages',
		adresseLigne1: '69 rue du Nirvana',
		adresseLigne2: '00 000 ESPACE',
	},
	userMenuInfos: {
		lastConnexion: 'le 22/10/2023 à 14h56',
		userMenuDetailsInfos: {
			userName: 'Mr John Doe',
			rpps: '14567892',
			adeli: '254685',
			email: 'mrJohnDoe@yahoo.fr',
		},
	},
}

const content = '<h2>Bienvenue</h2><p>Contenu de la page.</p>'

describe('PageLayout – accessibility (axe)', () => {
	afterEach(() => {
		document.body.innerHTML = ''
	})

	it('n’a pas de violation axe en rendu complet', async () => {
		const wrapper = mountLayout({
			props: {
				headerInfos,
				footerInfos: {
					version: '0.1.0-SNAPSHOT',
					showSitemap: true,
					aboutHref: '/inscription/#/apropos',
					configurationHref: '/inscription/#/aide?scroll=configuration',
					legalNoticeHref: '/inscription/#/mentionslegales',
					cguHref: '/inscription/#/cgu',
				},
			},
			slots: { default: content },
		})

		assertNoA11yViolations(await axe(wrapper.element as HTMLElement), 'PageLayout – rendu complet')
		wrapper.unmount()
	})

	it('n’a pas de violation axe sans menu utilisateur ni bandeau', async () => {
		const wrapper = mountLayout({ slots: { default: content } })

		assertNoA11yViolations(await axe(wrapper.element as HTMLElement), 'PageLayout – minimal')
		wrapper.unmount()
	})

	it('n’a pas de violation axe avec le menu utilisateur ouvert', async () => {
		const wrapper = mountLayout({ props: { headerInfos }, slots: { default: content } })

		await wrapper.get('.sy-user-menu-btn').trigger('click')
		const menu = document.body.querySelector<HTMLElement>('.sy-page-layout__user-menu-details')
		expect(menu).not.toBeNull()

		assertNoA11yViolations(await axe(menu!), 'PageLayout – menu utilisateur ouvert', {
			// Le menu est téléporté hors des repères de la page : axe l'analyse isolément.
			ignoreRules: ['region'],
		})
		wrapper.unmount()
	})

	it('expose un seul titre de niveau 1, porté par serviceName', () => {
		const wrapper = mountLayout({ props: { headerInfos: { serviceName: 'Nom du téléservice' } }, slots: { default: content } })

		const headings = document.querySelectorAll('h1')
		expect(headings).toHaveLength(1)
		expect(headings[0]!.textContent?.trim()).toBe('Nom du téléservice')
		wrapper.unmount()
	})

	it('expose un seul repère main, header et footer', () => {
		const wrapper = mountLayout({
			props: { headerInfos },
			slots: { default: content },
		})

		expect(document.querySelectorAll('main')).toHaveLength(1)
		expect(document.querySelectorAll('header')).toHaveLength(1)
		expect(document.querySelectorAll('footer')).toHaveLength(1)
		wrapper.unmount()
	})

	it('donne un nom accessible distinct à chaque <nav>', () => {
		const wrapper = mountLayout({
			props: { headerInfos },
			slots: { default: content },
		})

		const names = [...document.querySelectorAll('nav')].map((nav) => {
			const labelledby = nav.getAttribute('aria-labelledby')
			return nav.getAttribute('aria-label') ?? (labelledby ? document.getElementById(labelledby)?.textContent?.trim() : undefined)
		})
		expect(names.length).toBeGreaterThan(0)
		expect(names.every(name => Boolean(name))).toBe(true)
		expect(new Set(names).size).toBe(names.length)
		wrapper.unmount()
	})
})
