import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import UserMenuBtn from '../UserMenuBtn.vue'
import { nextTick } from 'vue'

describe('UserMenuBtn', () => {
	it('renders the component', () => {
		const wrapper = mount(UserMenuBtn, {
			props: {
				modelValue: null,
				menuItems: [{ text: 'Item 1', value: 'item1' }],
				additionalInformation: 'Additional Info',
				fullName: 'John Doe',
				hideLogoutBtn: false,
				isMobileView: false,
				hideUserIcon: false,
			},
		})
		expect(wrapper.exists()).toBe(true)
	})

	it('displays the full name', () => {
		const wrapper = mount(UserMenuBtn, {
			props: {
				modelValue: null,
				fullName: 'John Doe',
			},
		})
		expect(wrapper.text()).toContain('John Doe')
	})

	it('passes additionalInformation unchanged to the desktop subtitle', () => {
		const additionalInformation = 'Médecin généraliste\n3 rue Victor-Hugo\n78470 Saint-Rémy-lès-Chevreuse'
		const wrapper = mount(UserMenuBtn, {
			props: {
				fullName: 'Georges Duval',
				additionalInformation,
				isMobileView: false,
			},
		})

		expect(wrapper.get('.subtitle').element.textContent).toBe(additionalInformation)
	})

	it('keeps the complete label text in the menu item DOM', async () => {
		const label = 'Informations détaillées sur le compte professionnel'
		const wrapper = mount(UserMenuBtn, {
			props: {
				fullName: 'Georges Duval',
				menuItems: [{ text: label, value: 'professional-account' }],
				hideLogoutBtn: true,
			},
			attachTo: document.body,
		})

		await wrapper.get('.sy-user-menu-btn').trigger('click')

		expect(document.body.querySelector('.item-title')?.textContent).toBe(label)

		wrapper.unmount()
	})

	it('does not render logout button when hidden', () => {
		const wrapper = mount(UserMenuBtn, {
			props: {
				modelValue: null,
				hideLogoutBtn: true,
			},
		})
		expect(wrapper.find('.logout').exists()).toBe(false)
	})

	it('renders user icon when not hidden', () => {
		const wrapper = mount(UserMenuBtn, {
			props: {
				modelValue: null,
				hideUserIcon: false,
			},
		})
		expect(wrapper.find('.vd-user-icon').exists()).toBe(true)
	})

	it('does not render user icon when hidden', () => {
		const wrapper = mount(UserMenuBtn, {
			props: {
				modelValue: null,
				hideUserIcon: true,
			},
		})
		expect(wrapper.find('.vd-user-icon').exists()).toBe(false)
	})

	it('emits "update:modelValue" when selected changes', async () => {
		const wrapper = mount(UserMenuBtn, {
			props: {
				modelValue: null,
			},
		})
		wrapper.vm.$emit('update:modelValue', 'item1')
		await nextTick()
		const emitted = wrapper.emitted('update:modelValue')
		expect(emitted).toBeTruthy()
		if (emitted && emitted[0]) {
			expect(emitted[0]).toEqual(['item1'])
		}
	})

	it('computes mobile view correctly based on props and display', () => {
		const wrapper = mount(UserMenuBtn, {
			props: {
				modelValue: null,
				isMobileView: true,
			},
		})
		expect(wrapper.vm.isMobileView).toBe(true)
	})
	it('emits "update:modelValue" when updateModelValue is called via event', async () => {
		const wrapper = mount(UserMenuBtn, {
			props: {
				modelValue: null,
				menuItems: [{ text: 'Item 1', value: 'item1' }],
			},
		})

		const SyBtnMenu = wrapper.findComponent({ name: 'SyBtnMenu' })
		// Utiliser le format camelCase pour l'événement, comme déclaré dans le composant SyBtnMenu
		await SyBtnMenu.vm.$emit('update:modelValue', 'test-value')

		expect(wrapper.emitted('update:modelValue')).toBeTruthy()
		expect(wrapper.emitted('update:modelValue')![0]).toEqual(['test-value'])
	})

	it('possède la prop logoutText  custom', async () => {
		const customLogoutText = 'Déconnexion'
		const wrapper = mount(UserMenuBtn, {
			props: {
				modelValue: null,
				logoutText: customLogoutText,
				hideLogoutBtn: false,
				menuItems: [{ text: 'Item 1', value: 'item1' }],
				fullName: 'John Doe',
				isMobileView: false,
				hideUserIcon: false,
			},
		})

		// Vérifier directement que la prop est correctement passée au composant
		expect(wrapper.props('logoutText')).toBe(customLogoutText)
	})

	it('possède la prop logoutText  par défaut', async () => {
		const defaultLogoutText = 'Se déconnecter'
		const wrapper = mount(UserMenuBtn, {
			props: {
				modelValue: null,
				hideLogoutBtn: false,
				menuItems: [{ text: 'Item 1', value: 'item1' }],
				fullName: 'John Doe',
				isMobileView: false,
				hideUserIcon: false,
			},
		})

		// Vérifier directement que la prop est correctement passée au composant
		expect(wrapper.props('logoutText')).toBe(defaultLogoutText)
	})
})

// Version mobile (isMobileView) : l'activateur devient une icône seule, l'identité
// (fullName / additionalInformation) doit alors être reportée dans le menu déroulant.
describe('UserMenuBtn - responsive identity', () => {
	const menuItems = [{ text: 'Mon compte', value: 'account' }]

	it('shows fullName and additionalInformation in the dropdown on mobile', async () => {
		const wrapper = mount(UserMenuBtn, {
			props: {
				menuItems,
				fullName: 'Jean Dupont',
				additionalInformation: 'Administrateur',
				isMobileView: true,
			},
			attachTo: document.body,
		})

		await wrapper.find('.sy-user-menu-btn').trigger('click')

		const identity = document.body.querySelector('.sy-user-menu-identity')
		expect(identity).not.toBeNull()
		expect(identity?.textContent).toContain('Jean Dupont')
		expect(identity?.textContent).toContain('Administrateur')

		wrapper.unmount()
	})

	it('renders custom menu header content in the popin outside the options list', async () => {
		const wrapper = mount(UserMenuBtn, {
			props: { menuItems },
			slots: {
				'menu-header': '<div class="custom-menu-header">Informations professionnelles</div>',
			},
			attachTo: document.body,
		})

		await wrapper.find('.sy-user-menu-btn').trigger('click')

		const header = document.body.querySelector('.custom-menu-header')
		expect(header?.textContent).toBe('Informations professionnelles')
		expect(header?.closest('[role="menu"]')).toBeNull()

		wrapper.unmount()
	})

	it('preserves the header-list-item slot and identityListItem options', async () => {
		const wrapper = mount(UserMenuBtn, {
			props: {
				isMobileView: true,
				vuetifyOptions: { identityListItem: { 'data-testid': 'identity-list-item' } },
			},
			slots: {
				'header-list-item': '<span class="legacy-identity">Informations personnalisées</span>',
			},
			attachTo: document.body,
		})

		await wrapper.get('.sy-user-menu-btn').trigger('click')

		const identity = document.body.querySelector('[data-testid="identity-list-item"]')
		expect(identity?.querySelector('.legacy-identity')?.textContent).toBe('Informations personnalisées')
		expect(identity?.closest('[role="menu"]')).toBeNull()

		wrapper.unmount()
	})

	it('does not render a focusable menu list when all menu content is hidden', async () => {
		const wrapper = mount(UserMenuBtn, {
			props: { menuItems: [], hideLogoutBtn: true },
			slots: {
				'menu-header': '<div>Informations professionnelles</div>',
			},
			attachTo: document.body,
		})

		await wrapper.get('.sy-user-menu-btn').trigger('click')

		expect(document.body.querySelector('[role="menu"]')).toBeNull()

		wrapper.unmount()
	})

	it('does not announce a menu popup when the popin only contains menu-header', () => {
		const wrapper = mount(UserMenuBtn, {
			props: { menuItems: [], hideLogoutBtn: true },
			slots: {
				'menu-header': '<div>Informations professionnelles</div>',
			},
		})

		expect(wrapper.get('.sy-user-menu-btn').attributes('aria-haspopup')).toBeUndefined()
	})

	it('announces a menu popup when the popin contains menu items', () => {
		const wrapper = mount(UserMenuBtn, {
			props: { menuItems: [{ text: 'Mon compte', value: 'account' }], hideLogoutBtn: true },
		})

		expect(wrapper.get('.sy-user-menu-btn').attributes('aria-haspopup')).toBe('menu')
	})

	it('renders the default slot as a menu item while retaining the logout option setting', async () => {
		const wrapper = mount(UserMenuBtn, {
			props: { menuItems: [], hideLogoutBtn: true },
			slots: {
				default: '<div role="menuitem" class="custom-logout">Quitter</div>',
			},
			attachTo: document.body,
		})

		await wrapper.get('.sy-user-menu-btn').trigger('click')

		expect(document.body.querySelector('[role="menu"] .custom-logout')?.textContent).toBe('Quitter')

		wrapper.unmount()
	})

	it('does not duplicate the identity in the dropdown on desktop', async () => {
		const wrapper = mount(UserMenuBtn, {
			props: {
				menuItems,
				fullName: 'Jean Dupont',
				isMobileView: false,
			},
			attachTo: document.body,
		})

		await wrapper.find('.sy-user-menu-btn').trigger('click')

		expect(document.body.querySelector('.sy-user-menu-identity')).toBeNull()

		wrapper.unmount()
	})

	it('keeps the identity block when the default slot replaces the logout menu item', async () => {
		const wrapper = mount(UserMenuBtn, {
			props: {
				fullName: 'Jean Dupont',
				isMobileView: true,
			},
			slots: {
				default: '<div class="custom-content">Contenu personnalisé</div>',
			},
			attachTo: document.body,
		})

		await wrapper.find('.sy-user-menu-btn').trigger('click')

		expect(document.body.querySelector('.sy-user-menu-identity')).not.toBeNull()
		expect(document.body.querySelector('[role="menu"] .custom-content')).not.toBeNull()

		wrapper.unmount()
	})
})

// UserMenuBtn est un wrapper de SyBtnMenu : le focus est délégué (activateur = override
// global _btns.scss, items = _menus.scss). jsdom ne calcule pas :focus-visible : on
// vérifie le prérequis — l'activateur est un <button> natif focusable.
describe('UserMenuBtn - focus', () => {
	const menuItems = [{ text: 'Mon compte', value: 'account' }]

	it('renders the activator as a native <button> so the global focus ring applies', () => {
		const wrapper = mount(UserMenuBtn, { props: { menuItems } })
		expect(wrapper.get('.sy-user-menu-btn').element.tagName).toBe('BUTTON')
		wrapper.unmount()
	})

	it('is focusable', () => {
		const wrapper = mount(UserMenuBtn, { props: { menuItems }, attachTo: document.body })
		const button = wrapper.get('.sy-user-menu-btn').element as HTMLButtonElement
		button.focus()
		expect(document.activeElement).toBe(button)
		wrapper.unmount()
	})
})
