import { locales as calendarLocales } from '@/components/Common/Calendar/Calendar/locales'
import fr from 'dayjs/locale/fr'

export const locales = {
	// Days grid strings (fallback locale, keyboard instructions, range selection announcements):
	// forwarded to Calendar through its `locales` prop
	...calendarLocales,
	// Keys required by CalendarLocales (injected by the shared picker sub-components)
	monthSelectorLabel: 'Sélectionner un mois',
	yearSelectorLabel: 'Sélectionner une année',
	yearBtnLabelSelected: (selectedYear: string) => `Sélectionner une année, l'année affichée est ${selectedYear}`,
	monthBtnLabelSelected: (selectedMonth: string, abbrMonth: string) => `Sélectionner un mois, le mois affiché est ${selectedMonth}${abbrMonth !== selectedMonth ? ` (${abbrMonth})` : ''}`,
	previousMonthBtnLabel: 'Mois précédent',
	nextMonthBtnLabel: 'Mois suivant',
	// SyDatePicker own keys
	btnLabel: 'Ouvrir le sélecteur de date',
	headerSelectDay: 'Sélectionner une date',
	todayBtnLabel: 'Aujourd’hui',
	todayBtnAriaLabel: 'Sélectionner la date du jour',
	closeBtnLabel: 'Fermer',
	closeBtnAriaLabel: 'Fermer le sélecteur de date',
	fieldRequired: (label?: string) => `${label ? `Le champ ${label}` : 'Ce champ'} est requis.`,
	dayjsLocale: fr,
}
