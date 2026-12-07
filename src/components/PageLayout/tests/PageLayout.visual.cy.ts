import PageLayout from '../PageLayout.vue'
import { h } from 'vue'

const props = {
	header: { serviceTitle: 'Mon espace', serviceSubtitle: 'Service de santé' },
	userMenu: { fullName: 'Dr. Jean Dupont', additionalInformation: 'Cabinet médical' },
	footer: { version: '3.0.0', a11yCompliance: 'partially-compliant' },
}

const slots = { default: () => h('p', 'Contenu de la page') }

describe('PageLayout - Visual regression tests', () => {
	// Bug connu du HeaderBar : son handleScroll throttlé peut s'exécuter après le
	// démontage du test précédent (header.value à null). Seule cette erreur est ignorée.
	beforeEach(() => {
		cy.on('uncaught:exception', error => !error.message.includes('reading \'getBoundingClientRect\''))
	})

	function mountLayout() {
		cy.mountWithVuetify(PageLayout, { props, slots })
	}

	it('displays the page layout on desktop', () => {
		cy.viewport(1280, 800)
		mountLayout()

		cy.get('.sy-page-layout').should('be.visible')
		cy.matchImageSnapshot('page-layout-desktop', cy.get('.sy-page-layout'))
	})

	it('displays the page layout on mobile', () => {
		cy.viewport(375, 800)
		mountLayout()

		cy.get('.sy-page-layout').should('be.visible')
		cy.matchImageSnapshot('page-layout-mobile', cy.get('.sy-page-layout'))
	})

	it('fits header, content and footer within 320px (reflow)', () => {
		cy.viewport(320, 800)
		mountLayout()

		cy.get('.sy-page-layout').should('be.visible')
		cy.get('header, main, footer').each(($el) => {
			expect($el[0]!.getBoundingClientRect().right).to.be.at.most(320)
		})
	})

	it('keeps the footer at the bottom of the full-height layout with short content', () => {
		cy.viewport(1280, 800)
		mountLayout()

		cy.get('footer').should(($footer) => {
			const layout = Cypress.$('.sy-page-layout')[0]!.getBoundingClientRect()
			expect(layout.height).to.be.closeTo(800, 1)
			expect($footer[0]!.getBoundingClientRect().bottom).to.be.closeTo(layout.bottom, 1)
		})
	})
})
