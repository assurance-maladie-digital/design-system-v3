import { DEFAULT_LOCALE } from '@/constants/locales'

/**
 * Strings owned by the days grid. A host component that embeds Calendar exposes them to its
 * consumers by spreading this object into its own `locales` and passing the merged result
 * back through the `locales` prop of Calendar.
 */
export const locales = {
	fallbackLocale: DEFAULT_LOCALE,
	calendarInstructions: 'Utilisez les flèches pour naviguer, Espace pour sélectionner.',
	rangeSelected: (start: string, end: string): string => `Plage sélectionnée du ${start} au ${end}`,
	rangeStartLabel: (day: { day: number, dayName: string }): string => `Début de la plage sélectionnée, ${day.day} ${day.dayName}`,
	rangeEndLabel: (day: { day: number, dayName: string }): string => `Fin de la plage sélectionnée, ${day.day} ${day.dayName}`,
	rangeIncludedLabel: (day: { day: number, dayName: string }): string => `Dans la plage sélectionnée, ${day.day} ${day.dayName}`,
}
