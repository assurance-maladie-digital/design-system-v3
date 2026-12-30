import SySelect from '../SySelect.vue'

describe('SySelect - combobox focus', () => {
	it('closes the menu on Tab from the clear button', () => {
		cy.mountWithVuetify(SySelect, {
			props: {
				label: 'Choisir une option',
				clearable: true,
				modelValue: 'a',
				items: [
					{ text: 'Option A', value: 'a' },
					{ text: 'Option B', value: 'b' },
				],
			},
		})

		cy.get('input[role="combobox"]').focus().trigger('keydown', { key: 'ArrowDown' })
		cy.get('input[role="combobox"]').should('have.attr', 'aria-expanded', 'true')
		cy.get('.sy-select__clear-button').focus().trigger('keydown', { key: 'Tab' })
		cy.get('input[role="combobox"]').should('have.attr', 'aria-expanded', 'false')
		cy.get('.sy-select__clear-button').should('be.focused')
	})

	it('returns focus to the combobox after clicking an option in multiple mode', () => {
		cy.mountWithVuetify(SySelect, {
			props: {
				label: 'Choisir des options',
				multiple: true,
				items: [
					{ text: 'Option A', value: 'a' },
					{ text: 'Option B', value: 'b' },
				],
			},
		})

		cy.get('input[role="combobox"]').focus().trigger('keydown', { key: 'ArrowDown' })
		cy.contains('[role="option"]', 'Option B').click()
		cy.get('input[role="combobox"]').should('be.focused').and('have.attr', 'aria-expanded', 'true')
	})

	it('keeps focus on the input while navigating the listbox', () => {
		cy.mountWithVuetify(SySelect, {
			props: {
				label: 'Choisir une option',
				items: [
					{ text: 'Option A', value: 'a' },
					{ text: 'Option B', value: 'b' },
				],
			},
		})

		cy.get('input[role="combobox"]').focus().trigger('keydown', { key: 'ArrowDown' })
		cy.get('input[role="combobox"]').should('be.focused').and('have.attr', 'aria-expanded', 'true')
		cy.get('input[role="combobox"]').invoke('attr', 'aria-activedescendant').then((id) => {
			cy.get(`#${id}`).should('have.attr', 'role', 'option').and('contain.text', 'Option A')
		})

		cy.get('input[role="combobox"]').trigger('keydown', { key: 'ArrowDown' })
		cy.get('input[role="combobox"]').should('be.focused')
		cy.contains('[role="option"]', 'Option B').invoke('attr', 'id').then((id) => {
			cy.get('input[role="combobox"]').should('have.attr', 'aria-activedescendant', id)
		})

		cy.get('input[role="combobox"]').trigger('keydown', { key: 'Enter' })
		cy.get('input[role="combobox"]').should('be.focused').and('have.value', 'Option B')
		cy.get('input[role="combobox"]').should('have.attr', 'aria-expanded', 'false')
	})
})
