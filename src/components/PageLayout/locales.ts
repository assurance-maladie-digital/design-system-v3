export const locales = {
	/** Libellé du lien d'évitement vers le contenu principal. */
	skipLinkLabel: 'Aller au contenu principal',
	/** Libellé du bouton de retour du bandeau du téléservice. */
	backLabel: 'Précédent',
	/** Texte alternatif du logo du header. */
	logoAlt: 'Logo de ameli-pro',
	/** Texte alternatif du numéro de téléphone du footer. */
	phoneNumberAlt: 'au 3608 : Service gratuit + prix appel',
	/** Libellé du numéro RPPS dans le menu utilisateur. */
	rpps: (value: string): string => `N° RPPS : ${value}`,
	/** Libellé du numéro ADELI dans le menu utilisateur. */
	adeli: (value: string): string => `N° ADELI : ${value}`,
	/** Libellé de l'adresse email dans le menu utilisateur. */
	email: (value: string): string => `Adresse email : ${value}`,
	/** Libellé de la date de dernière connexion dans le menu utilisateur. */
	lastConnexion: (value: string): string => `Dernière connexion : ${value}`,
	/** Libellé du bouton d'accès au compte dans le menu utilisateur. */
	accountLabel: 'Mon compte',
	/** Libellé du bouton de déconnexion dans le menu utilisateur. */
	logoutLabel: 'Déconnexion',
	/** Libellé du lien vers le plan du site dans le footer. */
	sitemapLabel: 'Plan du site',
	/** Libellé du lien « À propos » dans le footer. */
	aboutLabel: 'À propos',
	/** Libellé du lien vers l'aide et la configuration dans le footer. */
	configurationLabel: 'Aide et configuration',
	/** Libellé du lien vers les mentions légales dans le footer. */
	legalNoticeLabel: 'Mentions légales',
	/** Libellé du lien vers les conditions générales d'utilisation dans le footer. */
	cguLabel: 'Conditions générales d’utilisation',
	/** Libellé du lien d'accessibilité dans le footer. */
	a11yLabel: (complianceLabel: string): string => `Accessibilité\xa0: ${complianceLabel}`,
	/** Libellés des niveaux de conformité du lien d'accessibilité. */
	a11yCompliance: {
		'non-conforme': 'non conforme',
		'partiellement-conforme': 'partiellement conforme',
		'conforme': 'conforme',
	},
}
