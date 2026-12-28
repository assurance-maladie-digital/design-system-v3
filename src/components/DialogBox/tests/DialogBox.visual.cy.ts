import { h } from 'vue'
import DialogBox from '../DialogBox.vue'

const dialogTransitionOptions = {
	global: {
		stubs: {
			'transition': false,
			'transition-group': false,
		},
	},
} as const

function waitForDialogTransitionEnd() {
	cy.get('.v-overlay__content')
		.should('be.visible')
		.and('not.have.class', 'dialog-transition-enter-active')
}

// Déclenche `:focus-visible` via l'option native focus({ focusVisible: true }).
const focusVisible = (selector: string) =>
	cy.get(selector).then(($el) => {
		($el[0] as HTMLElement).focus({ focusVisible: true } as FocusOptions)
	})

describe('DialogBox - Visual regression tests', () => {
	// Global view kept on purpose: the centered position of the dialog in the
	// viewport (and its scrim) is part of the verified rendering.
	it('displays the opened dialog box', () => {
		cy.mountWithVuetify(DialogBox, {
			...dialogTransitionOptions,
			props: {
				'modelValue': true,
				'title': 'Confirmer la suppression',
				'onUpdate:modelValue': () => {},
			},
			slots: {
				default: () => h('p', 'Êtes-vous sûr de vouloir supprimer cet élément ?'),
			},
		})

		cy.get('.v-dialog').should('be.visible')
		waitForDialogTransitionEnd()
		cy.matchImageSnapshot('dialog-box-default')
	})

	it('displays the dialog box without actions', () => {
		cy.mountWithVuetify(DialogBox, {
			...dialogTransitionOptions,
			props: {
				'modelValue': true,
				'title': 'Information',
				'hideActions': true,
				'onUpdate:modelValue': () => {},
			},
			slots: {
				default: () => h('p', 'Ceci est un message informatif.'),
			},
		})

		cy.get('.v-dialog').should('be.visible')
		waitForDialogTransitionEnd()
		cy.matchImageSnapshot('dialog-box-no-actions')
	})

	it('displays the dialog box with custom texts', () => {
		cy.mountWithVuetify(DialogBox, {
			...dialogTransitionOptions,
			props: {
				'modelValue': true,
				'title': 'Valider le formulaire',
				'cancelBtnText': 'Annuler',
				'confirmBtnText': 'Valider',
				'onUpdate:modelValue': () => {},
			},
			slots: {
				default: () => h('p', 'Souhaitez-vous valider ce formulaire ?'),
			},
		})

		cy.get('.v-dialog').should('be.visible')
		waitForDialogTransitionEnd()
		cy.matchImageSnapshot('dialog-box-custom-texts')
	})

	it('displays the scrollable dialog box', () => {
		cy.mountWithVuetify(DialogBox, {
			...dialogTransitionOptions,
			props: {
				'modelValue': true,
				'title': 'Dialog scrollable',
				'scrollable': true,
				'onUpdate:modelValue': () => {},
			},
			slots: {
				default: () => h(
					'div',
					Array.from({ length: 20 }, (_, index) =>
						h('p', { class: 'mb-4' }, `Ligne de contenu numéro ${index + 1}`),
					),
				),
			},
		})

		cy.get('.v-dialog').should('be.visible')
		waitForDialogTransitionEnd()
		cy.matchImageSnapshot('dialog-box-scrollable')
	})

	// Bouton de validation standalone → ring DS via l'override global `_btns.scss` (2px primary,
	// offset 3px). DialogBox ne redéfinit plus de ring scoped pour ces boutons.
	it('shows the global DS ring on a focused confirm button', () => {
		cy.mountWithVuetify(DialogBox, {
			...dialogTransitionOptions,
			props: {
				'modelValue': true,
				'title': 'Confirmer la suppression',
				'onUpdate:modelValue': () => {},
			},
			slots: {
				default: () => h('p', 'Êtes-vous sûr de vouloir supprimer cet élément ?'),
			},
		})

		cy.get('.v-dialog').should('be.visible')
		waitForDialogTransitionEnd()
		focusVisible('[data-test-id="confirm-btn"]')
		cy.matchImageSnapshot('dialog-box-confirm-focus')
	})

	// Région scrollable focusable au clavier (tabindex 0, role="region") → nouveau ring DS inset.
	it('shows the DS ring on the focused scrollable content region', () => {
		cy.mountWithVuetify(DialogBox, {
			...dialogTransitionOptions,
			props: {
				'modelValue': true,
				'title': 'Dialog scrollable',
				'scrollable': true,
				'onUpdate:modelValue': () => {},
			},
			slots: {
				default: () => h(
					'div',
					Array.from({ length: 20 }, (_, index) =>
						h('p', { class: 'mb-4' }, `Ligne de contenu numéro ${index + 1}`),
					),
				),
			},
		})

		cy.get('.v-dialog').should('be.visible')
		waitForDialogTransitionEnd()
		focusVisible('.sy-dialog-box-content--scrollable')
		cy.matchImageSnapshot('dialog-box-scrollable-focus')
	})

	// Régression #2941 : la croix de fermeture est centrée sur la première ligne du titre.
	// Capture serrée sur l'en-tête : sur la vue globale, un décalage de quelques pixels
	// de l'icône reste sous le seuil de différence.
	it('aligns the close button with the title', () => {
		cy.mountWithVuetify(DialogBox, {
			...dialogTransitionOptions,
			props: {
				'modelValue': true,
				'title': 'Confirmer la suppression',
				'onUpdate:modelValue': () => {},
			},
		})

		cy.get('.v-dialog').should('be.visible')
		waitForDialogTransitionEnd()
		cy.matchImageSnapshot('dialog-box-title', cy.get('.sy-dialog-box-title'))
	})

	it('aligns the close button with the first line of a long title', () => {
		cy.mountWithVuetify(DialogBox, {
			...dialogTransitionOptions,
			props: {
				'modelValue': true,
				'title': 'Un titre de boîte de dialogue suffisamment long pour passer sur plusieurs lignes',
				'width': '400px',
				'onUpdate:modelValue': () => {},
			},
		})

		cy.get('.v-dialog').should('be.visible')
		waitForDialogTransitionEnd()
		cy.matchImageSnapshot('dialog-box-title-long', cy.get('.sy-dialog-box-title'))
	})
})
