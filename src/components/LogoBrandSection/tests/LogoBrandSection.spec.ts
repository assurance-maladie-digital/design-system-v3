import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'

import LogoBrandSection from '../LogoBrandSection.vue'

describe('LogoBrandSection', () => {
	it('renders correctly', () => {
		const wrapper = mount(LogoBrandSection, {
			global: {
				stubs: ['RouterLink', 'Logo'],
			},
			props: {
				headingLevelTitle: 1,
				headingLevelSubtitle: 2,
				theme: 'default',
				serviceTitle: 'Service Title',
				serviceSubTitle: 'Service Sub Title',
				mobileVersion: false,
				reduceLogo: false,
				homeLink: {
					href: '/',
				},
			},
		})

		expect(wrapper.html()).toMatchSnapshot()
	})

	it('renders correctly with service computed', () => {
		const wrapper = mount(LogoBrandSection, {
			global: {
				stubs: ['RouterLink', 'Logo'],
			},
			props: {
				headingLevelTitle: 1,
				headingLevelSubtitle: 2,
				theme: 'default',
				serviceTitle: 'Service Title',
				serviceSubTitle: 'Service Sub Title',
			},
		})

		expect(wrapper.text()).toContain('Service Title')
	})

	it('renders correctly with service computed', () => {
		const wrapper = mount(LogoBrandSection, {
			global: {
				stubs: ['RouterLink', 'Logo'],
			},
			props: {
				headingLevelTitle: 1,
				headingLevelSubtitle: 2,
				theme: 'compte-entreprise',
			},
		})

		expect(wrapper.text()).toContain('Compte entreprise')
	})

	it('renders correctly with height', () => {
		const wrapper = mount(LogoBrandSection, {
			global: {
				stubs: ['RouterLink', 'Logo'],
			},
			props: {
				headingLevelTitle: 1,
				headingLevelSubtitle: 2,
				theme: 'default',
				serviceTitle: 'Service Title',
				serviceSubTitle: 'Service Sub Title',
				mobileVersion: false,
				reduceLogo: false,
				homeLink: {
					href: '/',
				},
			},
		})

		const mainDiv = wrapper.find('.vd-logo-brand-section')
		expect(mainDiv.attributes('style')).toContain('height: 64px')
	})

	it('renders correctly with showServiceSubTitle', () => {
		const wrapper = mount(LogoBrandSection, {
			global: {
				stubs: ['RouterLink', 'Logo'],
			},
			props: {
				headingLevelTitle: 1,
				headingLevelSubtitle: 2,
				theme: 'default',
				serviceTitle: 'Service Title',
				serviceSubTitle: 'Service Sub Title',
			},
		})

		expect(wrapper.text()).toContain('Service Sub Title')
	})

	it('renders correctly with no showServiceSubTitle', () => {
		const wrapper = mount(LogoBrandSection, {
			global: {
				stubs: ['RouterLink', 'Logo'],
			},
			props: {
				headingLevelTitle: 1,
				headingLevelSubtitle: 2,
				theme: 'default',
				serviceTitle: 'Service Title',
				serviceSubTitle: '',
			},
		})

		expect(wrapper.find('.vd-title').text()).toBe('Service Title')
	})

	it('renders correctly with default theme', () => {
		const wrapper = mount(LogoBrandSection, {
			global: {
				stubs: ['RouterLink', 'Logo'],
			},
			props: {
				headingLevelTitle: 1,
				headingLevelSubtitle: 2,
				serviceTitle: 'Service Title',
				serviceSubTitle: 'Service Sub Title',
			},
		})

		const divider = wrapper.find('.vd-divider')
		expect(divider.attributes('fill')).toBe('#0C419A')
	})

	it('renders correctly with cnam theme', () => {
		const wrapper = mount(LogoBrandSection, {
			global: {
				stubs: ['RouterLink', 'Logo'],
			},
			props: {
				headingLevelTitle: 1,
				headingLevelSubtitle: 2,
				theme: 'cnam',
				serviceTitle: 'Service Title',
				serviceSubTitle: 'Service Sub Title',
			},
		})

		const divider = wrapper.find('.vd-divider')
		expect(divider.attributes('fill')).toBe('#006386')
	})

	it('renders correctly with compte entreprise theme', () => {
		const wrapper = mount(LogoBrandSection, {
			global: {
				stubs: ['RouterLink', 'Logo'],
			},
			props: {
				headingLevelTitle: 1,
				headingLevelSubtitle: 2,
				theme: 'compte-entreprise',
				serviceTitle: 'Service Title',
				serviceSubTitle: 'Service Sub Title',
			},
		})

		const divider = wrapper.find('.vd-divider')
		expect(divider.attributes('fill')).toBe('#CD545B')
	})

	it('renders correctly with risquePro if no reduceLogo', () => {
		const wrapper = mount(LogoBrandSection, {
			global: {
				stubs: ['RouterLink', 'Logo'],
			},
			props: {
				headingLevelTitle: 1,
				headingLevelSubtitle: 2,
				theme: 'risque-pro',
				reduceLogo: false,
			},
		})

		expect(wrapper.find('logo-stub').attributes('risquepro')).toBe('true')
		expect(wrapper.find('logo-stub').attributes('hidesignature')).toBe('false')
	})

	it('renders correctly with risquePro', () => {
		const wrapper = mount(LogoBrandSection, {
			global: {
				stubs: ['RouterLink', 'Logo'],
			},
			props: {
				headingLevelTitle: 1,
				headingLevelSubtitle: 2,
				theme: 'risque-pro',
				reduceLogo: true,
			},
		})

		expect(wrapper.find('logo-stub').attributes('hidesignature')).toBe('true')
	})

	it('renders correctly with isCompteEntreprise', () => {
		const wrapper = mount(LogoBrandSection, {
			global: {
				stubs: ['RouterLink', 'Logo'],
			},
			props: {
				headingLevelTitle: 1,
				headingLevelSubtitle: 2,
				theme: 'compte-entreprise',
			},
		})

		expect(wrapper.text()).toContain('Compte entreprise')
	})

	it('renders correctly with isCompteAmeliMobile', () => {
		const wrapper = mount(LogoBrandSection, {
			global: {
				stubs: ['RouterLink', 'Logo'],
			},
			props: {
				headingLevelTitle: 1,
				headingLevelSubtitle: 2,
				theme: 'compte-ameli',
				mobileVersion: true,
			},
		})

		const img = wrapper.find('.vd-home-link img')
		expect(img.attributes('alt')).toBe('')
		expect(wrapper.get('a').attributes('aria-label')).toContain('Compte ameli')
	})

	it('renders correctly without signature', () => {
		const wrapper = mount(LogoBrandSection, {
			global: {
				stubs: ['RouterLink', 'Logo'],
			},
			props: {
				headingLevelTitle: 1,
				headingLevelSubtitle: 2,
				theme: 'default',
				reduceLogo: true,
			},
		})

		expect(wrapper.find('logo-stub').attributes('hidesignature')).toBe('true')
	})

	it('renders correctly without hideSignature', () => {
		const wrapper = mount(LogoBrandSection, {
			global: {
				stubs: ['RouterLink', 'Logo'],
			},
			props: {
				headingLevelTitle: 1,
				headingLevelSubtitle: 2,
				theme: 'default',
				reduceLogo: false,
			},
		})

		expect(wrapper.find('logo-stub').attributes('hidesignature')).toBe('false')
	})

	it('renders correctly with secondaryLogo', () => {
		const wrapper = mount(LogoBrandSection, {
			global: {
				stubs: ['RouterLink', 'Logo'],
			},
			props: {
				headingLevelTitle: 1,
				headingLevelSubtitle: 2,
				theme: 'compte-ameli',
			},
		})

		expect(wrapper.find('[alt="Compte ameli"]').exists()).toBe(true)
	})

	it('renders correctly with logoContainerComponent', () => {
		const wrapper = mount(LogoBrandSection, {
			global: {
				stubs: ['RouterLink', 'Logo'],
			},
			props: {
				headingLevelTitle: 1,
				headingLevelSubtitle: 2,
				theme: 'default',
				homeLink: {
					href: '#',
				},
			},
		})

		expect(wrapper.find('a').attributes('href')).toBe('#')
	})

	it('renders correctly RouterLink with logoContainerComponent', () => {
		const wrapper = mount(LogoBrandSection, {
			global: {
				stubs: ['RouterLink', 'Logo'],
			},
			props: {
				headingLevelTitle: 1,
				headingLevelSubtitle: 2,
				theme: 'default',
				homeLink: {
					to: '/',
				},
			},
		})

		expect(wrapper.find('router-link-stub').attributes('to')).toBe('/')
	})

	it('renders correctly with logoContainerComponent', () => {
		const wrapper = mount(LogoBrandSection, {
			global: {
				stubs: ['RouterLink', 'Logo'],
			},
			props: {
				headingLevelTitle: 1,
				headingLevelSubtitle: 2,
				theme: 'default',
				homeLink: {
					href: undefined,
					to: undefined,
				},
			},
		})

		expect(wrapper.find('.vd-home-link').element.tagName).toBe('DIV')
	})

	it('renders the main logo without a secondary logo', () => {
		const wrapper = mount(LogoBrandSection, {
			global: {
				stubs: ['RouterLink', 'Logo'],
			},
			props: {
				headingLevelTitle: 1,
				headingLevelSubtitle: 2,
				theme: 'default',
			},
		})

		expect(wrapper.findAll('.vd-home-link').length).toBe(1)
	})

	it('groups both standard logos in one home link', () => {
		const wrapper = mount(LogoBrandSection, {
			global: {
				stubs: ['RouterLink', 'Logo'],
			},
			props: {
				headingLevelTitle: 1,
				headingLevelSubtitle: 2,
				theme: 'ameli-pro',
			},
		})

		expect(wrapper.findAll('a').length).toBe(1)
		expect(wrapper.get('a').attributes('aria-label')).toContain('AmeliPro')
		expect(wrapper.get('img').attributes('alt')).toBe('')
	})

	it('keeps the secondary logo informative without a home link', () => {
		const wrapper = mount(LogoBrandSection, {
			global: {
				stubs: ['RouterLink', 'Logo'],
			},
			props: {
				headingLevelTitle: 1,
				headingLevelSubtitle: 2,
				theme: 'ameli',
				homeLink: {
					href: undefined,
					to: undefined,
				},
			},
		})

		expect(wrapper.findAll('.vd-home-link')[1]?.element.tagName).toBe('DIV')
	})

	it('includes the visible primary logo text when ariaLabel is not provided', () => {
		const wrapper = mount(LogoBrandSection, {
			global: {
				stubs: ['RouterLink', 'Logo'],
			},
			props: {
				homeLink: { href: '/' },
			},
		})

		expect(wrapper.get('a').attributes('aria-label')).toBe('Sécurité sociale, l’Assurance Maladie, Agir ensemble, protéger chacun, Retour vers accueil du site')
	})

	it('concatenates ariaLabel with the generic label when provided', () => {
		const wrapper = mount(LogoBrandSection, {
			global: {
				stubs: ['RouterLink', 'Logo'],
			},
			props: {
				homeLink: { href: '/', ariaLabel: 'Accueil CNAM' },
			},
		})

		expect(wrapper.get('a').attributes('aria-label')).toBe('Accueil CNAM, Sécurité sociale, l’Assurance Maladie, Agir ensemble, protéger chacun, Retour vers accueil du site')
	})
})
