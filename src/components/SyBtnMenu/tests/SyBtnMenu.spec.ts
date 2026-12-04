import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import { defineComponent, h, nextTick } from 'vue'
import SyBtnMenu from '../SyBtnMenu.vue'

describe('SyBtnMenu', () => {
	it('renders the component with default props', () => {
		const wrapper = mount(SyBtnMenu, {
			props: {
				primaryInfo: 'John Doe',
			},
			attachTo: document.body,
		})

		expect(wrapper.exists()).toBe(true)
		expect(wrapper.text()).toContain('John Doe')

		wrapper.unmount()
	})

	it('shows secondaryInfo if provided', () => {
		const wrapper = mount(SyBtnMenu, {
			props: {
				primaryInfo: 'John Doe',
				secondaryInfo: 'Additional Info',
			},
			attachTo: document.body,
		})

		expect(wrapper.text()).toContain('Additional Info')

		wrapper.unmount()
	})

	it('emits "update:modelValue" when an item is selected', async () => {
		const wrapper = mount(SyBtnMenu, {
			props: {
				modelValue: null,
				menuItems: [
					{ text: 'Option 1', value: 'option1' },
					{ text: 'Option 2', value: 'option2' },
				],
				primaryInfo: 'John Doe',
			},
			attachTo: document.body,
		})

		const button = wrapper.find('.sy-user-menu-btn')
		await button.trigger('click')

		expect(wrapper.vm.isOpen).toBe(true)

		const listItem = wrapper.findAllComponents({ name: 'VListItem' }).at(0)
		expect(listItem).toBeTruthy()
		await listItem?.trigger('click')

		expect(wrapper.emitted('update:modelValue')).toBeTruthy()
		expect(wrapper.emitted('update:modelValue')![0]).toEqual([
			{ text: 'Option 1', value: 'option1' },
		])

		wrapper.unmount()
	})

	it('toggles the menu open and closed', async () => {
		const wrapper = mount(SyBtnMenu, {
			props: {
				primaryInfo: 'John Doe',
			},
			attachTo: document.body,
		})

		const button = wrapper.find('.sy-user-menu-btn')
		expect(wrapper.vm.isOpen).toBe(false)

		await button.trigger('click')
		expect(wrapper.vm.isOpen).toBe(true)

		await button.trigger('click')
		expect(wrapper.vm.isOpen).toBe(false)

		wrapper.unmount()
	})

	it('formats menu items correctly', () => {
		const wrapper = mount(SyBtnMenu, {
			props: {
				primaryInfo: 'John Doe',
				menuItems: ['Option 1', 'Option 2'],
			},
			attachTo: document.body,
		})

		const formattedItems = wrapper.vm.formattedItems
		expect(formattedItems).toEqual([
			{ text: 'Option 1', value: 'Option 1' },
			{ text: 'Option 2', value: 'Option 2' },
		])

		wrapper.unmount()
	})

	it('updates selectedItem when modelValue changes', async () => {
		const wrapper = mount(SyBtnMenu, {
			props: {
				modelValue: 'initial-value',
				primaryInfo: 'John Doe',
			},
			attachTo: document.body,
		})

		expect(wrapper.vm.selectedItem).toBe('initial-value')

		await wrapper.setProps({ modelValue: 'new-value' })
		expect(wrapper.vm.selectedItem).toBe('new-value')

		wrapper.unmount()
	})

	it('renders the primaryInfo in a span when isMobileVersion and hideIcon are true', async () => {
		const wrapper = mount(SyBtnMenu, {
			props: {
				primaryInfo: 'John Doe',
				isMobileView: true,
				hideIcon: true,
			},
			attachTo: document.body,
		})

		const span = wrapper.find('span.font-weight-bold.text-caption')

		expect(span.text()).toBe('John Doe')

		wrapper.unmount()
	})

	it('does not render the span if isMobileVersion is false', () => {
		const wrapper = mount(SyBtnMenu, {
			props: {
				primaryInfo: 'John Doe',
				isMobileView: false,
				hideIcon: true,
			},
			attachTo: document.body,
		})

		const span = wrapper.find('span.font-weight-bold.text-sm-caption')
		expect(span.exists()).toBe(false)

		wrapper.unmount()
	})

	it('does not render the span if hideIcon is false', () => {
		const wrapper = mount(SyBtnMenu, {
			props: {
				primaryInfo: 'John Doe',
				isMobileView: true,
				hideIcon: false,
			},
			attachTo: document.body,
		})

		const span = wrapper.find('span.font-weight-bold.text-sm-caption')
		expect(span.exists()).toBe(false)

		wrapper.unmount()
	})

	it('renders a prepend icon when menu item provides icon', async () => {
		const wrapper = mount(SyBtnMenu, {
			props: {
				primaryInfo: 'John Doe',
				menuItems: [
					{ text: 'Administration', value: 'admin', icon: 'mdi-account' },
				],
			},
			attachTo: document.body,
		})

		await wrapper.find('.sy-user-menu-btn').trigger('click')
		await nextTick()

		const prependIcon = document.body.querySelector('.v-list-item__prepend .v-icon') as HTMLElement | null
		expect(prependIcon).not.toBeNull()
		expect(prependIcon?.classList.contains('mdi-account')).toBe(true)

		wrapper.unmount()
	})

	it('does not render a prepend icon when menu item has no icon', async () => {
		const wrapper = mount(SyBtnMenu, {
			props: {
				primaryInfo: 'John Doe',
				menuItems: [
					{ text: 'Administration', value: 'admin' },
				],
			},
			attachTo: document.body,
		})

		await wrapper.find('.sy-user-menu-btn').trigger('click')

		const prependIcon = wrapper.find('.v-list-item__prepend .v-icon')
		expect(prependIcon.exists()).toBe(false)

		wrapper.unmount()
	})

	// showIdentityInList : en mode icône seule, l'identité (primaryInfo/secondaryInfo)
	// est masquée dans l'activateur ; elle doit alors réapparaître en tête du menu.
	// Le menu (VMenu) est téléporté hors de l'arbre DOM du wrapper : on interroge
	// document.body (cf. tests existants sur .v-list-item__prepend plus haut).
	describe('identity in list', () => {
		it('shows primaryInfo and secondaryInfo in the menu when iconOnly and showIdentityInList are true', async () => {
			const wrapper = mount(SyBtnMenu, {
				props: {
					primaryInfo: 'Identity positive test',
					secondaryInfo: 'Secondary positive test',
					iconOnly: true,
					showIdentityInList: true,
				},
				attachTo: document.body,
			})

			await wrapper.find('.sy-user-menu-btn').trigger('click')

			const identity = [...document.body.querySelectorAll('.sy-user-menu-identity')]
				.find(element => element.textContent?.includes('Identity positive test'))
			expect(identity).not.toBeNull()
			expect(identity?.textContent).toContain('Secondary positive test')

			wrapper.unmount()
		})

		it('keeps the icon-only activator circular', () => {
			const wrapper = mount(SyBtnMenu, {
				props: { primaryInfo: 'Jean Dupont', iconOnly: true },
				attachTo: document.body,
			})

			expect(wrapper.get('.sy-user-menu-btn').classes()).toContain('rounded-circle')

			wrapper.unmount()
		})

		it('does not force the circle on the full-width activator', () => {
			const wrapper = mount(SyBtnMenu, {
				props: { primaryInfo: 'Jean Dupont' },
				attachTo: document.body,
			})

			expect(wrapper.get('.sy-user-menu-btn').classes()).not.toContain('rounded-circle')

			wrapper.unmount()
		})

		// L'état « menu ouvert » de l'activateur est stylé via `[aria-expanded="true"]` : si VMenu
		// cessait de poser cet attribut, le fond disparaîtrait sans que rien n'échoue.
		it('marks the activator as expanded while the menu is open', async () => {
			const wrapper = mount(SyBtnMenu, {
				props: { primaryInfo: 'Jean Dupont', menuItems: ['Option 1'] },
				attachTo: document.body,
			})

			const activator = wrapper.get('.sy-user-menu-btn')
			expect(activator.attributes('aria-expanded')).toBe('false')

			await activator.trigger('click')

			expect(activator.attributes('aria-expanded')).toBe('true')

			wrapper.unmount()
		})

		it('exposes aria-controls only once the menu it references exists', async () => {
			const wrapper = mount(SyBtnMenu, {
				props: { primaryInfo: 'Jean Dupont', menuItems: ['Option 1'] },
				attachTo: document.body,
			})

			const activator = wrapper.get('.sy-user-menu-btn')
			expect(activator.attributes('aria-controls')).toBeUndefined()
			expect(activator.attributes('aria-owns')).toBeUndefined()

			await activator.trigger('click')

			const controls = activator.attributes('aria-controls')
			expect(controls).toBeTruthy()
			expect(document.getElementById(controls!)).not.toBeNull()

			wrapper.unmount()
		})

		// #2863 : `aria-owns` faisait entrer tout le popin ouvert dans le nom accessible du bouton.
		it('does not attach the open menu to the button with aria-owns', async () => {
			const wrapper = mount(SyBtnMenu, {
				props: { primaryInfo: 'Jean Dupont', menuItems: ['Option 1'] },
				attachTo: document.body,
			})

			const activator = wrapper.get('.sy-user-menu-btn')
			await activator.trigger('click')

			expect(activator.attributes('aria-expanded')).toBe('true')
			expect(activator.attributes('aria-owns')).toBeUndefined()

			wrapper.unmount()
		})

		it('does not show the identity block when showIdentityInList is false (default)', async () => {
			const wrapper = mount(SyBtnMenu, {
				props: {
					primaryInfo: 'Identity disabled test',
					secondaryInfo: 'Administrateur',
					iconOnly: true,
					hideLogoutBtn: true,
				},
				attachTo: document.body,
			})

			await wrapper.find('.sy-user-menu-btn').trigger('click')

			expect([...document.body.querySelectorAll('.sy-user-menu-identity')]
				.some(element => element.textContent?.includes('Identity disabled test'))).toBe(false)

			wrapper.unmount()
		})

		it('does not show the identity block when iconOnly is false, even if showIdentityInList is true', async () => {
			const wrapper = mount(SyBtnMenu, {
				props: {
					primaryInfo: 'Desktop identity test',
					showIdentityInList: true,
				},
				attachTo: document.body,
			})

			await wrapper.find('.sy-user-menu-btn').trigger('click')

			expect([...document.body.querySelectorAll('.sy-user-menu-identity')]
				.some(element => element.textContent?.includes('Desktop identity test'))).toBe(false)

			wrapper.unmount()
		})

		it('enables the menu (not disabled) when only the identity block would be shown', async () => {
			const wrapper = mount(SyBtnMenu, {
				props: {
					primaryInfo: 'Identity only test',
					iconOnly: true,
					showIdentityInList: true,
					hideLogoutBtn: true,
				},
				attachTo: document.body,
			})

			await wrapper.find('.sy-user-menu-btn').trigger('click')

			expect([...document.body.querySelectorAll('.sy-user-menu-identity')]
				.some(element => element.textContent?.includes('Identity only test'))).toBe(true)

			wrapper.unmount()
		})

		// Le bloc d'identité est visible dans le popin, mais reste hors de la liste des options.
		it('keeps the identity block restituable outside the menu options', async () => {
			const wrapper = mount(SyBtnMenu, {
				props: {
					primaryInfo: 'ARIA identity test',
					secondaryInfo: 'Administrateur',
					iconOnly: true,
					showIdentityInList: true,
				},
				attachTo: document.body,
			})

			await wrapper.find('.sy-user-menu-btn').trigger('click')

			const identity = [...document.body.querySelectorAll('.sy-user-menu-identity')]
				.find(element => element.textContent?.includes('ARIA identity test'))!
			expect(identity.getAttribute('aria-hidden')).toBeNull()
			expect(identity.getAttribute('role')).toBeNull()
			expect(identity.closest('[role="menu"]')).toBeNull()
			expect(identity.matches('[role="menuitem"]')).toBe(false)

			wrapper.unmount()
		})

		// Le contenu personnalisé du popin ne fait pas partie de la liste des options.
		it('renders the menu-header slot outside the menu options', async () => {
			const wrapper = mount(SyBtnMenu, {
				props: {
					primaryInfo: 'Custom slot identity test',
					hideLogoutBtn: true,
				},
				slots: {
					'menu-header': '<div class="custom-menu-header">Custom details</div>',
				},
				attachTo: document.body,
			})

			await wrapper.find('.sy-user-menu-btn').trigger('click')

			const customContent = document.body.querySelector('.custom-menu-header')!
			expect(customContent.textContent).toBe('Custom details')
			expect(customContent.closest('[role="menu"]')).toBeNull()
			expect([...document.body.querySelectorAll('.sy-user-menu-identity')]
				.some(element => element.textContent?.includes('Custom slot identity test'))).toBe(false)

			wrapper.unmount()
		})

		it('focuses the first focusable item in menu-header before the menu options', async () => {
			const wrapper = mount(SyBtnMenu, {
				props: {
					menuItems: [{ text: 'Mon compte', value: 'account' }],
				},
				slots: {
					'menu-header': '<div><button class="header-action">Mon compte</button></div>',
				},
				attachTo: document.body,
			})

			await wrapper.find('.sy-user-menu-btn').trigger('click')
			await nextTick()

			expect(document.activeElement).toBe(document.body.querySelector('.header-action'))

			wrapper.unmount()
		})

		it('renders footer-list-item when it is the only menu content', async () => {
			const wrapper = mount(SyBtnMenu, {
				props: {
					menuItems: [],
					hideLogoutBtn: true,
				},
				slots: {
					'footer-list-item': '<li role="menuitem" class="custom-footer-item">Aide</li>',
				},
				attachTo: document.body,
			})

			await wrapper.find('.sy-user-menu-btn').trigger('click')

			expect(document.body.querySelector('[role="menu"] .custom-footer-item')?.textContent).toBe('Aide')

			wrapper.unmount()
		})
	})

	// Le ring de focus est géré globalement (_btns.scss) sur le bouton natif ;
	// jsdom ne calcule pas :focus-visible, on vérifie donc les prérequis structurels.
	describe('focus', () => {
		it('renders a native <button> activator so the global focus ring applies', () => {
			const wrapper = mount(SyBtnMenu, {
				props: { primaryInfo: 'John Doe' },
				attachTo: document.body,
			})

			expect(wrapper.get('.sy-user-menu-btn').element.tagName).toBe('BUTTON')

			wrapper.unmount()
		})

		it('activator is focusable', () => {
			const wrapper = mount(SyBtnMenu, {
				props: { primaryInfo: 'John Doe' },
				attachTo: document.body,
			})

			const button = wrapper.get('.sy-user-menu-btn').element as HTMLButtonElement
			button.focus()

			expect(document.activeElement).toBe(button)

			wrapper.unmount()
		})
	})
	// RGAA : deux instances posées sur le même écran ne doivent pas partager les ids
	// du menu ni de ses options — aria-controls et aria-activedescendant pointeraient
	// sinon vers des éléments ambigus pour les aides techniques. useId() étant propre
	// à chaque app, les deux instances sont montées dans le même composant hôte.
	it('generates unique menu and option ids when several instances coexist', async () => {
		const menuItems = [{ text: 'Profil', value: 'profile' }]
		const wrapper = mount(defineComponent({
			setup: () => () => [
				h(SyBtnMenu, { primaryInfo: 'Jean Dupont', menuItems }),
				h(SyBtnMenu, { primaryInfo: 'Jeanne Dupont', menuItems }),
			],
		}), { attachTo: document.body })

		const buttons = wrapper.findAll('.sy-user-menu-btn')

		await buttons[0]!.trigger('click')
		const menuId1 = buttons[0]!.attributes('aria-controls')
		expect(menuId1).toBeTruthy()
		const menu1 = document.getElementById(menuId1!)
		expect(menu1).not.toBeNull()
		const optionId1 = menu1!.querySelector('[role="menuitem"]')?.id
		expect(optionId1).toBeTruthy()

		await buttons[1]!.trigger('click')
		const menuId2 = buttons[1]!.attributes('aria-controls')
		expect(menuId2).toBeTruthy()
		expect(menuId2).not.toBe(menuId1)
		const menu2 = document.getElementById(menuId2!)
		expect(menu2).not.toBeNull()
		const optionId2 = menu2!.querySelector('[role="menuitem"]')?.id
		expect(optionId2).toBeTruthy()
		expect(optionId2).not.toBe(optionId1)

		// Aucun id dupliqué dans tout le document.
		const allIds = [...document.body.querySelectorAll<HTMLElement>('[id]')].map(el => el.id)
		expect(new Set(allIds).size).toBe(allIds.length)

		wrapper.unmount()
	})

	// Le nom accessible du bouton doit rester le même quel que soit le format : ce que la version
	// compacte masque visuellement est reporté dans le libellé lu par les lecteurs d'écran. Sans
	// ça, en icône seule le bouton s'annonce « Menu utilisateur » sans dire de quel compte il
	// s'agit — le bloc d'identité en tête du menu n'y répond pas, il n'est jamais annoncé en
	// navigation clavier.
	describe('activator accessible name', () => {
		const srOnlyText = (wrapper: ReturnType<typeof mount>) =>
			wrapper.get('.sy-user-menu-btn .d-sr-only').text()

		it('keeps the plain label when the identity is visible in the activator', () => {
			const wrapper = mount(SyBtnMenu, {
				props: {
					label: 'Menu utilisateur',
					primaryInfo: 'Jean Dupont',
					secondaryInfo: 'Administrateur',
				},
				attachTo: document.body,
			})

			expect(srOnlyText(wrapper)).toBe('Menu utilisateur')

			wrapper.unmount()
		})

		// Sans encart dans le menu, l'identité n'est restituée nulle part : le nom accessible la
		// reprend donc.
		it('carries the whole identity when the activator is icon only', () => {
			const wrapper = mount(SyBtnMenu, {
				props: {
					label: 'Menu utilisateur',
					primaryInfo: 'Jean Dupont',
					secondaryInfo: 'Administrateur',
					iconOnly: true,
				},
				attachTo: document.body,
			})

			expect(srOnlyText(wrapper)).toBe('Menu utilisateur, Jean Dupont, Administrateur')

			wrapper.unmount()
		})

		// Encart affiché dans le menu : il porte l'identité et sert de libellé au menu. La reprendre
		// dans le nom du bouton la ferait annoncer deux fois (RGAA 10.8).
		it('does not repeat the identity when the menu already shows it', () => {
			const wrapper = mount(SyBtnMenu, {
				props: {
					label: 'Menu utilisateur',
					primaryInfo: 'Jean Dupont',
					secondaryInfo: 'Administrateur',
					iconOnly: true,
					showIdentityInList: true,
				},
				attachTo: document.body,
			})

			expect(srOnlyText(wrapper)).toBe('Menu utilisateur')

			wrapper.unmount()
		})

		it('carries the secondary info only when the mobile version hides it', () => {
			const wrapper = mount(SyBtnMenu, {
				props: {
					label: 'Menu utilisateur',
					primaryInfo: 'Jean Dupont',
					secondaryInfo: 'Administrateur',
					isMobileView: true,
				},
				attachTo: document.body,
			})

			// `primaryInfo` reste affiché dans le bouton : l'ajouter le ferait annoncer deux fois.
			expect(srOnlyText(wrapper)).toBe('Menu utilisateur, Administrateur')

			wrapper.unmount()
		})

		it('omits missing values instead of leaving empty separators', () => {
			const wrapper = mount(SyBtnMenu, {
				props: {
					label: 'Menu utilisateur',
					primaryInfo: 'Jean Dupont',
					iconOnly: true,
				},
				attachTo: document.body,
			})

			expect(srOnlyText(wrapper)).toBe('Menu utilisateur, Jean Dupont')

			wrapper.unmount()
		})
	})
})
