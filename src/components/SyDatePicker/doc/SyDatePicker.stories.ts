import { fn } from 'storybook/test'
import { ref, watch } from 'vue'
import SyDatePicker from '../SyDatePicker.vue'
import AccessibilityDocs from './Accessibility.mdx'
import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { getValidationDocumentation } from '@/composables/unifyValidation/documentationValidationProps'
import { parseDate } from '@/composables/date/useDateFormatDayjs'
import { createLabsNotice } from '@/stories/LabsNotice/LabsNotice'

const isWeekend = (date: Date): boolean => date.getDay() === 0 || date.getDay() === 6

const isWeekendText = (value: string | undefined): boolean => {
	if (!value) return false
	const date = parseDate(value, 'DD/MM/YYYY')
	return date ? isWeekend(date) : false
}

const DATE_PATTERN = '(0[1-9]|[12]\\d|3[01])\\/(0[1-9]|1[0-2])\\/\\d{4}'

/** Field text of a range mode picker: both bounds in JJ/MM/AAAA, the end being optional while the range is in progress */
const isValidRangeInput = (value: string | undefined, separator: string): boolean =>
	new RegExp(`^${DATE_PATTERN}${separator}(${DATE_PATTERN})?$`).test(value ?? '')

const isValidLocalizedMonthInput = (value: string | undefined): boolean =>
	!value
	|| parseDate(value.toLowerCase(), 'D MMMM YYYY') !== null
	|| parseDate(value.toLowerCase(), 'DD MMMM YYYY') !== null

const isValidFlexibleNumericInput = (value: string | undefined): boolean =>
	!value
	|| parseDate(value, 'D/M/YYYY') !== null
	|| parseDate(value, 'DD/MM/YYYY') !== null

const isValidTwoDigitYearInput = (value: string | undefined): boolean =>
	!value
	|| parseDate(value, 'D/M/YY') !== null
	|| parseDate(value, 'DD/MM/YY') !== null

const getEasterMonday = (year: number): Date => {
	const goldenNumber = year % 19
	const century = Math.floor(year / 100)
	const yearInCentury = year % 100
	const leapYears = Math.floor(century / 4)
	const centuryRemainder = century % 4
	const correction = Math.floor((century + 8) / 25)
	const epactCorrection = Math.floor((century - correction + 1) / 3)
	const epact = (19 * goldenNumber + century - leapYears - epactCorrection + 15) % 30
	const fullMoonCorrection = Math.floor(yearInCentury / 4)
	const weekdayCorrection = yearInCentury % 4
	const daysUntilEaster = (32 + 2 * centuryRemainder + 2 * fullMoonCorrection - epact - weekdayCorrection) % 7
	const monthCorrection = Math.floor((goldenNumber + 11 * epact + 22 * daysUntilEaster) / 451)
	const easterSunday = new Date(year, Math.floor((epact + daysUntilEaster - 7 * monthCorrection + 114) / 31) - 1, (epact + daysUntilEaster - 7 * monthCorrection + 114) % 31 + 1)
	return new Date(year, easterSunday.getMonth(), easterSunday.getDate() + 1)
}

const getPublicHolidays = (year: number): Date[] => {
	const easterMonday = getEasterMonday(year)
	return [
		new Date(year, 0, 1),
		easterMonday,
		new Date(year, easterMonday.getMonth(), easterMonday.getDate() + 38),
		new Date(year, easterMonday.getMonth(), easterMonday.getDate() + 49),
		new Date(year, 4, 1),
		new Date(year, 4, 8),
		new Date(year, 6, 14),
		new Date(year, 7, 15),
		new Date(year, 10, 1),
		new Date(year, 10, 11),
		new Date(year, 11, 25),
	]
}

const isPublicHoliday = (date: Date): boolean => getPublicHolidays(date.getFullYear()).some(publicHoliday =>
	publicHoliday.getMonth() === date.getMonth()
	&& publicHoliday.getDate() === date.getDate())

const isPublicHolidayText = (value: string | undefined): boolean => {
	if (!value) return false
	const date = parseDate(value, 'DD/MM/YYYY')
	return date ? isPublicHoliday(date) : false
}

const meta: Meta<typeof SyDatePicker> = {
	title: 'Labs/SyDatePicker',
	component: SyDatePicker,
	parameters: {
		docs: {
			page: AccessibilityDocs,
			description: {
				component: 'Sélecteur de date avec saisie libre et ouverture d’un sélecteur visuel. Le composant prend en charge la sélection au clavier, l’ouverture/fermeture, la validation et le comportement accessible sur les boutons de navigation du mois et de l’année.',
			},
			controls: {
				exclude: ['onUpdate:modelValue', 'onUpdate:open', 'onUpdate:view', 'onChange', 'onFocus', 'onBlur', 'onClear', 'onKeydown'],
			},
		},
		controls: {
			exclude: ['width', 'undefined', 'onUpdate:modelValue', 'onUpdate:open', 'onUpdate:view', 'onChange', 'onFocus', 'onBlur', 'onClear', 'onKeydown', 'slotName'],
		},
	},
	argTypes: {
		'locales': {
			description: 'Surcharge partielle des libellés et messages contextuels affichés par le composant. La prop accepte un objet dont seules les clés fournies remplacent les valeurs par défaut du fichier locales.ts. La clé `dayjsLocale` fournit la locale dayjs utilisée par le champ pour les tokens à noms de mois (`MMMM`/`MMM` de `inputFormat`). Les clés `calendarInstructions` et `range*` couvrent les messages lecteur d’écran de la grille des jours.',
			control: 'object',
			table: {
				type: {
					summary: 'DeepPartial<typeof defaultLocales>',
					detail: `{
	calendarInstructions?: string,
	rangeSelected?: (start: string, end: string) => string,
	rangeStartLabel?: (day: { day: number, dayName: string }) => string,
	rangeEndLabel?: (day: { day: number, dayName: string }) => string,
	rangeIncludedLabel?: (day: { day: number, dayName: string }) => string,
	monthSelectorLabel?: string,
	yearSelectorLabel?: string,
	yearBtnLabelSelected?: (selectedYear: string) => string,
	monthBtnLabelSelected?: (selectedMonth: string, abbrMonth: string) => string,
	previousMonthBtnLabel?: string,
	nextMonthBtnLabel?: string,
	btnLabel?: string,
	headerSelectDay?: string,
	todayBtnLabel?: string,
	todayBtnAriaLabel?: string,
	closeBtnLabel?: string,
	closeBtnAriaLabel?: string,
	fieldRequired?: (label?: string) => string,
	dayjsLocale?: import('dayjs/locale/*'),
}`,
				},
				category: 'props',
			},
		},
		'locale': {
			description: 'Langue (tag IETF, ex. `fr-FR`, `en-US`) utilisée pour les libellés du sélecteur visuel (mois et jours via Intl). La langue du navigateur n’est pas détectée : le rendu est identique en SSR et côté client. Passez la langue de l’utilisateur explicitement depuis votre application si elle diffère du défaut.',
			control: 'text',
			table: {
				type: { summary: 'string' },
				defaultValue: { summary: 'fr-FR' },
				category: 'props',
			},
		},
		...getValidationDocumentation('base'),
		'input': {
			description: 'Slot de remplacement du champ de saisie. Il reçoit le contexte de validation, le texte du champ et le bouton d’ouverture du sélecteur visuel pour conserver le comportement sans réécrire l’intégralité du composant.',
			control: false,
			table: {
				type: {
					summary: 'SyDatePickerInputSlotProps',
					detail: `{
	inputProps: SyDatePickerInputProps, // props du champ + état de validation, à v-bind sur le champ personnalisé
	textValue: string | null | undefined, // texte brut du champ, formaté par le composant depuis le modèle (selon inputFormat/separator)
	updateTextValue: (value: string | undefined) => void, // reporte le texte saisi : validation + parse en modèle selon inputFormat/separator
	setFocused: (value: boolean) => void,
	toggleBtnRef: Ref<HTMLButtonElement | null>, // à attacher via :ref au bouton d'ouverture du sélecteur visuel
}`,
				},
				defaultValue: { summary: 'default input field' },
				category: 'slots',
			},
		},
		'menu': {
			description: 'Slot de remplacement complet du menu du sélecteur visuel. Reçoit la vue courante, la valeur sélectionnée et le contrôle d’ouverture pour personnaliser le contenu du calendrier.',
			control: false,
			table: {
				type: {
					summary: 'SyDatePickerMenuSlotProps',
					detail: `{
	modelValue: Date | [Date, Date] | Date[] | null,
	locale: string,
	view: 'days' | 'months' | 'years',
	readonly: boolean,
	disabled: boolean,
	isOpen: boolean,
	setOpen: (value: boolean) => void, // ex. setOpen(false) pour fermer après sélection
	titleId: string, // à appliquer à l'élément titre du menu personnalisé
}`,
				},
				category: 'slots',
			},
		},
		'header': {
			description: 'Slot pour surcharger l’en-tête du calendrier. Reçoit la vue active, le mois courant, les bornes d’années et les callbacks de navigation au mois précédent et suivant.',
			control: false,
			table: {
				type: {
					summary: 'SyDatePickerHeaderSlotProps',
					detail: `{
	view: 'days' | 'months' | 'years',
	modelValue: Date | undefined,
	currentMonth: Date,
	minYear: number,
	maxYear: number,
	previousMonth: () => void,
	nextMonth: () => void,
	titleId: string, // à appliquer à l'élément titre de l'en-tête personnalisé
}`,
				},
				category: 'slots',
			},
		},
		'footer': {
			description: 'Slot pour ajouter un contenu d’action ou d’information au bas du sélecteur visuel.',
			control: false,
			table: {
				type: { summary: 'slot' },
				category: 'slots',
			},
		},
		'day': {
			description: 'Slot appliqué à chaque case du calendrier. Reçoit le jour courant ainsi que son état visuel (sélectionné, aujourd’hui, plage, etc.).',
			control: false,
			table: {
				type: {
					summary: 'FeaturedDaysInWeek',
					detail: `{
	rawDate: Date,
	day: number, // numéro du jour dans le mois
	ISO8601: string, // ex. '2025-10-15'
	isSelected: boolean,
	isToday: boolean,
	isWeekend: boolean,
	isPreviousMonth: boolean,
	isNextMonth: boolean,
	isRangeStart: boolean,
	isRangeEnd: boolean,
	isInRange: boolean,
	isPreviewed: boolean,
	isPreviewStart: boolean,
	isPreviewEnd: boolean,
	isDisabled: boolean,
}`,
				},
				category: 'slots',
			},
		},
		// Slot dynamique (day-YYYY-MM-DD) : la clé template-literal n'est pas préservée par ArgTypes, d'où le cast
		...({
			'`day-${date}`': {
				description: 'Slot spécifique à une date donnée au format day-YYYY-MM-DD, utile pour mettre en avant un jour particulier (ex. : day-2025-10-15). Reçoit les mêmes props que le slot day.',
				control: false,
				table: {
					type: { summary: 'FeaturedDaysInWeek' },
					category: 'slots',
				},
			},
		} as Meta<typeof SyDatePicker>['argTypes']),
		'prepend': {
			description: 'Slot de contenu ajouté avant le champ de saisie pour intégrer un libellé, un badge ou un bouton contextualisé.',
			control: false,
			table: {
				type: { summary: 'slot' },
				category: 'slots',
			},
		},
		'append': {
			description: 'Slot de contenu ajouté après le champ de saisie, utile pour intégrer un bouton d’action ou un raccourci.',
			control: false,
			table: {
				type: { summary: 'slot' },
				category: 'slots',
			},
		},
		'prepend-inner': {
			description: 'Slot contenu à l’intérieur du champ, avant le texte saisi, pour insérer un indicateur ou un préfixe visuel.',
			control: false,
			table: {
				type: { summary: 'slot' },
				category: 'slots',
			},
		},
		'append-inner': {
			description: 'Slot contenu à l’intérieur du champ, après le texte saisi, pour insérer un suffixe visuel ou un bouton métier.',
			control: false,
			table: {
				type: { summary: 'slot' },
				category: 'slots',
			},
		},
		'details': {
			description: 'Slot de détail affiché sous le champ, souvent utilisé pour ajouter un texte d’accompagnement ou des informations complémentaires.',
			control: false,
			table: {
				type: { summary: 'slot' },
				category: 'slots',
			},
		},
		'modelValue': {
			control: 'object',
			description: 'Date sélectionnée en mode simple, plage de dates [start, end] en mode range, ou liste de dates en mode multiple. La valeur est renvoyée au format JavaScript Date, ou null si le champ est vide.',
			table: {
				type: { summary: 'Date | [Date, Date] | Date[] | null' },
				defaultValue: { summary: 'null' },
				category: 'props',
			},
		},
		'mode': {
			control: 'select',
			options: ['single', 'range', 'multiple'],
			description: 'Mode de saisie. En mode range, le champ attend une plage de dates au format JJ/MM/AAAA - JJ/MM/AAAA. En mode multiple, le champ accepte une liste de dates séparées par le séparateur défini par la prop separator.',
			table: {
				type: { summary: '"single" | "range" | "multiple"' },
				defaultValue: { summary: '"single"' },
				category: 'props',
			},
		},
		'inputFormat': {
			control: 'select',
			options: ['DD/MM/YYYY', 'DD.MM.YYYY', 'MM/DD/YYYY', 'YYYY-MM-DD'],
			description: 'Format de saisie et d’affichage des dates dans le champ. Les jetons D, M et Y représentent respectivement le jour, le mois et l’année (ex: "DD/MM/YYYY", "YYYY-MM-DD"). Si seulement deux jours caractères sont utilisées pour coder l\'année, alors le siècle sera déterminé selon la norme [POSIX/strptime](https://www.mankier.com/3p/strptime#Description)',
			table: {
				type: { summary: 'string' },
				defaultValue: { summary: '"DD/MM/YYYY"' },
				category: 'props',
			},
		},
		'separator': {
			control: 'text',
			description: 'Séparateur entre les dates en mode range et multiple, utilisé pour l’affichage et la saisie (ex: " - ", ", ").',
			table: {
				type: { summary: 'string' },
				defaultValue: { summary: '" - "' },
				category: 'props',
			},
		},
		'disabled': {
			control: 'boolean',
			description: 'Désactive le composant, le champ de saisie et le sélecteur visuel.',
			table: {
				type: { summary: 'boolean' },
				defaultValue: { summary: 'false' },
				category: 'props',
			},
		},
		'readonly': {
			control: 'boolean',
			description: 'Passe le composant en lecture seule : la date peut être consultée mais pas modifiée.',
			table: {
				type: { summary: 'boolean' },
				defaultValue: { summary: 'false' },
				category: 'props',
			},
		},
		'displayAsterisk': {
			control: 'boolean',
			description: 'Affiche un astérisque à côté du label pour indiquer un champ requis.',
			table: {
				type: { summary: 'boolean' },
				defaultValue: { summary: 'false' },
				category: 'props',
			},
		},
		'clearable': {
			control: 'boolean',
			description: 'Affiche un bouton permettant de vider le champ et de réinitialiser la date sélectionnée.',
			table: {
				type: { summary: 'boolean' },
				defaultValue: { summary: 'false' },
				category: 'props',
			},
		},
		'minYear': {
			description: 'Année minimale affichée dans le sélecteur visuel. Ne concerne pas la validation.',
			table: {
				type: { summary: 'number' },
				defaultValue: { summary: '1900' },
				category: 'props',
			},
		},
		'maxYear': {
			description: 'Année maximale affichée dans le sélecteur visuel. Ne concerne pas la validation.',
			table: {
				type: { summary: 'number' },
				defaultValue: { summary: '2100' },
				category: 'props',
			},
		},
		'yearsOrder': {
			description: 'Ordre d’affichage des années dans le sélecteur visuel. Peut être "asc" pour un ordre croissant ou "desc" pour un ordre décroissant.',
			control: 'select',
			options: ['asc', 'desc'],
			table: {
				type: { summary: '"asc" | "desc"' },
				defaultValue: { summary: '"asc"' },
				category: 'props',
			},
		},
		'view': {
			description: 'Panneau affiché par le sélecteur visuel (jours, mois ou années), lié en two-way via `v-model:view` : une mise à jour externe bascule le panneau, la navigation utilisateur émet `update:view`.',
			control: 'select',
			options: ['days', 'months', 'years'],
			table: {
				type: { summary: '"days" | "months" | "years"' },
				defaultValue: { summary: '"days"' },
				category: 'props',
			},
		},
		'initialView': {
			description: 'Vue restaurée à chaque réouverture de la modale de sélection de date.',
			control: 'select',
			options: ['days', 'months', 'years'],
			table: {
				type: { summary: '"days" | "months" | "years"' },
				defaultValue: { summary: '"days"' },
				category: 'props',
			},
		},
		'isDateDisabled': {
			description: 'Prédicat qui rend une date indisponible dans le sélecteur visuel. Associer une règle de validation cohérente pour rejeter également les dates saisies manuellement.',
			control: false,
			table: {
				type: { summary: '(date: Date) => boolean' },
				category: 'props',
			},
		},
		'placeholder': {
			description: 'Texte affiché dans le champ de saisie lorsque aucune valeur n’est sélectionnée.',
			control: 'text',
			table: {
				type: { summary: 'string' },
				category: 'props',
			},
		},
		'label': {
			description: 'Label du champ de saisie du sélecteur de date.',
			control: 'text',
			table: {
				type: { summary: 'string' },
				category: 'props',
			},
		},
		'density': {
			description: 'Densité d’affichage du champ de saisie. Peut être "default", "comfortable" ou "compact".',
			control: 'select',
			options: ['default', 'comfortable', 'compact'],
			table: {
				type: { summary: '"default" | "comfortable" | "compact"' },
				defaultValue: { summary: '"default"' },
				category: 'props',
			},
		},
		'hint': {
			description: 'Texte d’aide affiché sous le champ de saisie lorsque le champ est focus. Le type supporte aussi false pour désactiver ce message.',
			control: 'text',
			table: {
				type: { summary: 'string | false' },
				category: 'props',
			},
		},
		'helpText': {
			description: 'Texte d’aide permanent affiché sous le champ de saisie.',
			control: 'text',
			table: {
				type: { summary: 'string' },
				defaultValue: { summary: '"Format JJ/MM/AAAA"' },
				category: 'props',
			},
		},
		'required': {
			description: 'Indique que la date est obligatoire. L’état requis est pris en compte par la validation du composant.',
			control: 'boolean',
			table: {
				type: { summary: 'boolean' },
				defaultValue: { summary: 'false' },
				category: 'props',
			},
		},

		'onUpdate:modelValue': {
			action: 'update:modelValue',
			description: 'Événement émis lorsqu’une date valide est saisie dans le champ ou sélectionnée dans la modale (objet Date, plage de dates en mode range, liste de dates en mode multiple), ou avec `null` lorsque le champ est vidé.',
			table: {
				type: { summary: 'Date | [Date, Date] | Date[] | null' },
			},
		},
		'onUpdate:open': {
			action: 'update:open',
			description: 'Événement émis lorsque le sélecteur de date est ouvert ou fermé.',
			table: {
				type: { summary: 'boolean' },
			},
		},
		'onUpdate:view': {
			action: 'update:view',
			description: 'Événement émis lorsque la vue du sélecteur visuel change (jours, mois ou années) : bascule via l’en-tête, retour aux jours après sélection d’un mois ou d’une année, et réinitialisation à l’ouverture.',
			table: {
				type: { summary: '"days" | "months" | "years"' },
			},
		},
		'onSelect:month': {
			action: 'select:month',
			description: 'Événement émis lorsqu’un mois est sélectionné dans le panneau des mois du sélecteur visuel (numéro du mois, de 1 à 12).',
			table: {
				type: { summary: 'number' },
				category: 'events',
			},
		},
		'onSelect:year': {
			action: 'select:year',
			description: 'Événement émis lorsqu’une année est sélectionnée dans le panneau des années du sélecteur visuel.',
			table: {
				type: { summary: 'number' },
				category: 'events',
			},
		},
		'onChange': {
			action: 'change',
			description: 'Événement émis lorsque la valeur change par interaction utilisateur : date valide saisie au clavier, sélectionnée dans le sélecteur visuel ou champ vidé (avec `null`).',
			table: {
				type: { summary: 'Date | [Date, Date] | Date[] | null' },
			},
		},
		'onFocus': {
			action: 'focus',
			description: 'Événement émis lorsque le champ de saisie reçoit le focus.',
			table: {
				type: { summary: 'FocusEvent' },
			},
		},
		'onBlur': {
			action: 'blur',
			description: 'Événement émis lorsque le champ de saisie perd le focus.',
			table: {
				type: { summary: 'FocusEvent' },
			},
		},
		'onClear': {
			action: 'clear',
			description: 'Événement émis lorsque le champ est vidé (bouton d’effacement ou saisie supprimée).',
		},
		'onKeydown': {
			action: 'keydown',
			description: 'Événement émis à chaque frappe clavier sur le champ de saisie.',
			table: {
				type: { summary: 'KeyboardEvent' },
			},
		},
	},
}

export default meta
type Story = StoryObj<typeof meta>

export const LabsNotice = {
	...createLabsNotice(),
	// Documentation banner: without the examples decorator's margin and min-height
	parameters: { fullPage: true },
	tags: ['!dev'],
}

export const Default: Story = {
	args: {
		'modelValue': new Date(2025, 10, 11),
		'label': 'Début du projet',
		'onUpdate:modelValue': fn(),
		'onUpdate:open': fn(),
		'onUpdate:view': fn(),
		'onChange': fn(),
		'onFocus': fn(),
		'onBlur': fn(),
		'onClear': fn(),
		'onKeydown': fn(),
		'customRules': [{
			type: 'custom',
			options: {
				validate: (value: string | undefined) => /^(0[1-9]|[12]\d|3[01])\/(0[1-9]|1[0-2])\/\d{4}$/.test(value ?? ''),
				message: 'Le format doit être JJ/MM/AAAA. (ex: 25/12/2026).',
			},
		}],
	},
	render: args => ({
		components: { SyDatePicker },
		setup() {
			const value = ref<Date | undefined>(args.modelValue as Date | undefined)
			watch(
				() => args.modelValue,
				(nextValue) => {
					value.value = nextValue as Date | undefined
				},
				{ immediate: true },
			)
			return { args, value }
		},
		template: `
			<SyDatePicker
				v-bind="args"
				v-model="value"
			/>
		`,
	}),
	parameters: {
		sourceCode: [
			{
				name: 'Template',
				code: `
				<template>
					<SyDatePicker
						v-model="selectedDate"
						label="Début du projet"
						:custom-rules="rules"
					/>
				</template>
				`,
			}, {
				name: 'Script',
				code: `
				<script setup lang="ts">
					import { SyDatePicker } from '@cnamts/synapse/lab'
					import { ref } from 'vue'

					const selectedDate = ref<Date | undefined>(new Date(2025, 10, 11))

					const rules = [{
						type: 'custom',
						options: {
							validate: (value: string | undefined) => /^(0[1-9]|[12]\\d|3[01])\\/(0[1-9]|1[0-2])\\/\\d{4}$/.test(value ?? ''),
							message: 'Le format doit être JJ/MM/AAAA (ex: 25/12/2026).',
						},
					}]
				</script>
				`,
			},
		],
	},
}

export const Range: Story = {
	tags: ['!dev'],
	args: {
		'mode': 'range',
		'modelValue': [new Date(2025, 8, 3), new Date(2025, 8, 10)],
		'label': 'Période',
		'helpText': 'Format JJ/MM/AAAA - JJ/MM/AAAA',
		'customRules': [{
			type: 'custom',
			options: {
				validate: (value: string | undefined) => isValidRangeInput(value, ' - '),
				message: 'Chaque date doit être au format JJ/MM/AAAA (ex: 03/09/2025 - 10/09/2025).',
			},
		}],
		'onUpdate:modelValue': fn(),
		'onUpdate:open': fn(),
		'onUpdate:view': fn(),
		'onChange': fn(),
		'onFocus': fn(),
		'onBlur': fn(),
		'onClear': fn(),
		'onKeydown': fn(),
	},
	render: args => ({
		components: { SyDatePicker },
		setup() {
			const value = ref<[Date, Date] | undefined>(args.modelValue as [Date, Date] | undefined)
			watch(
				() => args.modelValue,
				(nextValue) => {
					value.value = nextValue as [Date, Date] | undefined
				},
				{ immediate: true },
			)
			return { args, value }
		},
		template: `
			<SyDatePicker
				v-bind="args"
				v-model="value"
			/>
		`,
	}),
	parameters: {
		sourceCode: [
			{
				name: 'Template',
				code: `
				<template>
					<SyDatePicker
						v-model="selectedRange"
						mode="range"
						label="Période"
						help-text="Format JJ/MM/AAAA - JJ/MM/AAAA"
						:custom-rules="rules"
					/>
				</template>
				`,
			}, {
				name: 'Script',
				code: `
				<script setup lang="ts">
					import { SyDatePicker } from '@cnamts/synapse/lab'
					import { ref } from 'vue'

					const selectedRange = ref<[Date, Date] | undefined>([
						new Date(2025, 8, 3),
						new Date(2025, 8, 10),
					])

					const rules = [{
						type: 'custom',
						options: {
							// La borne de fin peut rester vide tant que la plage est en cours de sélection
							validate: (value: string | undefined) => /^(0[1-9]|[12]\\d|3[01])\\/(0[1-9]|1[0-2])\\/\\d{4} - ((0[1-9]|[12]\\d|3[01])\\/(0[1-9]|1[0-2])\\/\\d{4})?$/.test(value ?? ''),
							message: 'Chaque date doit être au format JJ/MM/AAAA (ex: 03/09/2025 - 10/09/2025).',
						},
					}]
				</script>
				`,
			},
		],
	},
}

export const Birthday: Story = {
	tags: ['!dev'],
	args: {
		'modelValue': undefined,
		'label': 'Date de naissance',
		'initialView': 'years',
		'onUpdate:modelValue': fn(),
		'onUpdate:open': fn(),
		'onUpdate:view': fn(),
		'onChange': fn(),
		'onFocus': fn(),
		'onBlur': fn(),
		'onClear': fn(),
		'onKeydown': fn(),
	},
	render: args => ({
		components: { SyDatePicker },
		setup() {
			const value = ref<Date | undefined>(args.modelValue as Date | undefined)
			watch(
				() => args.modelValue,
				(nextValue) => {
					value.value = nextValue as Date | undefined
				},
				{ immediate: true },
			)
			const view = ref<'days' | 'months' | 'years'>('days')
			return { args, value, view }
		},
		template: `
			<SyDatePicker
				v-bind="args"
				v-model="value"
				v-model:view="view"
				@select:year="view = 'months'"
			/>
		`,
	}),
	parameters: {
		docs: {
			description: {
				story: [
					'Recette « date de naissance » : le sélecteur s’ouvre sur le panneau des années (`initialView`), puis la sélection d’une année enchaîne sur le panneau des mois, et celle d’un mois revient aux jours.',
					'Par défaut, la sélection d’une année ou d’un mois retombe toujours sur la vue des jours : la cascade années → mois → jours est donc construite côté consommateur, en écoutant `select:year` pour basculer la vue sur les mois via `v-model:view`. À chaque réouverture, le sélecteur revient sur `initialView`.',
				].join(' '),
			},
		},
		sourceCode: [
			{
				name: 'Template',
				code: `
				<template>
					<SyDatePicker
						v-model="birthDate"
						v-model:view="view"
						label="Date de naissance"
						initial-view="years"
						@select:year="view = 'months'"
					/>
				</template>
				`,
			}, {
				name: 'Script',
				code: `
				<script setup lang="ts">
					import { SyDatePicker } from '@cnamts/synapse/lab'
					import { ref } from 'vue'

					const birthDate = ref<Date | undefined>(undefined)
					const view = ref<'days' | 'months' | 'years'>('days')
				</script>
				`,
			},
		],
	},
}

export const CustomDisplayedYears: Story = {
	tags: ['!dev'],
	args: {
		'modelValue': new Date(2025, 10, 11),
		'label': 'Début du projet',
		'minYear': 2000,
		'maxYear': 2025,
		'onUpdate:modelValue': fn(),
		'onUpdate:open': fn(),
		'onUpdate:view': fn(),
		'onChange': fn(),
		'onFocus': fn(),
		'onBlur': fn(),
		'onClear': fn(),
		'onKeydown': fn(),
	},
	render: args => ({
		components: { SyDatePicker },
		setup() {
			const value = ref<Date | undefined>(args.modelValue as Date | undefined)
			watch(
				() => args.modelValue,
				(nextValue) => {
					value.value = nextValue as Date | undefined
				},
				{ immediate: true },
			)
			return { args, value }
		},
		template: `
			<SyDatePicker
				v-bind="args"
				v-model="value"
			/>
		`,
	}),
	parameters: {
		sourceCode: [
			{
				name: 'Template',
				code: `
				<template>
					<SyDatePicker
						v-model="selectedDate"
						label="Début du projet"
						:min-year="2000"
						:max-year="2025"
					/>
				</template>
				`,
			}, {
				name: 'Script',
				code: `
				<script setup lang="ts">
					import { SyDatePicker } from '@cnamts/synapse/lab'
					import { ref } from 'vue'

					const selectedDate = ref<Date | undefined>(new Date(2025, 10, 11))
				</script>
				`,
			},
		],
	},
}

export const DisabledWeekends: Story = {
	tags: ['!dev'],
	args: {
		label: 'Date de rendez-vous',
		modelValue: new Date(2025, 10, 11),
		isDateDisabled: isWeekend,
		customRules: [{
			type: 'custom',
			options: {
				validate: (value: string | undefined) => !isWeekendText(value),
				message: 'Les rendez-vous ne sont pas disponibles le week-end.',
			},
		}],
	},
	render: args => ({
		components: { SyDatePicker },
		setup() {
			const value = ref<Date | undefined>(args.modelValue as Date | undefined)
			watch(
				() => args.modelValue,
				(nextValue) => {
					value.value = nextValue as Date | undefined
				},
				{ immediate: true },
			)
			return { args, value }
		},
		template: `
			<SyDatePicker
				v-bind="args"
				v-model="value"
			/>
		`,
	}),
	parameters: {
		docs: {
			description: {
				story: 'Les samedis et dimanches sont indisponibles dans le calendrier et rejetés lorsqu’ils sont saisis manuellement.',
			},
		},
		sourceCode: [
			{
				name: 'Template',
				code: `
				<template>
					<SyDatePicker
						v-model="selectedDate"
						label="Date de rendez-vous"
						:is-date-disabled="isWeekend"
						:custom-rules="rules"
					/>
				</template>`,
			}, {
				name: 'Script',
				code: `
				<script setup lang="ts">
					import { SyDatePicker } from '@cnamts/synapse/lab'
					import { ref } from 'vue'

					const selectedDate = ref<Date | undefined>(new Date(2025, 10, 11))
					const isWeekend = (date: Date) => date.getDay() === 0 || date.getDay() === 6
					const isWeekendText = (value: string | undefined) => {
						if (!value) return false
						const [day, month, year] = value.split('/').map(Number)
						return isWeekend(new Date(year, month - 1, day))
					}
					const rules = [{
						type: 'custom' as const,
						options: {
							validate: (value: string | undefined) => !isWeekendText(value),
							message: 'Les rendez-vous ne sont pas disponibles le week-end.',
						},
					}]
				</script>`,
			},
		],
	},
}

export const DisabledPublicHolidays: Story = {
	tags: ['!dev'],
	args: {
		label: 'Date de rendez-vous',
		modelValue: new Date(2025, 10, 12),
		isDateDisabled: isPublicHoliday,
		customRules: [{
			type: 'custom',
			options: {
				validate: (value: string | undefined) => !isPublicHolidayText(value),
				message: 'Les rendez-vous ne sont pas disponibles les jours fériés.',
			},
		}],
	},
	render: args => ({
		components: { SyDatePicker },
		setup() {
			const value = ref<Date | undefined>(args.modelValue as Date | undefined)
			watch(
				() => args.modelValue,
				(nextValue) => {
					value.value = nextValue as Date | undefined
				},
				{ immediate: true },
			)
			return { args, value }
		},
		template: `
			<SyDatePicker
				v-bind="args"
				v-model="value"
			/>
		`,
	}),
	parameters: {
		docs: {
			description: {
				story: 'Les jours fériés français, y compris les jours mobiles, sont indisponibles dans le calendrier et rejetés lorsqu’ils sont saisis manuellement.',
			},
		},
		sourceCode: [
			{
				name: 'Template',
				code: `
				<template>
					<SyDatePicker
						v-model="selectedDate"
						label="Date de rendez-vous"
						:is-date-disabled="isPublicHoliday"
						:custom-rules="rules"
					/>
				</template>`,
			}, {
				name: 'Script',
				code: `
				<script setup lang="ts">
					import { SyDatePicker } from '@cnamts/synapse/lab'
					import { ref } from 'vue'

					const selectedDate = ref<Date | undefined>(new Date(2025, 10, 12))
					const getEasterMonday = (year: number) => {
						const goldenNumber = year % 19
						const century = Math.floor(year / 100)
						const yearInCentury = year % 100
						const leapYears = Math.floor(century / 4)
						const centuryRemainder = century % 4
						const correction = Math.floor((century + 8) / 25)
						const epactCorrection = Math.floor((century - correction + 1) / 3)
						const epact = (19 * goldenNumber + century - leapYears - epactCorrection + 15) % 30
						const fullMoonCorrection = Math.floor(yearInCentury / 4)
						const weekdayCorrection = yearInCentury % 4
						const daysUntilEaster = (32 + 2 * centuryRemainder + 2 * fullMoonCorrection - epact - weekdayCorrection) % 7
						const monthCorrection = Math.floor((goldenNumber + 11 * epact + 22 * daysUntilEaster) / 451)
						const easterSunday = new Date(year, Math.floor((epact + daysUntilEaster - 7 * monthCorrection + 114) / 31) - 1, (epact + daysUntilEaster - 7 * monthCorrection + 114) % 31 + 1)
						return new Date(year, easterSunday.getMonth(), easterSunday.getDate() + 1)
					}
					const getPublicHolidays = (year: number) => {
						const easterMonday = getEasterMonday(year)
						return [
							new Date(year, 0, 1), easterMonday,
							new Date(year, easterMonday.getMonth(), easterMonday.getDate() + 38),
							new Date(year, easterMonday.getMonth(), easterMonday.getDate() + 49),
							new Date(year, 4, 1), new Date(year, 4, 8), new Date(year, 6, 14),
							new Date(year, 7, 15), new Date(year, 10, 1), new Date(year, 10, 11), new Date(year, 11, 25),
						]
					}
					const isPublicHoliday = (date: Date) => getPublicHolidays(date.getFullYear()).some(publicHoliday =>
						publicHoliday.getMonth() === date.getMonth()
						&& publicHoliday.getDate() === date.getDate())
					const isPublicHolidayText = (value: string | undefined) => {
						if (!value) return false
						const [day, month, year] = value.split('/').map(Number)
						return isPublicHoliday(new Date(year, month - 1, day))
					}
					const rules = [{
						type: 'custom' as const,
						options: {
							validate: (value: string | undefined) => !isPublicHolidayText(value),
							message: 'Les rendez-vous ne sont pas disponibles les jours fériés.',
						},
					}]
				</script>`,
			},
		],
	},
}

export const Required: Story = {
	tags: ['!dev'],
	args: {
		label: 'Date de début (requis)',
		modelValue: new Date(2025, 10, 11),
		required: true,
	},
	render: args => ({
		components: { SyDatePicker },
		setup() {
			const value = ref<Date | undefined>(args.modelValue as Date | undefined)
			watch(
				() => args.modelValue,
				(nextValue) => {
					value.value = nextValue as Date | undefined
				},
				{ immediate: true },
			)
			return { args, value }
		},
		template: `
			<SyDatePicker
				v-bind="args"
				v-model="value"
			/>
		`,
	}),
	parameters: {
		docs: {
			description: {
				story: 'Affiche un champ obligatoire avec son indicateur visuel.',
			},
		},
		sourceCode: [
			{
				name: 'Template',
				code: `
				<template>
					<SyDatePicker
						v-model="selectedDate"
						label="Date de début (requis)"
						required
					/>
				</template>`,
			},
			{
				name: 'Script',
				code: `
				<script setup lang="ts">
					import { SyDatePicker } from '@cnamts/synapse/lab'
					import { ref } from 'vue'

					const selectedDate = ref<Date | undefined>(new Date(2025, 10, 11))
				</script>`,
			},
		],
	},
}

export const Clearable: Story = {
	tags: ['!dev'],
	args: {
		label: 'Date de début',
		modelValue: new Date(2025, 10, 11),
		clearable: true,
	},
	render: args => ({
		components: { SyDatePicker },
		setup() {
			const value = ref<Date | undefined>(args.modelValue as Date | undefined)
			watch(
				() => args.modelValue,
				(nextValue) => {
					value.value = nextValue as Date | undefined
				},
				{ immediate: true },
			)
			return { args, value }
		},
		template: `
			<SyDatePicker
				v-bind="args"
				v-model="value"
			/>
		`,
	}),
	parameters: {
		docs: {
			description: {
				story: 'Affiche une action pour vider la date sélectionnée.',
			},
		},
		sourceCode: [
			{
				name: 'Template',
				code: `
				<template>
					<SyDatePicker
						v-model="selectedDate"
						label="Date de début"
						clearable
					/>
				</template>`,
			},
			{
				name: 'Script',
				code: `
				<script setup lang="ts">
					import { SyDatePicker } from '@cnamts/synapse/lab'
					import { ref } from 'vue'

					const selectedDate = ref<Date | undefined>(new Date(2025, 10, 11))
				</script>`,
			},
		],
	},
}

export const Disabled: Story = {
	tags: ['!dev'],
	args: {
		label: 'Date de début',
		modelValue: new Date(2025, 10, 11),
		disabled: true,
	},
	parameters: {
		docs: {
			description: {
				story: 'Désactive la saisie et l’ouverture du sélecteur visuel.',
			},
		},
		sourceCode: [
			{
				name: 'Template',
				code: `
				<template>
					<SyDatePicker
						v-model="selectedDate"
						label="Date de début"
						disabled
					/>
				</template>`,
			},
			{
				name: 'Script',
				code: `
				<script setup lang="ts">
					import { SyDatePicker } from '@cnamts/synapse/lab'
					import { ref } from 'vue'

					const selectedDate = ref<Date | undefined>(new Date(2025, 10, 11))
				</script>`,
			},
		],
	},
}

export const Readonly: Story = {
	tags: ['!dev'],
	args: {
		label: 'Date de début',
		modelValue: new Date(2025, 10, 11),
		readonly: true,
	},
	parameters: {
		sourceCode: [
			{
				name: 'Template',
				code: `
				<template>
					<SyDatePicker
						v-model="selectedDate"
						label="Date de début"
						readonly
					/>
				</template>`,
			},
		],
	},
}

export const CustomInputFormat: Story = {
	tags: ['!dev'],
	args: {
		label: 'Date de début',
		modelValue: new Date(2025, 10, 11),
		inputFormat: 'YYYY-MM-DD',
		helpText: 'Format AAAA-MM-JJ',
	},
	render: args => ({
		components: { SyDatePicker },
		setup() {
			const value = ref<Date | undefined>(args.modelValue as Date | undefined)
			watch(
				() => args.modelValue,
				(nextValue) => {
					value.value = nextValue as Date | undefined
				},
				{ immediate: true },
			)
			return { args, value }
		},
		template: `
			<SyDatePicker
				v-bind="args"
				v-model="value"
			/>
		`,
	}),
	parameters: {
		sourceCode: [
			{
				name: 'Template',
				code: `
				<template>
					<SyDatePicker
						v-model="selectedDate"
						label="Date de début"
						input-format="YYYY-MM-DD"
						help-text="Format AAAA-MM-JJ"
					/>
				</template>`,
			},
		],
	},
}

export const LocalizedMonthInputFormat: Story = {
	tags: ['!dev'],
	args: {
		label: 'Date de début',
		modelValue: new Date(2025, 10, 1),
		inputFormat: 'D MMMM YYYY',
		helpText: 'Format J mois AAAA (ex. 8 janvier 2027)',
		customRules: [{
			type: 'custom',
			options: {
				validate: isValidLocalizedMonthInput,
				message: 'Le format doit être J mois AAAA (ex. 3 septembre 2025).',
			},
		}],
	},
	render: args => ({
		components: { SyDatePicker },
		setup() {
			const value = ref<Date | undefined>(args.modelValue as Date | undefined)
			watch(
				() => args.modelValue,
				(nextValue) => {
					value.value = nextValue as Date | undefined
				},
				{ immediate: true },
			)
			return { args, value }
		},
		template: `
			<SyDatePicker
				v-bind="args"
				v-model="value"
			/>
		`,
	}),
	parameters: {
		sourceCode: [
			{
				name: 'Template',
				code: `
				<template>
					<SyDatePicker
						v-model="selectedDate"
						label="Date de début"
						input-format="D MMMM YYYY"
						help-text="Format J mois AAAA (ex. 8 janvier 2027)"
						:custom-rules="customRules"
					/>
				</template>`,
			},
			{
				name: 'Script',
				code: `
				<script setup lang="ts">
					import { SyDatePicker } from '@cnamts/synapse/lab'
					import dayjs from 'dayjs'
					import customParseFormat from 'dayjs/plugin/customParseFormat'
					import 'dayjs/locale/fr'
					import { ref } from 'vue'

					dayjs.extend(customParseFormat)

					const selectedDate = ref<Date | undefined>(new Date(2025, 10, 1))
					const customRules = [{
						type: 'custom',
						options: {
							validate: (value: string | undefined) => !value
								|| dayjs(value.toLowerCase(), 'D MMMM YYYY', 'fr', true).isValid()
								|| dayjs(value.toLowerCase(), 'DD MMMM YYYY', 'fr', true).isValid(),
							message: 'Le format doit être J mois AAAA (ex. 3 septembre 2025).',
						},
					}]
				</script>`,
			},
		],
	},
}

export const FlexibleNumericInputFormat: Story = {
	tags: ['!dev'],
	args: {
		label: 'Date de naissance',
		modelValue: new Date(1994, 8, 5),
		inputFormat: 'D/M/YYYY',
		helpText: 'Format J/M/AAAA (05/09/1994 accepté)',
		customRules: [{
			type: 'custom',
			options: {
				validate: isValidFlexibleNumericInput,
				message: 'Le format doit être J/M/AAAA (ex. 5/9/1994 ou 05/09/1994).',
			},
		}],
	},
	render: args => ({
		components: { SyDatePicker },
		setup() {
			const value = ref<Date | undefined>(args.modelValue as Date | undefined)
			watch(
				() => args.modelValue,
				(nextValue) => {
					value.value = nextValue as Date | undefined
				},
				{ immediate: true },
			)
			return { args, value }
		},
		template: `
			<SyDatePicker
				v-bind="args"
				v-model="value"
			/>
		`,
	}),
	parameters: {
		sourceCode: [
			{
				name: 'Template',
				code: `
				<template>
					<SyDatePicker
						v-model="selectedDate"
						label="Date de naissance"
						input-format="D/M/YYYY"
						help-text="Format J/M/AAAA (05/09/1994 accepté)"
						:custom-rules="customRules"
					/>
				</template>`,
			},
			{
				name: 'Script',
				code: `
				<script setup lang="ts">
					import { SyDatePicker } from '@cnamts/synapse/lab'
					import dayjs from 'dayjs'
					import customParseFormat from 'dayjs/plugin/customParseFormat'
					import 'dayjs/locale/fr'
					import { ref } from 'vue'

					dayjs.extend(customParseFormat)

					const selectedDate = ref<Date | undefined>(new Date(1994, 8, 5))
					const customRules = [{
						type: 'custom',
						options: {
							validate: (value: string | undefined) => !value
								|| dayjs(value, 'D/M/YYYY', 'fr', true).isValid()
								|| dayjs(value, 'DD/MM/YYYY', 'fr', true).isValid(),
							message: 'Le format doit être J/M/AAAA (ex. 5/9/1994 ou 05/09/1994).',
						},
					}]
				</script>`,
			},
		],
	},
}

export const TwoDigitYearInputFormat: Story = {
	tags: ['!dev'],
	args: {
		label: 'Date de naissance',
		modelValue: new Date(1994, 8, 5),
		inputFormat: 'D/M/YY',
		helpText: 'Format J/M/AA (05/09/94 accepté)',
		customRules: [{
			type: 'custom',
			options: {
				validate: isValidTwoDigitYearInput,
				message: 'Le format doit être J/M/AA (ex. 5/9/94 ou 05/09/94).',
			},
		}],
	},
	render: args => ({
		components: { SyDatePicker },
		setup() {
			const value = ref<Date | undefined>(args.modelValue as Date | undefined)
			watch(
				() => args.modelValue,
				(nextValue) => {
					value.value = nextValue as Date | undefined
				},
				{ immediate: true },
			)
			return { args, value }
		},
		template: `
			<SyDatePicker
				v-bind="args"
				v-model="value"
			/>
		`,
	}),
	parameters: {
		sourceCode: [
			{
				name: 'Template',
				code: `
				<template>
					<SyDatePicker
						v-model="selectedDate"
						label="Date de naissance"
						input-format="D/M/YY"
						help-text="Format J/M/AA (05/09/94 accepté)"
						:custom-rules="customRules"
					/>
				</template>`,
			},
			{
				name: 'Script',
				code: `
				<script setup lang="ts">
					import { SyDatePicker } from '@cnamts/synapse/lab'
					import dayjs from 'dayjs'
					import customParseFormat from 'dayjs/plugin/customParseFormat'
					import 'dayjs/locale/fr'
					import { ref } from 'vue'

					dayjs.extend(customParseFormat)

					const selectedDate = ref<Date | undefined>(new Date(1994, 8, 5))
					const customRules = [{
						type: 'custom',
						options: {
							validate: (value: string | undefined) => !value
								|| dayjs(value, 'D/M/YY', 'fr', true).isValid()
								|| dayjs(value, 'DD/MM/YY', 'fr', true).isValid(),
							message: 'Le format doit être J/M/AA (ex. 5/9/94 ou 05/09/94).',
						},
					}]
				</script>`,
			},
		],
	},
}

export const CustomRangeSeparator: Story = {
	tags: ['!dev'],
	args: {
		label: 'Période',
		mode: 'range',
		modelValue: [new Date(2025, 10, 11), new Date(2025, 10, 21)],
		separator: ' au ',
		helpText: 'Format JJ/MM/AAAA au JJ/MM/AAAA',
		customRules: [{
			type: 'custom',
			options: {
				// The format rule follows the custom separator
				validate: (value: string | undefined) => isValidRangeInput(value, ' au '),
				message: 'Chaque date doit être au format JJ/MM/AAAA (ex: 11/11/2025 au 21/11/2025).',
			},
		}],
	},
	render: args => ({
		components: { SyDatePicker },
		setup() {
			const value = ref<[Date, Date] | undefined>(args.modelValue as [Date, Date] | undefined)
			watch(
				() => args.modelValue,
				(nextValue) => {
					value.value = nextValue as [Date, Date] | undefined
				},
				{ immediate: true },
			)
			return { args, value }
		},
		template: `
			<SyDatePicker
				v-bind="args"
				v-model="value"
			/>
		`,
	}),
	parameters: {
		sourceCode: [
			{
				name: 'Template',
				code: `
				<template>
					<SyDatePicker
						v-model="selectedRange"
						mode="range"
						label="Période"
						separator=" au "
						help-text="Format JJ/MM/AAAA au JJ/MM/AAAA"
						:custom-rules="rules"
					/>
				</template>`,
			}, {
				name: 'Script',
				code: `
				<script setup lang="ts">
					import { SyDatePicker } from '@cnamts/synapse/lab'
					import { ref } from 'vue'

					const selectedRange = ref<[Date, Date] | undefined>([
						new Date(2025, 10, 11),
						new Date(2025, 10, 21),
					])

					const rules = [{
						type: 'custom',
						options: {
							// La borne de fin peut rester vide tant que la plage est en cours de sélection
							validate: (value: string | undefined) => /^(0[1-9]|[12]\\d|3[01])\\/(0[1-9]|1[0-2])\\/\\d{4} au ((0[1-9]|[12]\\d|3[01])\\/(0[1-9]|1[0-2])\\/\\d{4})?$/.test(value ?? ''),
							message: 'Chaque date doit être au format JJ/MM/AAAA (ex: 11/11/2025 au 21/11/2025).',
						},
					}]
				</script>`,
			},
		],
	},
}

export const Multiple: Story = {
	tags: ['!dev'],
	args: {
		'label': 'Dates de rendez-vous',
		'mode': 'multiple',
		'modelValue': [new Date(2025, 10, 11), new Date(2025, 10, 21)],
		'separator': ', ',
		'helpText': 'Format JJ/MM/AAAA, JJ/MM/AAAA',
		'onUpdate:modelValue': fn(),
		'onUpdate:open': fn(),
		'onUpdate:view': fn(),
		'onChange': fn(),
		'onFocus': fn(),
		'onBlur': fn(),
		'onClear': fn(),
		'onKeydown': fn(),
		'customRules': [{
			type: 'custom',
			options: {
				validate: (value: string | undefined) => /^(0[1-9]|[12]\d|3[01])\/(0[1-9]|1[0-2])\/\d{4}(, (0[1-9]|[12]\d|3[01])\/(0[1-9]|1[0-2])\/\d{4})*$/.test(value ?? ''),
				message: 'Chaque date doit être au format JJ/MM/AAAA. (ex: 25/12/2026, 31/12/2026).',
			},
		}],
	},
	render: args => ({
		components: { SyDatePicker },
		setup() {
			const value = ref<Date[] | undefined>(args.modelValue as Date[] | undefined)
			watch(
				() => args.modelValue,
				(nextValue) => {
					value.value = nextValue as Date[] | undefined
				},
				{ immediate: true },
			)
			return { args, value }
		},
		template: `
			<SyDatePicker
				v-bind="args"
				v-model="value"
			/>
		`,
	}),
	parameters: {
		sourceCode: [
			{
				name: 'Template',
				code: `
				<template>
					<SyDatePicker
						v-model="selectedDates"
						mode="multiple"
						label="Dates de rendez-vous"
						separator=", "
						:custom-rules="rules"
					/>
				</template>`,
			},
			{
				name: 'Script',
				code: `
				<script setup lang="ts">
					import { SyDatePicker } from '@cnamts/synapse/lab'
					import { ref } from 'vue'

					const selectedDates = ref<Date[]>([
						new Date(2025, 10, 11),
						new Date(2025, 10, 21),
					])

					const rules = [{
						type: 'custom',
						options: {
							validate: (value: string | undefined) => /^(0[1-9]|[12]\\d|3[01])\\/(0[1-9]|1[0-2])\\/\\d{4}(, (0[1-9]|[12]\\d|3[01])\\/(0[1-9]|1[0-2])\\/\\d{4})*$/.test(value ?? ''),
							message: 'Chaque date doit être au format JJ/MM/AAAA. (ex: 25/12/2026, 31/12/2026).',
						},
					}]
				</script>`,
			},
		],
	},
}
