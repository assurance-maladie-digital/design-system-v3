import { createDatePickerResetForm } from './fixtures/createDatePickerResetForm'

// Frappes réelles : le masque DatePicker ne passe pas par le même flux avec setValue.
describe('DatePicker reset validation (#2867)', () => {
	const modes = [
		{ name: 'combined', props: { useCombinedMode: true } },
		{ name: 'text', props: { noCalendar: true } },
	]
	const actions = [
		{ label: 'Clear validation', keepsValue: true },
		{ label: 'Clear date', keepsValue: true },
		{ label: 'Reset date', keepsValue: false },
		{ label: 'Reset form', keepsValue: false },
		{ label: 'Native reset', keepsValue: false },
	]

	modes.forEach(({ name, props }) => {
		actions.forEach(({ label, keepsValue }) => {
			it(`clears success and errors with ${label} (${name})`, () => {
				cy.mountWithVuetify(createDatePickerResetForm(props))
				cy.get('input').first().focus().type('{selectall}{backspace}').type('15052025', { delay: 30 }).blur()
				cy.contains('button', 'Submit').click()
				cy.get('.success-field').should('have.length', 1)
				cy.get('.error-field').should('have.length', 1)

				cy.contains('button', label).click()
				cy.get('.success-field, .error-field').should('not.exist')
				cy.get('input').first().should('have.value', keepsValue ? '15/05/2025' : '')
				cy.contains('La date est requise.').should('not.exist')
				cy.get('[data-testid="start-model"]').should('have.text', keepsValue ? '"15/05/2025"' : 'null')

				cy.contains('button', 'Submit').click()
				cy.get('.error-field').should('have.length', keepsValue ? 1 : 2)
			})
		})
	})
})
