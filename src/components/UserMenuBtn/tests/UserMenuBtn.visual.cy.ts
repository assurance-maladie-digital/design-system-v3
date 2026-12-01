import { h } from 'vue'
import UserMenuBtn from '../UserMenuBtn.vue'

const defaultMenuItems = [
	{ text: 'Mon compte', value: 'account' },
	{ text: 'Paramètres', value: 'settings' },
]

// Déclenche :focus-visible via l'option native focus({ focusVisible: true }).
const focusVisible = (selector: string) =>
	cy.get(selector).then(($el) => {
		($el[0] as HTMLElement).focus({ focusVisible: true } as FocusOptions)
	})

describe('UserMenuBtn - Visual regression tests', () => {
	it('keeps a surface background when the popin contains only custom content', () => {
		cy.mountWithVuetify(UserMenuBtn, {
			props: { menuItems: [], hideLogoutBtn: true },
			slots: {
				'menu-header': () => h('div', 'Contenu personnalisé'),
			},
		})

		cy.get('.sy-user-menu-btn').click()
		cy.get('.sy-user-menu-content').should(($content) => {
			expect(getComputedStyle($content[0]!).backgroundColor).not.to.equal('rgba(0, 0, 0, 0)')
		})
	})

	it('displays secondary information and menu item labels on multiple lines', () => {
		cy.viewport(1280, 720)

		cy.mountWithVuetify(UserMenuBtn, {
			props: {
				fullName: 'Georges Duval',
				additionalInformation: 'Médecin généraliste\n3 rue Victor-Hugo\n78470 Saint-Rémy-lès-Chevreuse',
				menuItems: [{ text: 'Informations détaillées sur le compte professionnel', value: 'professional-account' }],
				hideLogoutBtn: true,
				vuetifyOptions: {
					menu: { width: '220px', minWidth: '220px', maxWidth: '220px' },
				},
			},
		})

		cy.get('.subtitle').should(($subtitle) => {
			const subtitle = $subtitle[0]!
			const lineHeight = Number.parseFloat(getComputedStyle(subtitle).lineHeight)

			expect(getComputedStyle(subtitle).whiteSpace).to.equal('pre-line')
			expect(subtitle.getBoundingClientRect().height).to.be.greaterThan(lineHeight * 2)
		})

		cy.get('.sy-user-menu-btn').click()
		cy.get('.item-title').should(($title) => {
			const title = $title[0]!
			const lineHeight = Number.parseFloat(getComputedStyle(title).lineHeight)

			expect(['normal', 'wrap']).to.include(getComputedStyle(title).whiteSpace)
			expect(title.getBoundingClientRect().height).to.be.greaterThan(lineHeight)
		})
	})

	it('displays the user menu button by default', () => {
		cy.mountWithVuetify(UserMenuBtn, {
			props: { menuItems: defaultMenuItems },
		})

		cy.get('.user-menu-btn').should('be.visible')
		cy.matchImageSnapshot('user-menu-btn-default', cy.get('.user-menu-btn'))
	})

	it('displays the user menu button with full name', () => {
		cy.mountWithVuetify(UserMenuBtn, {
			props: {
				menuItems: defaultMenuItems,
				fullName: 'Jean Dupont',
				additionalInformation: 'N° 123456789',
			},
		})

		cy.get('.user-menu-btn').should('be.visible')
		cy.matchImageSnapshot('user-menu-btn-with-name', cy.get('.user-menu-btn'))
	})

	it('displays the user menu button without logout', () => {
		cy.mountWithVuetify(UserMenuBtn, {
			props: {
				menuItems: defaultMenuItems,
				hideLogoutBtn: true,
			},
		})

		cy.get('.user-menu-btn').should('be.visible')
		cy.matchImageSnapshot('user-menu-btn-no-logout', cy.get('.user-menu-btn'))
	})
})

// Version mobile : l'activateur devient une icône seule et l'identité, masquée dans le bouton,
// est reportée en tête du menu. Rien de tout ça n'est vérifiable en test unitaire — jsdom
// n'applique pas les feuilles de style et `getComputedStyle` est neutralisé par le setup — d'où
// cette capture, qui fige d'un coup le bouton circulaire, le disque de l'avatar, l'encart teinté
// avec son arrondi et ses marges, et le décalage du menu sous l'activateur.
describe('UserMenuBtn - Mobile visual regression tests', () => {
	it('preserves line breaks in the identity block', () => {
		cy.viewport(390, 700)
		cy.mountWithVuetify(UserMenuBtn, {
			props: {
				menuItems: defaultMenuItems,
				fullName: 'Jean Dupont',
				additionalInformation: 'Médecin généraliste\n3 rue Victor-Hugo\n78470 Saint-Rémy-lès-Chevreuse',
			},
		})

		cy.get('.sy-user-menu-btn').click()
		cy.get('.identity-secondary-info').should(($info) => {
			const info = $info[0]!
			const lineHeight = Number.parseFloat(getComputedStyle(info).lineHeight)

			expect(getComputedStyle(info).whiteSpace).to.equal('pre-line')
			expect(info.getBoundingClientRect().height).to.be.greaterThan(lineHeight * 2)
		})
	})

	it('displays the icon-only activator with the identity block in the open menu', () => {
		// Largeur mobile : `smAndDown` bascule le composant en icône seule, comme en usage réel.
		cy.viewport(390, 700)

		cy.mountWithVuetify(UserMenuBtn, {
			props: {
				menuItems: defaultMenuItems,
				fullName: 'Jean Dupont',
				additionalInformation: 'N° 123456789',
			},
		})

		cy.get('.sy-user-menu-btn').click()
		cy.get('.v-overlay__content').should('be.visible')
		cy.get('.sy-user-menu-identity').should('be.visible')

		// Le focus part sur le premier item à l'ouverture (assertion avant le blur :
		// l'autofocus est one-shot, aucun vol de focus tardif possible ensuite) ; on le
		// retire pour que la capture ne dépende pas du ring de l'item, déjà couvert par
		// les tests de focus. La capture garde ensuite le ring de l'activateur visible
		// (focusVisible ci-dessous) pour éviter une régression du focus.
		cy.get('.v-list-item').should('be.focused')
		cy.document().then((doc) => {
			if (doc.activeElement instanceof HTMLElement) {
				doc.activeElement.blur()
			}
		})
		focusVisible('.sy-user-menu-btn')

		cy.matchImageSnapshot('user-menu-btn-mobile-menu-open')
	})
})

describe('UserMenuBtn - Focus visual regression tests', () => {
	// Activateur (SyBtnMenu) : ring standard global (2px primary, offset 3px), dessiné
	// hors de la boîte du bouton : padding 10px autour de la capture élément.
	it('shows the standard ring on the activator button', () => {
		cy.mountWithVuetify(UserMenuBtn, {
			props: { menuItems: defaultMenuItems, fullName: 'Jean Dupont' },
		})

		focusVisible('.sy-user-menu-btn')
		cy.matchImageSnapshot('user-menu-btn-focus', cy.get('.user-menu-btn'), { padding: 10 })
	})
})
