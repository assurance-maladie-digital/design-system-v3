import { addons } from 'storybook/manager-api'
import type { API } from 'storybook/manager-api'
import './addons/conformite/register'
// Après Conformité : les panneaux s'affichent dans l'ordre d'enregistrement, Figma en dernier
import './addons/designs/register'
import { registerVersionsAddon } from './addons/versions'
import cnamTheme from './CnamTheme'
import paTheme from './PaTheme'
import apTheme from './ApTheme'
import ap2026Theme from './Ap2026Theme'
import { renderSidebarLabel } from './sidebarIcons'

const channel = addons.getChannel()
registerVersionsAddon()

addons.setConfig({
	sidebar: { renderLabel: renderSidebarLabel },
})

type Theme = 'cnam' | 'pa' | 'ap' | 'ap2026'

const getCurrentTheme = (): Theme => {
	return (localStorage.getItem('storybook-theme') as Theme) ?? 'cnam'
}

const getThemeConfig = (theme: Theme) => {
	switch (theme) {
		case 'pa':
			return paTheme
		case 'ap':
			return apTheme
		case 'ap2026':
			return ap2026Theme
		default:
			return cnamTheme
	}
}

const applyThemeClass = (theme: Theme) => {
	document.documentElement.classList.remove(
		'theme-cnam',
		'theme-pa',
		'theme-ap',
		'theme-ap2026',
	)

	document.documentElement.classList.add(`theme-${theme}`)
}

const hiddenIdsByTheme: Record<Theme, string[]> = {
	cnam: [
		'composants-structure-footerbar--back-office',
		'composants-structure-footerbar--with-phone-number',
		'composants-boutons-usermenubtn--with-ps-info',
		'composants-données-accordion--with-custom-content',
		'composants-layout-pagecontainer--with-header-and-footer',
		'guide-du-dev-équivalence-des-composants-amelipro--docs',
		'guide-du-dev-layout-utiliser-pagelayout',
	],

	pa: [
		'composants-structure',
		'composants-boutons-usermenubtn--with-ps-info',
		'composants-données-accordion--with-custom-content',
		'composants-layout-pagecontainer--with-header-and-footer',
		'guide-du-dev-layout-utiliser-pagelayout',
	],

	ap: [
		'composants-données-logo',
		'composants-données-logobrandsection',
		'guide-du-dev-formulaires-validation',
		'guide-du-dev-migration',
		'composants-boutons-franceconnectbtn',
	],

	ap2026: [
		'guide-du-dev',
		'guide-du-dev-migration',
		'design-tokens-conteneurs-de-page',
		'design-tokens-couleurs--border-section',
		'design-tokens-couleurs--overlay-section',
		'design-tokens-couleurs--interaction-section',
		'design-tokens-couleurs--disabled-section',
		'design-tokens-couleurs--feedback-section',
		'design-tokens-couleurs-correspondances-couleurs--docs',
		'démarrer-créer-une-issue--creeruneissue',
		'design-tokens-arrondis',
		'design-tokens-elevations',
		'design-tokens-styles-typographiques',
		'composants-vue-d-ensemble--docs',
	],
}

const allowedEquivalenceIdsByTheme: Partial<Record<Theme, string[]>> = {
	ap: [
		'guide-du-dev-équivalence-des-composants-amelipro',
		'composants-layout-pagelayout',
	],

	pa: [
		'guide-du-dev-équivalence-des-composants-portail-agent',
	],
}

const makeThemeFilter = (theme: Theme) => {
	return (item: { id?: string, name?: string }) => {
		const id = (item.id ?? '').toLowerCase()
		const name = (item.name ?? '').toLowerCase()

		const hiddenIds = hiddenIdsByTheme[theme] ?? []

		if (
			hiddenIds.some(hiddenId =>
				id.startsWith(hiddenId),
			)
		) {
			return false
		}

		if (id.startsWith('guide-du-dev-équivalence-des-composants')) {
			const allowedIds
				= allowedEquivalenceIdsByTheme[theme] ?? []

			return allowedIds.some(allowedId =>
				id.startsWith(allowedId),
			)
		}

		if (id.startsWith('composants-layout-pagelayout')) {
			const allowedIds
				= allowedEquivalenceIdsByTheme[theme] ?? []

			return allowedIds.some(allowedId =>
				id.startsWith(allowedId),
			)
		}

		if (theme === 'ap2026') {
			if (id.startsWith('templates')) {
				return false
			}

			if (id.startsWith('composants-')) {
				return id.startsWith('composants-amelipro')
			}

			return true
		}

		const isAmeliorate
			= id.includes('amelipro')
				|| name.includes('amelipro')

		return !isAmeliorate
	}
}

const getCurrentItemIdFromUrl = () => {
	const params = new URLSearchParams(window.location.search)
	const path = params.get('path') ?? ''
	const match = path.match(/docs\/(.+)$/)
	return match?.[1] ?? null
}

const updateTheme = (api: API, themeValue?: string) => {
	const theme = (themeValue ?? 'cnam') as Theme

	applyThemeClass(theme)

	addons.setConfig({
		theme: getThemeConfig(theme),
	})

	api.experimental_setFilter(
		'theme',
		makeThemeFilter(theme),
	)

	const currentItemId = getCurrentItemIdFromUrl()

	if (currentItemId) {
		const isAllowed = makeThemeFilter(theme)({
			id: currentItemId,
		})

		if (!isAllowed) {
			api.selectStory('démarrer-accueil--docs')
		}
	}
}
addons.register(
	'theme-sidebar-filter',
	(api) => {
		updateTheme(
			api,
			getCurrentTheme(),
		)

		channel.on(
			'storybook-theme-change',
			(theme) => {
				updateTheme(api, theme)
			},
		)
	},
)

if (typeof window !== 'undefined') {
	const originalSetItem
		= localStorage.setItem

	localStorage.setItem = function (
		key,
		value,
	) {
		originalSetItem.call(
			this,
			key,
			value,
		)

		if (key === 'storybook-theme') {
			channel.emit(
				'storybook-theme-change',
				value,
			)
		}
	}

	window.addEventListener(
		'storage',
		(event) => {
			if (
				event.key === 'storybook-theme'
			) {
				channel.emit(
					'storybook-theme-change',
					event.newValue ?? 'cnam',
				)
			}
		},
	)
}
