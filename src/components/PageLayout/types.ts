import type { RouteLocationRaw } from 'vue-router'

/** Élément du menu utilisateur. */
export interface PageLayoutUserMenuItem {
	/** Libellé affiché. */
	text: string
	/** Valeur de l'élément, renvoyée par `v-model:user-menu-value`. */
	value: string
	/** URL externe. */
	link?: string
	/** Route interne. */
	to?: RouteLocationRaw
	/** Icône (chemin SVG `@mdi/js`). */
	icon?: string
}

/** Props transmises au `UserMenuBtn`, plus les options propres au `PageLayout`. */
export interface PageLayoutUserMenuProps {
	/** Nom affiché de l'utilisateur. */
	fullName?: string
	/** Information complémentaire affichée sous le nom. */
	additionalInformation?: string
	/** Éléments du menu. */
	menuItems?: PageLayoutUserMenuItem[]
	/** Masque le bouton de déconnexion. */
	hideLogoutBtn?: boolean
	/** Masque l'icône utilisateur. */
	hideUserIcon?: boolean
	/** Force l'affichage mobile du bouton. */
	isMobileView?: boolean
	/** Libellé du bouton de déconnexion. */
	logoutText?: string
	/** Masque le menu utilisateur sous le breakpoint `md`. */
	hideOnMobile?: boolean
}
