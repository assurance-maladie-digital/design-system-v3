import PeriodField from '../PeriodField.vue'
import { getTextContrast } from '../../../../cypress/support/contrast'

describe('PeriodField - Visual regression tests', () => {
	// Viewport réduit : le champ prend toute la largeur du viewport.
	beforeEach(() => {
		cy.viewport(450, 150)
	})

	it('displays the period field by default', () => {
		cy.mountWithVuetify(PeriodField)

		cy.get('.period-field').should('be.visible')
		cy.matchImageSnapshot('period-field-default', cy.get('.period-field'), { padding: 10 })
	})

	it('displays the period field with a value', () => {
		cy.mountWithVuetify(PeriodField, {
			props: {
				modelValue: { from: '01/01/2025', to: '31/12/2025' },
			},
		})

		cy.get('.period-field').should('be.visible')
		cy.matchImageSnapshot('period-field-with-value', cy.get('.period-field'), { padding: 10 })
	})

	it('keeps usable calendar values neutral in success state', () => {
		cy.mountWithVuetify(PeriodField, {
			props: { modelValue: { from: '01/01/2025', to: '31/12/2025' } },
		})

		cy.get('.success-field .v-field').should('have.class', 'bg-white')
		cy.get('.success-field').should('have.length', 2)
		cy.get('input').should('have.length', 2).each(($input) => {
			cy.wrap($input).should(($element) => {
				const style = getComputedStyle($element[0]!)
				expect(style.color).to.equal('rgb(0, 0, 0)')
				expect(getTextContrast($element[0]!)).to.be.at.least(4.5)
			})
		})
	})

	it('displays the period field in no calendar mode', () => {
		cy.mountWithVuetify(PeriodField, {
			props: { noCalendar: true },
		})

		cy.get('.period-field').should('be.visible')
		cy.matchImageSnapshot('period-field-no-calendar', cy.get('.period-field'), { padding: 10 })
	})

	it('displays the period field as required', () => {
		cy.mountWithVuetify(PeriodField, {
			props: { required: true },
		})

		cy.get('.period-field').should('be.visible')
		cy.matchImageSnapshot('period-field-required', cy.get('.period-field'), { padding: 10 })
	})
})
