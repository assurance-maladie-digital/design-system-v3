import { flushPromises, mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { createMemoryHistory, createRouter } from 'vue-router'
import LogoBrandSection from '../LogoBrandSection.vue'

describe('LogoBrandSection home links', () => {
	it.each(['ameli', 'ameli-pro', 'compte-ameli'] as const)('keeps both %s logos inside a single home link on mobile', (theme) => {
		const wrapper = mount(LogoBrandSection, { props: { theme, mobileVersion: true } })
		expect(wrapper.findAll('a[href]')).toHaveLength(1)
		const link = wrapper.get('a[href="/"]')
		expect(link.find('svg[role="img"]').exists()).toBe(true)
		expect(link.get('img').attributes('alt')).toBe('')
		wrapper.unmount()
	})

	it.each(['ameli', 'ameli-pro'] as const)('keeps the %s desktop secondary logo clickable', (theme) => {
		const wrapper = mount(LogoBrandSection, { props: { theme, homeLink: { href: '/accueil' } } })
		expect(wrapper.get('img').element.closest('a')?.getAttribute('href')).toBe('/accueil')
		expect(wrapper.findAll('a[href]')).toHaveLength(1)
		wrapper.unmount()
	})

	it('navigates through either logo with the registered router', async () => {
		const router = createRouter({
			history: createMemoryHistory(),
			routes: [{ path: '/', component: { template: '<div />' } }, { path: '/accueil', component: { template: '<div />' } }],
		})
		await router.push('/')
		await router.isReady()
		const wrapper = mount(LogoBrandSection, {
			props: { theme: 'ameli-pro', homeLink: { to: '/accueil' } },
			global: { plugins: [router] },
		})
		await wrapper.get('img').trigger('click')
		await flushPromises()
		expect(router.currentRoute.value.path).toBe('/accueil')
		wrapper.unmount()
	})

	it('separates the label parts without repeating a brand already supplied', async () => {
		const wrapper = mount(LogoBrandSection, {
			props: { theme: 'ameli-pro', homeLink: { href: '/', ariaLabel: 'Accueil AmeliPro' } },
		})
		expect(wrapper.get('a').attributes('aria-label')).toBe('Accueil AmeliPro, Sécurité sociale, l’Assurance Maladie, Agir ensemble, protéger chacun, Retour vers accueil du site')
		await wrapper.setProps({ homeLink: { href: '/', ariaLabel: 'Accueil AMELIPRO' } })
		expect(wrapper.get('a').attributes('aria-label')).toBe('Accueil AMELIPRO, Sécurité sociale, l’Assurance Maladie, Agir ensemble, protéger chacun, Retour vers accueil du site')
		wrapper.unmount()
	})

	it('does not repeat a complete custom home label', () => {
		const wrapper = mount(LogoBrandSection, {
			props: { theme: 'ameli-pro', homeLink: { href: '/', ariaLabel: 'AmeliPro, Sécurité sociale, l’Assurance Maladie, Agir ensemble, protéger chacun, Retour vers accueil du site' } },
		})
		expect(wrapper.get('a').attributes('aria-label')).toBe('AmeliPro, Sécurité sociale, l’Assurance Maladie, Agir ensemble, protéger chacun, Retour vers accueil du site')
		wrapper.unmount()
	})

	it('updates the accessible name when the brand locales change', async () => {
		const wrapper = mount(LogoBrandSection, {
			props: { theme: 'ameli-pro', locales: { logoAmeliPro: 'Espace professionnel', homeLinkLabel: 'Accueil du portail' } },
		})
		expect(wrapper.get('a').attributes('aria-label')).toBe('Espace professionnel, Sécurité sociale, l’Assurance Maladie, Agir ensemble, protéger chacun, Accueil du portail')
		await wrapper.setProps({ locales: { logoAmeliPro: 'Portail professionnel' } })
		expect(wrapper.get('a').attributes('aria-label')).toBe('Portail professionnel, Sécurité sociale, l’Assurance Maladie, Agir ensemble, protéger chacun, Retour vers accueil du site')
		wrapper.unmount()
	})

	it('keeps a custom default slot outside the home link and omits the absent brand', () => {
		const wrapper = mount(LogoBrandSection, {
			props: { theme: 'ameli-pro' },
			slots: { default: '<a href="/partenaire">Partenaire</a>' },
		})
		expect(wrapper.get('a[href="/"]').attributes('aria-label')).toBe('Sécurité sociale, l’Assurance Maladie, Agir ensemble, protéger chacun, Retour vers accueil du site')
		expect(wrapper.get('a[href="/partenaire"]').element.parentElement?.closest('a')).toBeNull()
		expect(wrapper.find('img').exists()).toBe(false)
		wrapper.unmount()
	})

	it.each(['ameli', 'ameli-pro', 'compte-ameli'] as const)('preserves the %s brand information without a link', (theme) => {
		const wrapper = mount(LogoBrandSection, { props: { theme, mobileVersion: true, homeLink: {} } })
		expect(wrapper.find('a').exists()).toBe(false)
		expect(wrapper.get('img').attributes('alt')).not.toBe('')
		expect(wrapper.get('svg[role="img"]').attributes('aria-hidden')).not.toBe('true')
		expect(wrapper.get('svg[role="img"]').attributes('aria-label')).toContain('Assurance Maladie')
		wrapper.unmount()
	})

	it('keeps the desktop Compte ameli logo informative outside the main home link', () => {
		const wrapper = mount(LogoBrandSection, { props: { theme: 'compte-ameli' } })
		expect(wrapper.get('img').attributes('alt')).toBe('Compte ameli')
		expect(wrapper.get('img').element.closest('a')).toBeNull()
		wrapper.unmount()
	})

	it.each(['ameli', 'ameli-pro'] as const)('includes the visible primary logo text in the %s link name', async (theme) => {
		const wrapper = mount(LogoBrandSection, { props: { theme } })
		try {
			const desktopName = wrapper.get('a').attributes('aria-label')
			expect(desktopName).toContain('Sécurité sociale')
			expect(desktopName).toContain('l’Assurance Maladie')
			expect(desktopName).toContain('Agir ensemble, protéger chacun')
			await wrapper.setProps({ mobileVersion: true })
			expect(wrapper.get('a').attributes('aria-label')).toContain('Agir ensemble, protéger chacun')
			await wrapper.setProps({ reduceLogo: true })
			const reducedName = wrapper.get('a').attributes('aria-label')
			expect(reducedName).not.toContain('l’Assurance Maladie')
			expect(reducedName).not.toContain('Sécurité sociale')
			expect(reducedName).not.toContain('Agir ensemble, protéger chacun')
		}
		finally {
			wrapper.unmount()
		}
	})

	it('deduplicates a provided primary brand and omits the hidden mobile signature', () => {
		const wrapper = mount(LogoBrandSection, {
			props: { theme: 'compte-ameli', mobileVersion: true, homeLink: { href: '/', ariaLabel: 'Accueil l’Assurance Maladie' } },
		})
		try {
			expect(wrapper.get('a').attributes('aria-label')).toBe('Accueil l’Assurance Maladie, Compte ameli, Retour vers accueil du site')
		}
		finally {
			wrapper.unmount()
		}
	})

	it('includes the professional risk text without the absent signature', () => {
		const wrapper = mount(LogoBrandSection, { props: { theme: 'risque-pro' } })
		try {
			const name = wrapper.get('a').attributes('aria-label')
			expect(name).toContain('l’Assurance Maladie')
			expect(name).toContain('Risques Professionnels')
			expect(name).not.toContain('Agir ensemble, protéger chacun')
		}
		finally {
			wrapper.unmount()
		}
	})
})
