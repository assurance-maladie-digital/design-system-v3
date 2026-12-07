import type { RouteLocationRaw } from 'vue-router'
import type { A11yComplianceType } from '@/components/FooterBar/A11yCompliance'
import type { LinkItem } from '@/components/FooterBar/types'
import type { SocialMediaLink } from '@/components/SocialMediaLinks/types'

type Size = 'xl' | 'lg' | 'md' | 'sm' | 'xs'

/** Props transmises au `HeaderBar`. La largeur est gérée par le `PageLayout`. */
export interface PageLayoutHeaderProps {
	/** Titre du service affiché à côté du logo. */
	serviceTitle?: string
	/** Sous-titre du service. */
	serviceSubtitle?: string
	/** Libellé accessible du lien vers l'accueil. */
	homeAriaLabel?: string
	/** Lien vers l'accueil (route ou URL). */
	homeLink?: {
		'aria-label'?: string
		'to'?: RouteLocationRaw
		'href'?: string
	}
	/** Niveau de titre du nom du service. */
	headingLevelTitle?: 1 | 2 | 3 | 4 | 5 | 6
	/** Garde l'en-tête visible au défilement. */
	sticky?: boolean
	/** Masque l'en-tête au défilement vers le bas sur mobile (nécessite `sticky`). */
	hideWhenDown?: boolean
}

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

/** Props transmises au `FooterBar`. La largeur est gérée par le `PageLayout`. */
export interface PageLayoutFooterProps {
	/** Niveau de conformité RGAA affiché dans le lien vers la déclaration d'accessibilité. */
	a11yCompliance?: A11yComplianceType
	/** Version de l'application affichée. */
	version?: string
	/** Remplace les liens par défaut du pied de page. */
	linkItems?: LinkItem[] | null
	/** Colonnes de liens du mode étendu. */
	items?: LinkItem[] | null
	/** Route du plan du site. */
	sitemapRoute?: RouteLocationRaw
	/** Route de l'aide. */
	helpRoute?: RouteLocationRaw
	/** Route des conditions générales d'utilisation. */
	cguRoute?: RouteLocationRaw
	/** Route de la gestion des cookies. */
	cookiesRoute?: RouteLocationRaw
	/** Route des mentions légales. */
	legalNoticeRoute?: RouteLocationRaw
	/** Route de la déclaration d'accessibilité. */
	a11yStatementRoute?: RouteLocationRaw
	/** Masque le lien vers le plan du site. */
	hideSitemapLink?: boolean
	/** Masque le lien vers l'aide. */
	hideHelpLink?: boolean
	/** Masque le lien vers les CGU. */
	hideCguLink?: boolean
	/** Masque le lien vers la gestion des cookies. */
	hideCookiesLink?: boolean
	/** Masque le lien vers les mentions légales. */
	hideLegalNoticeLink?: boolean
	/** Masque le lien vers la déclaration d'accessibilité. */
	hideA11yLink?: boolean
	/** Masque le logo. */
	hideLogo?: boolean
	/** Masque les liens vers les réseaux sociaux. */
	hideSocialMediaLinks?: boolean
	/** Liens vers les réseaux sociaux. */
	socialMediaLinks?: SocialMediaLink[]
	/** Affiche le pied de page en thème clair. */
	light?: boolean
	/** Active le mode back-office. */
	backOffice?: boolean
	/** Texte affiché en mode back-office. */
	backOfficeText?: string
}

/** Props transmises au `PageContainer`. */
export interface PageLayoutContainerProps {
	/** Largeur maximale du contenu. */
	size?: Size
	/** Espacement horizontal du contenu. */
	spacing?: Size
	/** Couleur de fond du contenu. */
	color?: string
}
