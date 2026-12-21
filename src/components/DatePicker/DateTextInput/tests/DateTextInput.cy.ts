import DateTextInput from '../DateTextInput.vue'

describe('DateTextInput rapid keyboard input', () => {
	for (const { displayRange, digits, expected } of [
		{ displayRange: false, digits: '15062026', expected: '15/06/2026' },
		{ displayRange: true, digits: '1506202620062026', expected: '15/06/2026 - 20/06/2026' },
	]) {
		it(`preserves rapid typing and editing (range=${displayRange})`, () => {
			cy.mountWithVuetify(DateTextInput, {
				props: { label: 'Date', format: 'DD/MM/YYYY', displayRange },
			})

			cy.get('input').type(digits, { delay: 0 })
			cy.get('input').should('have.value', expected)
			cy.get<HTMLInputElement>('input').then(($input) => {
				const monthStart = displayRange ? 16 : 3
				$input[0]!.setSelectionRange(monthStart, monthStart + 2)
			})
			cy.get('input').type('08', { delay: 0 })
			cy.get('input').should('have.value', displayRange ? '15/06/2026 - 20/08/2026' : '15/08/2026')
		})
	}
})
