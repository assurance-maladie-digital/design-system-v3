// @vitest-environment jsdom

import { describe, it, expect, afterEach } from 'vitest'
import { mount } from '@vue/test-utils'
import { axe } from 'vitest-axe'
import { createRouter, createMemoryHistory } from 'vue-router'
import { assertNoA11yViolations } from '@tests/unit/accessibility/axeUtils'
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
		global: { plugins: [router] },
		attachTo: document.body,
	})
}

const content = '<h2>Bienvenue</h2><p>Contenu de la page.</p>'

describe('PageLayout – accessibility (axe)', () => {
	afterEach(() => {
		document.body.innerHTML = ''
	})

	it('n’a pas de violation axe en rendu complet', async () => {
		const wrapper = mountLayout({
			props: {
				header: { serviceTitle: 'Mon espace', serviceSubtitle: 'Service de santé' },
				userMenu: { fullName: 'Dr. Jean Dupont', additionalInformation: 'Cabinet médical', menuItems: [{ text: 'Mon profil', value: 'profil' }] },
				footer: { version: '3.0.0', a11yCompliance: 'partially-compliant' },
			},
			slots: { default: content },
		})

		assertNoA11yViolations(await axe(wrapper.element as HTMLElement), 'PageLayout – rendu complet')
		wrapper.unmount()
	})

	it('n’a pas de violation axe sans menu utilisateur, avec un bouton « Se connecter »', async () => {
		const wrapper = mountLayout({
			props: { header: { serviceTitle: 'Mon espace' } },
			slots: {
				'default': content,
				'header-side': '<button type="button">Se connecter</button>',
			},
		})

		assertNoA11yViolations(await axe(wrapper.element as HTMLElement), 'PageLayout – sans menu utilisateur')
		wrapper.unmount()
	})

	it('n’a pas de violation axe avec header-append', async () => {
		const wrapper = mountLayout({
			props: { header: { serviceTitle: 'Mon espace' } },
			slots: {
				'default': content,
				'header-append': '<p>Mon Espace Personnel</p>',
			},
		})

		assertNoA11yViolations(await axe(wrapper.element as HTMLElement), 'PageLayout – header-append')
		wrapper.unmount()
	})

	it('expose un seul repère main, header et footer', () => {
		const wrapper = mountLayout({
			props: { userMenu: { fullName: 'Jean Dupont' } },
			slots: { default: content },
		})

		expect(document.querySelectorAll('main')).toHaveLength(1)
		expect(document.querySelectorAll('header')).toHaveLength(1)
		expect(document.querySelectorAll('footer')).toHaveLength(1)
		wrapper.unmount()
	})

	it('donne un nom accessible distinct à chaque <nav>', () => {
		const wrapper = mountLayout({
			props: { userMenu: { fullName: 'Jean Dupont' } },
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
