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
