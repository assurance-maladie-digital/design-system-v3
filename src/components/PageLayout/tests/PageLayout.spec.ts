import { describe, it, expect, afterEach } from 'vitest'
import { mount } from '@vue/test-utils'
import { createRouter, createMemoryHistory } from 'vue-router'
import { createVuetifyInstance } from '@/vuetifyConfig'
import PageLayout from '../PageLayout.vue'

const router = createRouter({
	history: createMemoryHistory(),
	routes: [
		{ path: '/', component: { template: '<div />' } },
		...['sitemap', 'help', 'cgu', 'cookies', 'legalNotice', 'a11yStatement'].map(name => ({
			path: `/${name}`,
			name,
			component: { template: '<div />' },
		})),
	],
})

type MountOptions = Parameters<typeof mount<typeof PageLayout>>[1]

const footerInfos = {
	version: '0.1.0-SNAPSHOT',
	a11yCompliance: 'non-conforme',
	aboutHref: '/inscription/#/apropos',
	configurationHref: '/inscription/#/aide?scroll=configuration',
	legalNoticeHref: '/inscription/#/mentionslegales',
	cguHref: '/inscription/#/cgu',
	noA11y: true,
	backOffice: false,
} as const

function mountLayout(options: MountOptions = {}) {
	return mount(PageLayout, {
		...options,
		global: {
			plugins: [router, createVuetifyInstance()],
			...options?.global,
		},
	})
}

describe('PageLayout', () => {
	it('affiche le logo amelipro sans icône maison dans le header', () => {
		const wrapper = mountLayout()

		const brand = wrapper.find('header .sy-page-layout__brand')
		expect(brand.find('.v-icon').exists()).toBe(false)
		expect(brand.find('img[alt="Logo de ameli-pro"]').exists()).toBe(true)
	})

	it('permet de surcharger le texte alternatif du logo via locales', () => {
		const wrapper = mountLayout({ props: { locales: { logoAlt: 'Accueil ameli-pro' } } })

		expect(wrapper.find('header .sy-page-layout__brand img').attributes('alt')).toBe('Accueil ameli-pro')
	})

	it('colore le séparateur du logo avec la couleur courante plutôt qu’une valeur en dur', () => {
		const wrapper = mountLayout()

		expect(wrapper.find('header .sy-page-layout__brand svg').attributes('fill')).toBe('currentColor')
	})

	it('affiche le numéro 3608 et, sans footerInfos, seulement le lien d’accessibilité dans le footer', () => {
		const wrapper = mountLayout()

		const footer = wrapper.find('footer')
		expect(footer.find('img[alt="au 3608 : Service gratuit + prix appel"]').exists()).toBe(true)
		const links = footer.findAll('a')
		expect(links.map(a => a.text())).toEqual(['Accessibilité\u00a0: non conforme'])
		expect(links[0]!.attributes('href')).toBe('/a11yStatement')
	})

	it('construit les liens du footer à partir de footerInfos, dans l’ordre, et masque ceux sans href', () => {
		const wrapper = mountLayout({ props: { footerInfos } })

		const links = wrapper.find('footer').findAll('a')
		expect(links.map(a => [a.text(), a.attributes('href')])).toEqual([
			['À propos', '/inscription/#/apropos'],
			['Aide et configuration', '/inscription/#/aide?scroll=configuration'],
			['Mentions légales', '/inscription/#/mentionslegales'],
			['Conditions générales d’utilisation', '/inscription/#/cgu'],
		])
	})

	it('masque chaque lien dont le href n’est pas fourni', () => {
		const wrapper = mountLayout({ props: { footerInfos: { legalNoticeHref: '/mentions', noA11y: true } } })

		expect(wrapper.find('footer').findAll('a').map(a => a.text())).toEqual(['Mentions légales'])
	})

	it('affiche le plan du site, vers la route sitemap, avec showSitemap', () => {
		const wrapper = mountLayout({ props: { footerInfos: { showSitemap: true } } })

		const link = wrapper.find('footer').findAll('a').find(a => a.text() === 'Plan du site')
		expect(link?.attributes('href')).toBe('/sitemap')
	})

	it('masque le plan du site par défaut', () => {
		const wrapper = mountLayout({ props: { footerInfos: { version: '1.0.0' } } })

		expect(wrapper.find('footer').text()).not.toContain('Plan du site')
	})

	it('dirige le plan du site et l’accessibilité vers les routes de sitemapTo et a11yStatementTo', () => {
		const wrapper = mountLayout({ props: { footerInfos: { showSitemap: true, sitemapTo: { name: 'help' }, a11yStatementTo: '/cgu' } } })

		const links = wrapper.find('footer').findAll('a')
		expect(links.map(a => [a.text(), a.attributes('href')])).toEqual([
			['Plan du site', '/help'],
			['Accessibilité\u00a0: non conforme', '/cgu'],
		])
	})

	it('rend une URL absolue de sitemapTo et a11yStatementTo en lien simple, sans route', () => {
		const wrapper = mountLayout({
			props: { footerInfos: { showSitemap: true, sitemapTo: 'https://www.ameli.fr/plan', a11yStatementTo: 'https://www.ameli.fr/accessibilite' } },
		})

		const links = wrapper.find('footer').findAll('a')
		expect(links.map(a => [a.text(), a.attributes('href')])).toEqual([
			['Plan du site', 'https://www.ameli.fr/plan'],
			['Accessibilité\u00a0: non conforme', 'https://www.ameli.fr/accessibilite'],
		])
	})

	it.each([
		['non-conforme', 'non conforme'],
		['partiellement-conforme', 'partiellement conforme'],
		['conforme', 'conforme'],
	] as const)('affiche le niveau de conformité %s dans le lien d’accessibilité', (a11yCompliance, label) => {
		const wrapper = mountLayout({ props: { footerInfos: { a11yCompliance } } })

		expect(wrapper.find('footer').text()).toContain(`Accessibilité\u00a0: ${label}`)
	})

	it('affiche la version de footerInfos dans le footer', () => {
		const wrapper = mountLayout({ props: { footerInfos } })

		expect(wrapper.find('footer').text()).toContain('Version 0.1.0-SNAPSHOT')
	})

	it('n’affiche pas de version sans footerInfos.version', () => {
		const wrapper = mountLayout()

		expect(wrapper.find('footer').text()).not.toContain('Version')
	})

	it('masque les liens et affiche « CNAM - » en mode backOffice', () => {
		const wrapper = mountLayout({ props: { footerInfos: { ...footerInfos, backOffice: true } } })

		const footer = wrapper.find('footer')
		expect(footer.findAll('a')).toHaveLength(0)
		expect(footer.text()).toContain('CNAM -')
	})

	it('permet de surcharger les libellés des liens du footer via locales', () => {
		const wrapper = mountLayout({ props: { footerInfos, locales: { aboutLabel: 'Qui sommes-nous' } } })

		expect(wrapper.find('footer').findAll('a')[0]!.text()).toBe('Qui sommes-nous')
	})

	it('ne rend pas le bandeau du téléservice sans headerInfos.serviceName', () => {
		const wrapper = mountLayout()

		expect(wrapper.find('.sy-page-layout__service-bar').exists()).toBe(false)
		expect(wrapper.find('h1').exists()).toBe(false)
	})

	it('affiche serviceName en titre de niveau 1 dans le bandeau du header', () => {
		const wrapper = mountLayout({ props: { headerInfos: { serviceName: 'Nom du téléservice' } } })

		const bar = wrapper.find('header .sy-page-layout__service-bar')
		expect(bar.find('h1').text()).toBe('Nom du téléservice')
		expect(wrapper.findAll('h1')).toHaveLength(1)
	})

	it('émet back au clic sur « Précédent »', async () => {
		const wrapper = mountLayout({ props: { headerInfos: { serviceName: 'Nom du téléservice' } } })

		const backBtn = wrapper.find('.sy-page-layout__service-bar button')
		expect(backBtn.text()).toBe('Précédent')
		await backBtn.trigger('click')

		expect(wrapper.emitted('back')).toHaveLength(1)
	})

	it('permet de surcharger le libellé du bouton retour via locales', () => {
		const wrapper = mountLayout({ props: { headerInfos: { serviceName: 'Nom' }, locales: { backLabel: 'Retour' } } })

		expect(wrapper.find('.sy-page-layout__service-bar button').text()).toBe('Retour')
	})

	it('utilise homeHref comme lien du logo', () => {
		const wrapper = mountLayout({ props: { headerInfos: { homeHref: '/accueil' } } })

		expect(wrapper.find('header a.logo').attributes('href')).toBe('/accueil')
	})

	it('émet footer-event quand un lien du FooterBar est cliqué', async () => {
		const wrapper = mountLayout({ props: { footerInfos } })

		const link = wrapper.findAll('footer a').find(a => a.text() === 'Mentions légales')
		await link?.trigger('click')

		expect(wrapper.emitted('footer-event')?.[0]).toEqual(['Mentions légales'])
	})

	it('rend le contenu par défaut dans un <main id="main" tabindex="-1"> unique', () => {
		const wrapper = mountLayout({
			slots: { default: '<p class="contenu">Contenu</p>' },
		})

		expect(wrapper.findAll('main')).toHaveLength(1)
		const main = wrapper.find('main')
		expect(main.attributes('id')).toBe('main')
		expect(main.attributes('tabindex')).toBe('-1')
		expect(main.find('.contenu').exists()).toBe(true)
	})

	it('rend un SkipLink en premier, ciblant #main, avec le libellé par défaut', () => {
		const wrapper = mountLayout()

		const link = wrapper.find('a.sy-skip-link')
		expect(link.attributes('href')).toBe('#main')
		expect(link.text()).toBe('Aller au contenu principal')
		expect(wrapper.element.firstElementChild?.matches('nav.sy-skip-link-container')).toBe(true)
	})

	it('utilise mainId comme id du <main> et comme cible du SkipLink', () => {
		const wrapper = mountLayout({ props: { mainId: 'contenu' } })

		expect(wrapper.find('main').attributes('id')).toBe('contenu')
		expect(wrapper.find('a.sy-skip-link').attributes('href')).toBe('#contenu')
	})

	it('ne rend pas de SkipLink avec hideSkipLink', () => {
		const wrapper = mountLayout({ props: { hideSkipLink: true } })

		expect(wrapper.find('a.sy-skip-link').exists()).toBe(false)
	})

	it('permet de surcharger le libellé du SkipLink via locales', () => {
		const wrapper = mountLayout({ props: { locales: { skipLinkLabel: 'Accéder au contenu' } } })

		expect(wrapper.find('a.sy-skip-link').text()).toBe('Accéder au contenu')
	})

	it('garde le libellé par défaut avec une surcharge locales vide', () => {
		const wrapper = mountLayout({ props: { locales: {} } })

		expect(wrapper.find('a.sy-skip-link').text()).toBe('Aller au contenu principal')
	})

	it('applique contentColor au contenu principal', () => {
		const wrapper = mountLayout({ props: { contentColor: 'primary' } })

		expect(wrapper.find('main').classes()).toContain('bg-primary')
	})

	it('ne contraint pas la largeur du header, du contenu et du footer', () => {
		const wrapper = mountLayout()

		expect(wrapper.find('.vd-page-container').exists()).toBe(false)
		expect(wrapper.find('main').attributes('style') ?? '').not.toMatch(/width/)
		expect(wrapper.find('.inner-header').attributes('style') ?? '').not.toMatch(/\d+px/)
	})

	it('est exporté par la librairie', async () => {
		const { PageLayout: exported } = await import('@/components')

		expect(exported).toBeDefined()
	}, 30000)
})

const headerInfos = {
	serviceName: 'PAM',
	homeHref: '/',
	userInformationSummaryInfos: {
		userName: 'John Doe',
		categorieSpecialite: 'Endocrinologue',
		nomCabinet: 'Polyclinique des nuages',
		adresseLigne1: '69 rue du Nirvana',
		adresseLigne2: '00 000 ESPACE',
	},
	userMenuInfos: {
		lastConnexion: 'le 22/10/2023 à 14h56',
		userMenuDetailsInfos: {
			userName: 'Mr John Doe',
			rpps: '14567892',
			adeli: '254685',
			email: 'mrJohnDoe@yahoo.fr',
		},
	},
}

describe('PageLayout – menu utilisateur', () => {
	afterEach(() => {
		document.body.innerHTML = ''
	})

	async function openMenu() {
		const wrapper = mountLayout({ props: { headerInfos }, attachTo: document.body })
		await wrapper.get('.sy-user-menu-btn').trigger('click')
		const menu = document.body.querySelector<HTMLElement>('.sy-page-layout__user-menu-details')
		return { wrapper, menu }
	}

	it('ne rend pas de UserMenuBtn sans userInformationSummaryInfos', () => {
		const wrapper = mountLayout({ props: { headerInfos: { serviceName: 'PAM' } } })

		expect(wrapper.find('.user-menu-btn').exists()).toBe(false)
	})

	it('affiche le nom et les informations de userInformationSummaryInfos dans le bouton fermé', () => {
		const wrapper = mountLayout({ props: { headerInfos } })

		const btn = wrapper.get('header .user-menu-btn')
		expect(btn.text()).toContain('John Doe')
		expect(btn.get('.subtitle').element.textContent).toBe('Polyclinique des nuages\n69 rue du Nirvana')
	})

	it('utilise categorieSpecialite à défaut de nomCabinet', () => {
		const wrapper = mountLayout({
			props: { headerInfos: { userInformationSummaryInfos: { userName: 'John Doe', categorieSpecialite: 'Endocrinologue', adresseLigne1: '69 rue du Nirvana' } } },
		})

		expect(wrapper.get('.user-menu-btn .subtitle').element.textContent).toBe('Endocrinologue\n69 rue du Nirvana')
	})

	it('affiche les deux lignes d’adresse sans nomCabinet ni categorieSpecialite', () => {
		const wrapper = mountLayout({
			props: { headerInfos: { userInformationSummaryInfos: { userName: 'John Doe', adresseLigne1: '69 rue du Nirvana', adresseLigne2: '00 000 ESPACE' } } },
		})

		expect(wrapper.get('.user-menu-btn .subtitle').element.textContent).toBe('69 rue du Nirvana\n00 000 ESPACE')
	})

	it('ignore les lignes absentes de userInformationSummaryInfos', () => {
		const wrapper = mountLayout({
			props: { headerInfos: { userInformationSummaryInfos: { userName: 'John Doe', adresseLigne1: '69 rue du Nirvana' } } },
		})

		expect(wrapper.get('.user-menu-btn .subtitle').element.textContent).toBe('69 rue du Nirvana')
	})

	it('affiche le menu quand userInformationSummaryInfos est fourni après le montage, et le retire ensuite', async () => {
		const wrapper = mountLayout()

		await wrapper.setProps({ headerInfos })
		expect(wrapper.find('.user-menu-btn').exists()).toBe(true)

		await wrapper.setProps({ headerInfos: undefined })
		expect(wrapper.find('.user-menu-btn').exists()).toBe(false)
	})

	it('affiche les informations de userMenuInfos dans le menu ouvert', async () => {
		const { wrapper, menu } = await openMenu()

		const lines = [...menu!.querySelectorAll('p')].map(p => p.textContent?.trim())
		expect(lines).toEqual([
			'Mr John Doe',
			'N° RPPS : 14567892',
			'N° ADELI : 254685',
			'Adresse email : mrJohnDoe@yahoo.fr',
			'Dernière connexion : le 22/10/2023 à 14h56',
		])
		expect(menu!.querySelector('strong')?.textContent).toBe('Mr John Doe')
		wrapper.unmount()
	})

	it('affiche le profil quand il est fourni', async () => {
		const wrapper = mountLayout({
			props: {
				headerInfos: {
					userInformationSummaryInfos: { userName: 'John Doe' },
					userMenuInfos: { userMenuDetailsInfos: { userName: 'Mr John Doe', profil: 'Médecin généraliste' } },
				},
			},
			attachTo: document.body,
		})
		await wrapper.get('.sy-user-menu-btn').trigger('click')

		const lines = [...document.body.querySelectorAll('.sy-page-layout__user-menu-details p')].map(p => p.textContent?.trim())
		expect(lines).toEqual(['Mr John Doe', 'Médecin généraliste'])
		wrapper.unmount()
	})

	it('n’affiche pas le bouton de déconnexion par défaut du UserMenuBtn', async () => {
		const { wrapper } = await openMenu()

		expect(document.body.querySelector('.v-list-item.logout')).toBeNull()
		wrapper.unmount()
	})

	it('émet account au clic sur « Mon compte »', async () => {
		const { wrapper } = await openMenu()

		const btn = wrapper.findAllComponents({ name: 'VBtn' }).find(b => b.text() === 'Mon compte')
		await btn?.trigger('click')

		expect(wrapper.emitted('account')).toHaveLength(1)
		wrapper.unmount()
	})

	it('émet logout au clic sur « Déconnexion »', async () => {
		const { wrapper } = await openMenu()

		const btn = wrapper.findAllComponents({ name: 'VBtn' }).find(b => b.text() === 'Déconnexion')
		await btn?.trigger('click')

		expect(wrapper.emitted('logout')).toHaveLength(1)
		wrapper.unmount()
	})

	it('permet de surcharger les libellés du menu via locales', async () => {
		const wrapper = mountLayout({
			props: { headerInfos, locales: { accountLabel: 'Mon profil', logoutLabel: 'Se déconnecter' } },
			attachTo: document.body,
		})
		await wrapper.get('.sy-user-menu-btn').trigger('click')

		const labels = [...document.body.querySelectorAll('.sy-page-layout__user-menu-details button')].map(b => b.textContent?.trim())
		expect(labels).toEqual(['Mon profil', 'Se déconnecter'])
		wrapper.unmount()
	})
})
