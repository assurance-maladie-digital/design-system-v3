import PageLayout from '../PageLayout.vue'
import { h } from 'vue'

const props = {
	headerInfos: {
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
	},
	footerInfos: {
		version: '0.1.0-SNAPSHOT',
		a11yCompliance: 'non-conforme',
		aboutHref: '/inscription/#/apropos',
		configurationHref: '/inscription/#/aide?scroll=configuration',
		legalNoticeHref: '/inscription/#/mentionslegales',
		cguHref: '/inscription/#/cgu',
		noA11y: true,
		backOffice: false,
	},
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

	it('displays the open user menu', () => {
		cy.viewport(1280, 800)
		mountLayout()

		cy.get('.sy-user-menu-btn').click()
		cy.get('.sy-page-layout__user-menu-details').should('be.visible')
		cy.matchImageSnapshot('page-layout-user-menu-open', cy.get('.sy-page-layout__user-menu-details'))
	})

	it('displays the footer version with the same color as the footer links', () => {
		cy.viewport(1280, 800)
		mountLayout()

		cy.get('.vd-footer-bar .version').should('have.css', 'color', 'rgb(255, 255, 255)')
	})

	it('fits header, content and footer within 320px (reflow)', () => {
		cy.viewport(320, 800)
		mountLayout()

		cy.get('.sy-page-layout').should('be.visible')
		cy.get('header, main, footer').each(($el) => {
			expect($el[0]!.getBoundingClientRect().right).to.be.at.most(320)
		})
	})

	for (const width of [320, 375]) {
		it(`keeps the user menu inside the ${width}px viewport`, () => {
			cy.viewport(width, 800)
			mountLayout()
			cy.get('.v-application__wrap').invoke('css', 'padding', '0')

			cy.get('.sy-user-menu-btn').should(($btn) => {
				expect($btn[0]!.getBoundingClientRect().right).to.be.at.most(width)
			})
		})
	}

	for (const width of [1280, 2000]) {
		it(`spans header, content and footer over the full ${width}px viewport`, () => {
			cy.viewport(width, 800)
			mountLayout()
			// Le harnais Cypress ajoute 16px de padding autour du composant monté.
			cy.get('.v-application__wrap').invoke('css', 'padding', '0')

			cy.get('.sy-page-layout').should('be.visible')
			// Vuetify force `html { overflow-y: scroll }` : la barre de défilement réduit la largeur disponible.
			cy.document().then((doc) => {
				const availableWidth = doc.documentElement.clientWidth
				expect(availableWidth).to.be.within(width - 20, width)
				cy.get('.inner-header, main, footer').each(($el) => {
					const rect = $el[0]!.getBoundingClientRect()
					expect(rect.left).to.be.closeTo(0, 1)
					expect(rect.width).to.be.closeTo(availableWidth, 1)
				})
			})
		})
	}

	it('keeps the start of the content below the fixed header after the skip link, on a long page', () => {
		cy.viewport(1280, 800)
		cy.mountWithVuetify(PageLayout, {
			props,
			slots: {
				default: () => h('div', { style: 'height: 2000px' }, [h('h2', { id: 'first-heading' }, 'Début du contenu')]),
			},
		})
		cy.get('.v-application__wrap').invoke('css', 'padding', '0')

		cy.get('.sy-skip-link').focus().click()
		cy.get('main').should('be.focused')
		cy.get('#first-heading').should(($heading) => {
			const header = $heading[0]!.ownerDocument.querySelector('.sticky-header')!
			expect($heading[0]!.getBoundingClientRect().top).to.be.at.least(header.getBoundingClientRect().bottom)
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
