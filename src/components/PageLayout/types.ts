import type { UserInformationSummaryInfos } from '@/components/Amelipro/UserInformationSummary/types'
import type { UserMenuInfos } from '@/components/Amelipro/UserMenu/types'

/**
 * Informations de l'en-tête AmeliPro, au format `AmeliproHeaderInfos`.
 */
export interface PageLayoutHeaderInfos {
	/** Nom du téléservice, affiché en titre de niveau 1 dans le bandeau sous l'en-tête. */
	serviceName?: string
	/** URL du lien du logo vers l'accueil. */
	homeHref?: string
	/** Informations affichées dans le bouton du menu utilisateur fermé. Sans cette clé, le menu utilisateur n'est pas affiché. */
	userInformationSummaryInfos?: UserInformationSummaryInfos
	/** Informations affichées dans le menu utilisateur ouvert. */
	userMenuInfos?: UserMenuInfos
	/** Non supporté par `PageLayout` : accepté pour compatibilité, sans effet. */
	displayStructureWebComponent?: boolean
	/** Non supporté par `PageLayout` : accepté pour compatibilité, sans effet. */
	displayServiceWebComponent?: boolean
	/** Non supporté par `PageLayout` : accepté pour compatibilité, sans effet. */
	backoffice?: boolean
}
