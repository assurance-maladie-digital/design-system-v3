import { defineComponent, h } from 'vue'
import { VSheet } from 'vuetify/components/VSheet'
import SyTextField from '../SyTextField.vue'
import DatePicker from '@/components/DatePicker/CalendarMode/DatePicker.vue'
import PeriodField from '@/components/PeriodField/PeriodField.vue'
import { getTextContrast } from '../../../../../cypress/support/contrast'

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

// Les couleurs sont mesurées dans le navigateur, où les styles Vuetify sont appliqués.
describe('SyTextField - readonly contrast across themes', () => {
	for (const theme of ['cnam', 'pa', 'ap']) {
		for (const variantStyle of ['outlined', 'underlined'] as const) {
			it(`keeps the readonly border and text accessible in ${theme}, ${variantStyle}`, () => {
				cy.mountWithVuetify(VSheet, {
					props: { theme },
					slots: { default: () => h(SyTextField, { label: 'Prénom', modelValue: 'Jean', readonly: true, variantStyle }) },
				})

				const expectContrast = () => {
					cy.get('.v-field__outline').should(($outline) => {
						expect(getTextContrast($outline[0]!)).to.be.at.least(3)
					})
					for (const selector of ['input', '.v-field-label--floating']) {
						cy.get(selector).should(($element) => {
							expect(getTextContrast($element[0]!), selector).to.be.at.least(4.5)
						})
					}
				}
				expectContrast()
				cy.get('input').focus().should('be.focused').and('have.attr', 'readonly')
				expectContrast()
				cy.get('input').blur()
				expectContrast()
			})
		}

		it(`keeps the floating label and border readable on a custom background in ${theme}`, () => {
			cy.mountWithVuetify(VSheet, {
				props: { theme },
				slots: { default: () => h(SyTextField, { label: 'Prénom', modelValue: 'Jean', readonly: true, bgColor: 'primary' }) },
			})

			const expectContrast = () => {
				for (const selector of ['input', '.v-field-label--floating', '.v-field__outline']) {
					cy.get(selector).should(($element) => {
						expect(getTextContrast($element[0]!), selector).to.be.at.least(4.5)
					})
				}
			}
			expectContrast()
			cy.get('input').focus().should('be.focused')
			expectContrast()
			cy.get('input').blur()
			expectContrast()
		})
	}
})

describe('SyTextField - native readonly without consultation appearance', () => {
	for (const state of ['error', 'warning', 'success'] as const) {
		it(`keeps the usual white background and value in ${state} state`, () => {
			cy.mountWithVuetify(SyTextField, {
				props: {
					label: 'Nom', modelValue: 'Marie', readonly: true, readonlyAppearance: false,
					showSuccessMessages: true, [`${state}Messages`]: ['Message'],
				},
			})
			cy.get('.v-field').should('have.class', 'bg-white')
			cy.get('input').should('have.attr', 'readonly')
			cy.get('input').should('have.css', 'color', 'rgb(0, 0, 0)')
			cy.get('input').focus().should('be.focused')
			expectThemeColor('.v-field__outline', state === 'error' ? 'error' : `on-${state}-variant`)
		})
	}

	it('keeps an editable calendar activator white with its usual focus color', () => {
		cy.mountWithVuetify(DatePicker, { props: { label: 'Date' } })
		cy.get('.v-field').should('have.class', 'bg-white')
		cy.get('input').should('have.attr', 'readonly')
		cy.get('input').should('have.css', 'color', 'rgb(0, 0, 0)')
		cy.get('input').focus().should('be.focused')
		expectThemeColor('.v-field__outline', 'primary')
	})

	it('keeps usable period dates black even when validation succeeds', () => {
		cy.mountWithVuetify(PeriodField, {
			props: { modelValue: { from: '01/01/2025', to: '31/12/2025' } },
		})
		cy.get('.success-field').should('have.length', 2)
		cy.get('.success-field .v-field').should('have.class', 'bg-white')
		cy.get('input').each(($input) => {
			cy.wrap($input).should('have.css', 'color', 'rgb(0, 0, 0)')
		})
	})
})
