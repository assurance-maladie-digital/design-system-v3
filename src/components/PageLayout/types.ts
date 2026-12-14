import type { RouteLocationRaw } from 'vue-router'

/**
 * Informations affichées dans le bouton du menu utilisateur fermé.
 */
export interface PageLayoutUserSummaryInfos {
	/** Nom de l'utilisateur. */
	userName?: string
	/** Catégorie ou spécialité, affichée à défaut de `nomCabinet`. */
	categorieSpecialite?: string
	/** Nom du cabinet. */
	nomCabinet?: string
	/** Première ligne d'adresse. */
	adresseLigne1?: string
	/** Seconde ligne d'adresse. */
	adresseLigne2?: string
}

/**
 * Détails de l'utilisateur affichés dans le menu utilisateur ouvert.
 */
export interface PageLayoutUserMenuDetailsInfos {
	/** Nom de l'utilisateur, affiché en gras. */
	userName?: string
	/** Profil de l'utilisateur. */
	profil?: string
	/** Numéro RPPS. */
	rpps?: string
	/** Numéro ADELI. */
	adeli?: string
	/** Adresse email. */
	email?: string
}

/**
 * Informations affichées dans le menu utilisateur ouvert.
 */
export interface PageLayoutUserMenuInfos {
	/** Date de dernière connexion, déjà formatée. */
	lastConnexion?: string
	/** Détails de l'utilisateur. */
	userMenuDetailsInfos?: PageLayoutUserMenuDetailsInfos
}

/**
 * Niveau de conformité au RGAA affiché dans le lien d'accessibilité du footer.
 */
export type PageLayoutA11yCompliance = 'non-conforme' | 'partiellement-conforme' | 'conforme'

/**
 * Informations du pied de page de `PageLayout`.
 */
export interface PageLayoutFooterInfos {
	/** Version de l'application, affichée à la fin des liens. */
	version?: string
	/** Niveau de conformité affiché dans le lien d'accessibilité. Par défaut : `non-conforme`. */
	a11yCompliance?: PageLayoutA11yCompliance
	/** Affiche le lien « Plan du site ». Masqué par défaut. */
	showSitemap?: boolean
	/** Cible du lien « Plan du site » : route (nom, chemin ou objet) ou URL absolue. Par défaut : la route nommée `sitemap`. */
	sitemapTo?: RouteLocationRaw
	/** URL du lien « À propos ». Sans cette clé, le lien est masqué. */
	aboutHref?: string
	/** URL du lien « Aide et configuration ». Sans cette clé, le lien est masqué. */
	configurationHref?: string
	/** URL du lien « Mentions légales ». Sans cette clé, le lien est masqué. */
	legalNoticeHref?: string
	/** URL du lien « Conditions générales d'utilisation ». Sans cette clé, le lien est masqué. */
	cguHref?: string
	/** Masque le lien d'accessibilité. */
	noA11y?: boolean
	/** Cible du lien d'accessibilité : route (nom, chemin ou objet) ou URL absolue. Par défaut : la route nommée `a11yStatement`. */
	a11yStatementTo?: RouteLocationRaw
	/** Mode back-office : masque les liens et affiche « CNAM - ». */
	backOffice?: boolean
}

/**
 * Informations de l'en-tête de `PageLayout`.
 */
export interface PageLayoutHeaderInfos {
	/** Nom du téléservice, affiché en titre de niveau 1 dans le bandeau sous l'en-tête. */
	serviceName?: string
	/** URL du lien du logo vers l'accueil. */
	homeHref?: string
	/** Informations affichées dans le bouton du menu utilisateur fermé. Sans cette clé, le menu utilisateur n'est pas affiché. */
	userInformationSummaryInfos?: PageLayoutUserSummaryInfos
	/** Informations affichées dans le menu utilisateur ouvert. */
	userMenuInfos?: PageLayoutUserMenuInfos
}
