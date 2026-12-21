// @vitest-environment jsdom

import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import { axe } from 'vitest-axe'
import { assertNoA11yViolations } from '@tests/unit/accessibility/axeUtils'
import LogoBrandSection from '../LogoBrandSection.vue'

// Scénario d’accessibilité : bandeau de marque avec titre, sous-titre et lien vers l’accueil.

describe('LogoBrandSection – accessibility (axe)', () => {
	it.each([
		{ theme: 'compte-ameli', mobileVersion: true },
		{ theme: 'ameli', mobileVersion: true },
		{ theme: 'ameli-pro', mobileVersion: true },
		{ theme: 'ameli', mobileVersion: false },
		{ theme: 'ameli-pro', mobileVersion: false },
	] as const)('renders one named home link with decorative logos for $theme (mobile $mobileVersion)', async ({ theme, mobileVersion }) => {
		const wrapper = mount(LogoBrandSection, {
			props: { theme, mobileVersion, homeLink: { href: '/' } },
			attachTo: document.body,
		})

		try {
			const links = wrapper.findAll('a[href]')
			expect(links).toHaveLength(1)
			expect(links[0]?.attributes('aria-label')).toContain('Retour')
			expect(links[0]?.attributes('aria-label')).toContain('l’Assurance Maladie')
			if (theme === 'compte-ameli' && mobileVersion) {
				expect(links[0]?.attributes('aria-label')).not.toContain('Agir ensemble, protéger chacun')
			}
			else {
				expect(links[0]?.attributes('aria-label')).toContain('Agir ensemble, protéger chacun')
			}
			expect(wrapper.get('a').get('img').attributes('alt')).toBe('')
			expect(wrapper.get('svg[role="img"]').attributes('aria-hidden')).toBe('true')
			assertNoA11yViolations(await axe(wrapper.element as HTMLElement), `LogoBrandSection – ${theme}`, { ignoreRules: ['region'] })
		}
		finally {
			wrapper.unmount()
		}
	})
	it('keeps informative images accessible without a home link', async () => {
		const wrapper = mount(LogoBrandSection, {
			props: { theme: 'ameli-pro', homeLink: {} },
			attachTo: document.body,
		})
		try {
			expect(wrapper.get('img').attributes('alt')).toBe('AmeliPro')
			expect(wrapper.get('svg[role="img"]').attributes('aria-hidden')).not.toBe('true')
			assertNoA11yViolations(await axe(wrapper.element as HTMLElement), 'LogoBrandSection – no home link', { ignoreRules: ['region'] })
		}
		finally {
			wrapper.unmount()
		}
	})

	it('has no obvious axe violations with default theme and brand content', async () => {
		const wrapper = mount(LogoBrandSection, {
			global: {
				stubs: {
					RouterLink: true,
				},
			},
			props: {
				headingLevelTitle: 1,
				headingLevelSubtitle: 2,
				theme: 'default',
				serviceTitle: 'Service Title',
				serviceSubTitle: 'Service Sub Title',
				homeLink: {
					href: '/',
					ariaLabel: 'Accueil du site',
				},
			},
			attachTo: document.body,
		})

		const results = await axe(wrapper.element as HTMLElement)
		assertNoA11yViolations(results, 'LogoBrandSection – default theme', {
			ignoreRules: ['region'],
		})

		wrapper.unmount()
	})

	it('has no axe violations when falling back to a real <a> without vue-router', async () => {
		const wrapper = mount(LogoBrandSection, {
			props: {
				headingLevelTitle: 1,
				headingLevelSubtitle: 2,
				theme: 'default',
				serviceTitle: 'Service Title',
				homeLink: {
					to: '/accueil',
					ariaLabel: 'Accueil du site',
				},
			},
			attachTo: document.body,
		})

		const results = await axe(wrapper.element as HTMLElement)
		assertNoA11yViolations(results, 'LogoBrandSection – fallback anchor without vue-router', {
			ignoreRules: ['region'],
		})

		wrapper.unmount()
	})
})
