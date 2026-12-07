import { describe, it, expect, afterEach } from 'vitest'
import { mount } from '@vue/test-utils'
import { defineComponent, nextTick } from 'vue'
import { createVuetify } from 'vuetify'
import { createRouter, createMemoryHistory } from 'vue-router'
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
		global: {
			plugins: [router],
			...options?.global,
		},
	})
}

describe('PageLayout', () => {
	it('affiche le titre et le sous-titre du service passés via header', () => {
		const wrapper = mountLayout({
			props: { header: { serviceTitle: 'Mon espace', serviceSubtitle: 'Service de santé' } },
		})

		expect(wrapper.find('header').text()).toContain('Mon espace')
		expect(wrapper.find('header').text()).toContain('Service de santé')
	})

	it('affiche la version passée via footer', () => {
		const wrapper = mountLayout({
			props: { footer: { version: '3.0.0' } },
		})

		expect(wrapper.find('footer').text()).toContain('3.0.0')
	})

	it('rend le contenu par défaut dans un <main id="main" tabindex="-1"> unique', () => {
		const wrapper = mountLayout({
			slots: { default: '<p class="contenu">Contenu</p>' },
		})

		expect(wrapper.findAll('main')).toHaveLength(1)
		const main = wrapper.find('main')
		expect(main.attributes('id')).toBe('main')
		expect(main.attributes('tabindex')).toBe('-1')
		expect(main.find('.contenu').exists()).toBe(true)
	})

	it('rend un SkipLink en premier, ciblant #main, avec le libellé par défaut', () => {
		const wrapper = mountLayout()

		const link = wrapper.find('a.sy-skip-link')
		expect(link.attributes('href')).toBe('#main')
		expect(link.text()).toBe('Aller au contenu principal')
		expect(wrapper.element.firstElementChild?.matches('nav.sy-skip-link-container')).toBe(true)
	})

	it('ne rend pas de SkipLink avec hideSkipLink', () => {
		const wrapper = mountLayout({ props: { hideSkipLink: true } })

		expect(wrapper.find('a.sy-skip-link').exists()).toBe(false)
	})

	it('permet de surcharger le libellé du SkipLink via locales', () => {
		const wrapper = mountLayout({ props: { locales: { skipLinkLabel: 'Accéder au contenu' } } })

		expect(wrapper.find('a.sy-skip-link').text()).toBe('Accéder au contenu')
	})

	it('garde le libellé par défaut avec une surcharge locales vide', () => {
		const wrapper = mountLayout({ props: { locales: {} } })

		expect(wrapper.find('a.sy-skip-link').text()).toBe('Aller au contenu principal')
	})

	it('applique contentColor au contenu principal', () => {
		const wrapper = mountLayout({ props: { contentColor: 'primary' } })

		expect(wrapper.find('main').classes()).toContain('bg-primary')
	})

	it('ne contraint pas la largeur du header, du contenu et du footer', () => {
		const wrapper = mountLayout()

		expect(wrapper.find('.vd-page-container').exists()).toBe(false)
		expect(wrapper.find('main').attributes('style') ?? '').not.toMatch(/width/)
		expect(wrapper.find('.inner-header').attributes('style') ?? '').not.toMatch(/\d+px/)
	})

	it('est exporté par la librairie', async () => {
		const { PageLayout: exported } = await import('@/components')

		expect(exported).toBeDefined()
	}, 30000)
})

describe('PageLayout – menu utilisateur', () => {
	afterEach(() => {
		document.body.innerHTML = ''
		Object.defineProperty(window, 'innerWidth', { value: 1024, configurable: true })
	})

	function mountMobile(options: MountOptions = {}) {
		Object.defineProperty(window, 'innerWidth', { value: 500, configurable: true })
		return mountLayout({
			...options,
			global: { plugins: [router, createVuetify()] },
		})
	}

	it('ne rend pas de UserMenuBtn sans prop userMenu', () => {
		const wrapper = mountLayout()

		expect(wrapper.find('.user-menu-btn').exists()).toBe(false)
	})

	it('rend UserMenuBtn dans le header avec fullName et additionalInformation', () => {
		const wrapper = mountLayout({
			props: { userMenu: { fullName: 'Dr. Jean Dupont', additionalInformation: 'Cabinet médical' } },
		})

		const btn = wrapper.find('header .user-menu-btn')
		expect(btn.exists()).toBe(true)
		expect(btn.text()).toContain('Dr. Jean Dupont')
		expect(btn.text()).toContain('Cabinet médical')
	})

	it('affiche le menu quand userMenu est fourni après le montage, et le retire ensuite', async () => {
		const wrapper = mountLayout()

		await wrapper.setProps({ userMenu: { fullName: 'Jean Dupont' } })
		expect(wrapper.find('.user-menu-btn').exists()).toBe(true)

		await wrapper.setProps({ userMenu: undefined })
		expect(wrapper.find('.user-menu-btn').exists()).toBe(false)
	})

	it('émet logout au clic sur « Se déconnecter »', async () => {
		const wrapper = mountLayout({
			props: { userMenu: { fullName: 'Jean Dupont' } },
			attachTo: document.body,
		})

		await wrapper.get('.sy-user-menu-btn').trigger('click')
		document.body.querySelector<HTMLElement>('.v-list-item.logout')?.click()
		await nextTick()

		expect(wrapper.emitted('logout')).toHaveLength(1)
		wrapper.unmount()
	})

	it('émet update:userMenuValue à la sélection d’un item', async () => {
		const wrapper = mountLayout({
			props: { userMenu: { fullName: 'Jean Dupont', menuItems: [{ text: 'Profil', value: 'profil' }] } },
			attachTo: document.body,
		})

		await wrapper.get('.sy-user-menu-btn').trigger('click')
		const item = [...document.body.querySelectorAll<HTMLElement>('[role="menuitem"]')].find(el => el.textContent?.includes('Profil'))
		item?.click()
		await nextTick()

		expect(wrapper.emitted('update:userMenuValue')?.[0]?.[0]).toMatchObject({ text: 'Profil', value: 'profil' })
		wrapper.unmount()
	})

	it('masque le menu en smAndDown avec hideOnMobile', () => {
		const wrapper = mountMobile({ props: { userMenu: { fullName: 'Jean Dupont', hideOnMobile: true } } })

		expect(wrapper.find('.user-menu-btn').exists()).toBe(false)
	})

	it('garde le menu en smAndDown sans hideOnMobile', () => {
		const wrapper = mountMobile({ props: { userMenu: { fullName: 'Jean Dupont' } } })

		expect(wrapper.find('.user-menu-btn').exists()).toBe(true)
	})

	it('garde le menu sur desktop avec hideOnMobile', () => {
		const wrapper = mountLayout({ props: { userMenu: { fullName: 'Jean Dupont', hideOnMobile: true } } })

		expect(wrapper.find('.user-menu-btn').exists()).toBe(true)
	})

	it('ne transmet pas hideOnMobile comme attribut HTML', () => {
		const wrapper = mountLayout({ props: { userMenu: { fullName: 'Jean Dupont', hideOnMobile: true } } })

		expect(wrapper.html()).not.toMatch(/hide-?on-?mobile/i)
	})

	it('transmet le slot user-menu-header-list-item au bloc d’identité mobile du menu', async () => {
		const wrapper = mountLayout({
			props: { userMenu: { fullName: 'Jean Dupont', isMobileView: true } },
			slots: { 'user-menu-header-list-item': '<span class="extra">Extra</span>' },
			attachTo: document.body,
		})

		await wrapper.get('.sy-user-menu-btn').trigger('click')

		expect(document.body.querySelector('.extra')).not.toBeNull()
		wrapper.unmount()
	})

	it('transmet le slot user-menu-header au menu', async () => {
		const wrapper = mountLayout({
			props: { userMenu: { fullName: 'Jean Dupont' } },
			slots: { 'user-menu-header': '<div class="custom-menu-header">En-tête</div>' },
			attachTo: document.body,
		})

		await wrapper.get('.sy-user-menu-btn').trigger('click')

		expect(document.body.querySelector('.custom-menu-header')).not.toBeNull()
		wrapper.unmount()
	})
})

describe('PageLayout – slots', () => {
	it('affiche ou retire un slot header-side conditionnel sans userMenu', async () => {
		const Host = defineComponent({
			components: { PageLayout },
			props: { showLogin: Boolean },
			template: `<PageLayout>
				<template v-if="showLogin" #header-side><button class="login">Se connecter</button></template>
			</PageLayout>`,
		})
		const wrapper = mount(Host, { global: { plugins: [router] } })
		expect(wrapper.find('.header-side').exists()).toBe(false)

		await wrapper.setProps({ showLogin: true })
		expect(wrapper.find('header .login').exists()).toBe(true)

		await wrapper.setProps({ showLogin: false })
		expect(wrapper.find('.header-side').exists()).toBe(false)
	})

	it('le slot header-side remplace UserMenuBtn même si userMenu est fourni', () => {
		const wrapper = mountLayout({
			props: { userMenu: { fullName: 'Jean Dupont' } },
			slots: { 'header-side': '<button class="login">Se connecter</button>' },
		})

		expect(wrapper.find('header .login').exists()).toBe(true)
		expect(wrapper.find('.user-menu-btn').exists()).toBe(false)
	})

	it('rend le slot header-append dans le header', () => {
		const wrapper = mountLayout({
			slots: { 'header-append': '<div class="bandeau">Mon Espace Personnel</div>' },
		})

		expect(wrapper.find('header .bandeau').text()).toBe('Mon Espace Personnel')
	})

	it('le slot custom-footer remplace FooterBar', () => {
		const wrapper = mountLayout({
			slots: { 'custom-footer': '<div class="custom-footer">Pied de page</div>' },
		})

		expect(wrapper.find('.custom-footer').text()).toBe('Pied de page')
		expect(wrapper.find('footer').exists()).toBe(false)
	})

	it('émet footer-event quand un lien du FooterBar est cliqué', async () => {
		const wrapper = mountLayout({
			props: { footer: { linkItems: [{ text: 'Lien', href: '#lien' }] } },
		})

		const link = wrapper.findAll('footer a').find(a => a.text() === 'Lien')
		await link?.trigger('click')

		expect(wrapper.emitted('footer-event')?.[0]).toEqual(['Lien'])
	})
})
