import SyTextField from '../SyTextField.vue'
import { getTextContrast } from '../../../../../cypress/support/contrast'

// Déclenche :focus-visible via l'option native focus({ focusVisible: true }).
const focusVisible = (selector: string) =>
	cy.get(selector).then(($el) => {
		($el[0] as HTMLElement).focus({ focusVisible: true } as FocusOptions)
	})

const expectThemeColor = (selector: string, token: string) => {
	cy.get(selector).should(($element) => {
		const style = getComputedStyle($element[0]!)
		const channels = style.getPropertyValue(`--v-theme-${token}`).trim().split(/,\s*/).join(', ')
		expect(style.color).to.equal(`rgb(${channels})`)
	})
}

describe('SyTextField - Visual regression tests', () => {
	// Viewport réduit : le champ prend toute la largeur (les tests mobiles
	// ci-dessous surchargent avec leur propre viewport).
	beforeEach(() => {
		cy.viewport(400, 150)
	})

	it('displays the text field by default', () => {
		cy.mountWithVuetify(SyTextField, {
			props: { label: 'Prénom' },
		})

		cy.get('.v-text-field').should('be.visible')
		cy.matchImageSnapshot('sy-text-field-default', cy.get('.v-text-field'), { padding: 10 })
	})

	it('displays the text field with a value', () => {
		cy.mountWithVuetify(SyTextField, {
			props: {
				label: 'Prénom',
				modelValue: 'Jean',
			},
		})

		cy.get('.v-text-field').should('be.visible')
		cy.matchImageSnapshot('sy-text-field-with-value', cy.get('.v-text-field'), { padding: 10 })
	})

	it('displays the text field as required', () => {
		cy.mountWithVuetify(SyTextField, {
			props: {
				label: 'Prénom',
				required: true,
				displayAsterisk: true,
			},
		})

		cy.get('.v-text-field').should('be.visible')
		cy.matchImageSnapshot('sy-text-field-required', cy.get('.v-text-field'), { padding: 10 })
	})

	it('displays the text field in readonly state', () => {
		cy.mountWithVuetify(SyTextField, {
			props: {
				label: 'Prénom',
				modelValue: 'Jean',
				readonly: true,
			},
		})

		cy.get('.v-text-field').should('be.visible')
		cy.matchImageSnapshot('sy-text-field-readonly', cy.get('.v-text-field'), { padding: 10 })
	})

	it('preserves the readonly focus color and restores the resting border on blur', () => {
		cy.mountWithVuetify(SyTextField, {
			props: { label: 'Prénom', modelValue: 'Jean', readonly: true },
		})

		expectThemeColor('.v-field__outline', 'border-variant')
		cy.get('input').focus().should('be.focused').and('have.attr', 'readonly')
		expectThemeColor('.v-field__outline', 'primary')
		cy.get('input').blur()
		expectThemeColor('.v-field__outline', 'border-variant')
	})

	it('preserves readonly error colors at rest and on focus', () => {
		cy.mountWithVuetify(SyTextField, {
			props: { label: 'Prénom', modelValue: 'Jean', readonly: true, errorMessages: ['Valeur incorrecte'] },
		})

		cy.contains('Valeur incorrecte').should('be.visible')
		expectThemeColor('.v-field__outline', 'error')
		expectThemeColor('.v-field-label--floating', 'error')
		cy.get('input').focus().should('be.focused').and('have.attr', 'aria-invalid', 'true')
		expectThemeColor('.v-field__outline', 'error')
		expectThemeColor('.v-field-label--floating', 'error')
	})

	for (const state of ['error', 'warning', 'success'] as const) {
		it(`keeps the readonly value neutral in ${state} state`, () => {
			cy.mountWithVuetify(SyTextField, {
				props: { label: 'Prénom', modelValue: 'Jean', readonly: true, showSuccessMessages: true, [`${state}Messages`]: ['Message'] },
			})

			cy.contains('Message').should('be.visible')
			expectThemeColor('input', 'on-surface')
			cy.get('input').should(($input) => {
				expect(getTextContrast($input[0]!)).to.be.at.least(4.5)
			})
			cy.get('input').focus().should('be.focused')
			expectThemeColor('input', 'on-surface')
			expectThemeColor('.v-field__outline', state === 'error' ? 'error' : `on-${state}-variant`)
		})
	}

	it('displays the text field with clearable', () => {
		cy.mountWithVuetify(SyTextField, {
			props: {
				label: 'Prénom',
				modelValue: 'Jean',
				isClearable: true,
			},
		})

		cy.get('.v-text-field').should('be.visible')
		cy.matchImageSnapshot('sy-text-field-clearable', cy.get('.v-text-field'), { padding: 10 })
	})

	it('displays the text field with prepend icon', () => {
		cy.mountWithVuetify(SyTextField, {
			props: {
				label: 'Recherche',
				prependInnerIcon: 'info',
			},
		})

		cy.get('.v-text-field').should('be.visible')
		cy.matchImageSnapshot('sy-text-field-prepend-icon', cy.get('.v-text-field'), { padding: 10 })
	})

	it('displays the number field with the custom spin buttons', () => {
		cy.mountWithVuetify(SyTextField, {
			props: {
				label: 'Quantité',
				type: 'number',
				modelValue: '42',
			},
		})

		cy.get('.sy-text-field__spinner').should('be.visible')
		cy.matchImageSnapshot('sy-text-field-number', cy.get('.v-text-field'), { padding: 10 })
	})

	it('displays the number field without the spin buttons when hidden', () => {
		cy.mountWithVuetify(SyTextField, {
			props: {
				label: 'Quantité',
				type: 'number',
				modelValue: '42',
				areSpinButtonsHidden: true,
			},
		})

		cy.get('.sy-text-field__spinner').should('not.exist')
		cy.matchImageSnapshot('sy-text-field-number-no-spinner', cy.get('.v-text-field'), { padding: 10 })
	})

	it('displays the number field disabled without the spin buttons', () => {
		cy.mountWithVuetify(SyTextField, {
			props: {
				label: 'Quantité',
				type: 'number',
				modelValue: '42',
				disabled: true,
			},
		})

		cy.get('.sy-text-field__spinner').should('not.exist')
		cy.matchImageSnapshot('sy-text-field-number-disabled', cy.get('.v-text-field'), { padding: 10 })
	})
})

describe('SyTextField - Focus visual regression tests', () => {
	// Bouton d'effacement (VBtn) : ring standard global (2px primary, offset 3px).
	// Viewport réduit : le champ prend toute la largeur du viewport.
	it('shows the ring on the clear button', () => {
		cy.viewport(400, 150)
		cy.mountWithVuetify(SyTextField, {
			props: { label: 'Nom', isClearable: true, modelValue: 'Ceci est un texte' },
		})

		focusVisible('.sy-text-field__clear')
		cy.matchImageSnapshot('sy-text-field-focus-clear', cy.get('.v-text-field'), { padding: 12 })
	})
})

// RGAA 10.4 : à moins de 600 px de large, _forms.scss réduit les icônes et les
// marges internes du champ et laisse tout l'espace au label. Le viewport global
// (1280 px) n'atteint jamais cette media query, d'où un cas mobile dédié.
describe('SyTextField - Mobile visual regression tests', () => {
	it('displays the field with compact icon and input spacing on a narrow screen', () => {
		cy.viewport(375, 667)
		cy.mountWithVuetify(SyTextField, {
			props: {
				label: 'Recherche',
				modelValue: 'Jean',
				prependInnerIcon: 'info',
				isClearable: true,
			},
		})

		cy.get('.v-text-field').should('be.visible')
		cy.matchImageSnapshot('sy-text-field-mobile', cy.get('.v-text-field'), { padding: 10 })
	})

	it('keeps a long label inside the field, before the end icons, at 320px', () => {
		cy.viewport(320, 568)
		cy.mountWithVuetify(SyTextField, {
			props: {
				label: 'Date de début de votre arrêt de travail figurant sur votre prescription médicale',
				prependInnerIcon: 'info',
				isClearable: true,
			},
		})

		cy.get('.v-field').should('be.visible')
		cy.get('.v-field').then(($field) => {
			const fieldRect = $field[0]!.getBoundingClientRect()
			const labelRect = $field.find('.v-field__field .v-label.v-field-label')[0]!.getBoundingClientRect()
			const appendInner = $field.find('.v-field__append-inner')[0]

			expect(labelRect.right, 'label right edge <= field right edge').to.be.at.most(fieldRect.right)
			if (appendInner) {
				expect(labelRect.right, 'label right edge <= end icons left edge').to.be.at.most(appendInner.getBoundingClientRect().left + 1)
			}
		})
		cy.matchImageSnapshot('sy-text-field-mobile-long-label', cy.get('.v-text-field'), { padding: 10 })
	})
})

// RGAA 3.2 : texte de moins de 24 px et non gras, contraste minimal de 4,5:1.
// Mesuré sur le fond blanc et sur le fond par défaut des stories (#e7ecf5).
describe('SyTextField - Text contrast', () => {
	const MIN_CONTRAST = 4.5
	const backgrounds = ['#ffffff', '#e7ecf5']

	const cases = [
		{
			name: 'help text',
			props: { label: 'Prénom', helpText: 'Votre prénom usuel' },
			selector: '.v-messages__message',
		},
		{
			name: 'help text below a message',
			props: { label: 'Prénom', helpText: 'Votre prénom usuel', errorMessages: ['Champ obligatoire'] },
			selector: '.help-text-below',
		},
		{
			name: 'prefix',
			props: { label: 'Montant', prefix: '€', suffix: 'TTC', modelValue: '42' },
			selector: '.v-text-field__prefix__text',
		},
		{
			name: 'suffix',
			props: { label: 'Montant', prefix: '€', suffix: 'TTC', modelValue: '42' },
			selector: '.v-text-field__suffix__text',
		},
		{
			name: 'floating label of a filled neutral field',
			props: { label: 'Montant', modelValue: '42' },
			selector: '.v-field-label--floating',
		},
		...(['error', 'warning', 'success'] as const).flatMap(state => [
			{
				name: `prefix of a field in ${state} state`,
				props: { label: 'Montant', prefix: '€', suffix: 'TTC', modelValue: '42', [`${state}Messages`]: ['Message'] },
				selector: '.v-text-field__prefix__text',
			},
			{
				name: `suffix of a field in ${state} state`,
				props: { label: 'Montant', prefix: '€', suffix: 'TTC', modelValue: '42', [`${state}Messages`]: ['Message'] },
				selector: '.v-text-field__suffix__text',
			},
		]),
	]

	backgrounds.forEach((background) => {
		cases.forEach(({ name, props, selector }) => {
			it(`has a sufficient contrast for the ${name} on ${background}`, () => {
				cy.mountWithVuetify(SyTextField, { props })
				cy.get('.v-application').invoke('css', 'background-color', background)

				cy.get(selector).should('be.visible').first().then(($el) => {
					expect(getTextContrast($el[0]!)).to.be.at.least(MIN_CONTRAST)
				})
			})
		})
	})

	// Régression : les styles readonly forçaient un texte foncé on-surface sur
	// les fonds personnalisés (bgColor), illisible sur un fond foncé. Sur
	// bgColor autre que white, le champ garde les couleurs on-* de Vuetify.
	it('keeps a sufficient contrast for the readonly value and label on a dark custom background', () => {
		cy.mountWithVuetify(SyTextField, {
			props: { label: 'Prénom', modelValue: 'Jean', readonly: true, bgColor: 'primary' },
		})

		cy.get('.v-field').should('have.class', 'bg-primary')
		const expectCustomContrast = () => {
			for (const selector of ['input', '.v-field-label--floating', '.v-field__outline']) {
				cy.get(selector).should('be.visible').should(($el) => {
					expect(getTextContrast($el[0]!), selector).to.be.at.least(MIN_CONTRAST)
				})
			}
		}
		expectCustomContrast()
		cy.get('input').focus().should('be.focused')
		expectCustomContrast()
		cy.get('input').blur()
		expectCustomContrast()
	})
})
