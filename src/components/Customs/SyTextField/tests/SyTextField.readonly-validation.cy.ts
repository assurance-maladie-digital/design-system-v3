import { defineComponent, h } from 'vue'
import SyTextField from '../SyTextField.vue'

const expectThemeColor = (selector: string, token: string) => {
	cy.get(selector).should(($element) => {
		const style = getComputedStyle($element[0]!)
		const channels = style.getPropertyValue(`--v-theme-${token}`).trim().split(/,\s*/).join(', ')
		expect(style.color).to.equal(`rgb(${channels})`)
	})
}

describe('SyTextField - readonly validation colors', () => {
	for (const state of ['warning', 'success']) {
		for (const modelValue of ['', 'Jean']) {
			it(`preserves ${state} colors with ${modelValue ? 'a value' : 'an empty field'}, at rest and on focus`, () => {
				const props = {
					label: 'Prénom',
					modelValue,
					warningMessages: state === 'warning' ? ['Attention'] : [],
					successMessages: state === 'success' ? ['Saisie valide'] : [],
					showSuccessMessages: true,
				}

				const labelSelector = modelValue ? '.v-field-label--floating' : '.v-field__field > .v-label'
				cy.mountWithVuetify(defineComponent({
					setup: () => () => h('div', [
						h(SyTextField, { ...props, modelValue: 'Jean', class: 'reference-field' }),
						h(SyTextField, { ...props, readonly: true, class: 'readonly-field' }),
					]),
				}))
				const expectLabelColor = (selector: string) => {
					cy.get(`.readonly-field ${selector}`).should(($label) => {
						const reference = $label[0]!.ownerDocument.querySelector('.reference-field .v-field-label--floating')!
						expect(getComputedStyle($label[0]!).color).to.equal(getComputedStyle(reference).color)
					})
				}
				cy.get('.readonly-field .v-messages').should('contain.text', state === 'warning' ? 'Attention' : 'Saisie valide')
				expectThemeColor('.readonly-field .v-field__outline', `on-${state}-variant`)
				expectLabelColor(labelSelector)
				cy.get('.readonly-field input').focus().should('be.focused').and('have.attr', 'readonly')
				expectThemeColor('.readonly-field .v-field__outline', `on-${state}-variant`)
				expectLabelColor('.v-field-label--floating')
				cy.get('.readonly-field input').blur()
				expectThemeColor('.readonly-field .v-field__outline', `on-${state}-variant`)
				expectLabelColor(labelSelector)
			})
		}
	}
})
