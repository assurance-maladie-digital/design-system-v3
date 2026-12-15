import { defineComponent, h } from 'vue'
import LogoBrandSection from '../LogoBrandSection.vue'

describe('LogoBrandSection grouped home link', () => {
	for (const variant of [
		{ theme: 'ameli', mobileVersion: false },
		{ theme: 'ameli-pro', mobileVersion: false },
		{ theme: 'ameli', mobileVersion: true },
		{ theme: 'ameli-pro', mobileVersion: true },
		{ theme: 'compte-ameli', mobileVersion: true },
	]) {
		it(`keeps both logos clickable with one keyboard stop for ${variant.theme} (mobile ${variant.mobileVersion})`, () => {
			cy.viewport(600, 220)
			cy.mountWithVuetify(defineComponent({
				setup: () => () => h('div', { class: 'pa-4' }, [
					h('button', { 'data-test-id': 'before' }, 'Avant'),
					h(LogoBrandSection, { ...variant, homeLink: { href: '#accueil' } }),
					h('button', { 'data-test-id': 'after' }, 'Après'),
				]),
			}))

			cy.get('.vd-logo-brand-section').should(($link) => {
				const link = $link[0]!.getBoundingClientRect()
				for (const image of $link[0]!.querySelectorAll('img, svg[role="img"]')) {
					const bounds = image.getBoundingClientRect()
					expect(bounds.left).to.be.at.least(link.left)
					expect(bounds.right).to.be.at.most(link.right + 1)
					expect(bounds.top).to.be.at.least(link.top)
					expect(bounds.bottom).to.be.at.most(link.bottom + 1)
				}
			})
			cy.get('.vd-logo-brand-section img').should('be.visible').click()
			cy.location('hash').should('eq', '#accueil')
			cy.window().then((win) => {
				win.location.hash = ''
			})
			cy.get('.vd-logo-brand-section svg[role="img"]').click()
			cy.location('hash').should('eq', '#accueil')

			cy.get('[data-test-id="before"]').focus()
			cy.press(Cypress.Keyboard.Keys.TAB)
			cy.focused().should('have.attr', 'href', '#accueil')
			cy.get('.vd-logo-brand-section').should('have.css', 'outline-style', 'solid')
			cy.screenshot(`logo-brand-${variant.theme}-${variant.mobileVersion ? 'mobile' : 'desktop'}-focus`)
			cy.press(Cypress.Keyboard.Keys.TAB)
			cy.focused().should('have.attr', 'data-test-id', 'after')
		})
	}
})
