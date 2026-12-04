/**
 * useDatePickerValidation — Orchestrateur de validation du DatePicker.
 *
 * Rôle :
 * - Délègue la validation "bas niveau" (exécution des règles) à `useCustomValidation`
 *   (qui fait partie du système de validation unifié du design system).
 * - Ajoute une couche d'orchestration spécifique au DatePicker que `useValidation`
 *   (le point d'entrée unifié) ne peut pas gérer car trop générique.
 *
 * Spécificités gérées ici (vs useValidation générique) :
 * 1. Point d'entrée unifié `validate()` qui route vers 3 flows internes :
 *    - `validateDates()` : validation d'objets Date sélectionnés via le calendrier
 *    - `validateTextInput()` : validation de texte saisi (parsing, format, plages)
 *    - `validateCalendarModeDates()` : flow CalendarMode avec gestion spécifique du required
 * 2. Logique métier date-spécifique : parsing, format, plages partielles, adaptation des règles
 * 3. Contrôle d'exécution async : token-based cancellation, flags anti-boucle
 *
 * Architecture :
 *   Composants DatePicker → useDatePickerValidation (orchestrateur)
 *     → useCustomValidation (validation unifiée, couche basse)
 *       → useValidation (validation legacy) + useValidatable (form registration)
 */
import { computed, ref, watch, unref, useId, getCurrentInstance, type ComputedRef, type Ref, type MaybeRef } from 'vue'
import { type ValidationResult, type ValidationRule, type VuetifyValidationRule } from '@/composables/unifyValidation/useValidation'
import { useCustomValidation, type UseCustomValidationOptions } from '@/composables/unifyValidation/useCustomValidation'
import { useVuetifyValidation as createVuetifyValidator } from '@/composables/unifyValidation/useVuetifyValidation'
import { evaluateVuetifyRules } from '@/composables/unifyValidation/vuetifyRuleEvaluation'
import {
	normalizeMessages as normalizeMessagesUtil,
	useDisplayMessages,
} from '@/composables/unifyValidation/messageUtils'
import { locales } from '../locales'
import type { DateObjectValue, DatePickerRule } from '../types'
import { useDateRangeValidation } from './useDateRangeValidation'

export type DatePickerValidationRule = DatePickerRule

/**
 * Options de configuration du contrôleur de validation DatePicker.
 *
 * Regroupe toutes les entrées réactives et non-réactives nécessaires :
 * - État du champ (required, readonly, displayRange, noCalendar…)
 * - Règles de validation (customRules, customWarningRules, customSuccessRules, rules Vuetify)
 * - Messages externes injectés par le parent (errorMessages, warningMessages, successMessages)
 * - État interne du DatePicker (selectedDates, isUpdatingFromInternal, isInitialValidation…)
 * - Configuration du flow (useCalendarModeRequiredFlow, skipValidationWhenReadonly, revalidateOnCustomRulesChange)
 * - Intégration formulaire (formRegistration pour SyForm)
 */
export type DatePickerValidationOptions = {
	showSuccessMessages: MaybeRef<boolean>
	disableErrorHandling: MaybeRef<boolean>
	noCalendar: MaybeRef<boolean>
	required: MaybeRef<boolean>
	displayRange: MaybeRef<boolean>
	customRules: Ref<DatePickerRule[]>
	customSuccessRules?: Ref<DatePickerRule[]>
	customWarningRules: Ref<DatePickerRule[]>
	errorMessages?: Ref<string[] | null | undefined>
	hasErrorProp?: MaybeRef<boolean>
	hasSuccessProp?: MaybeRef<boolean>
	hasWarningProp?: MaybeRef<boolean>
	warningMessages?: Ref<string[] | null | undefined>
	successMessages?: Ref<string[] | null | undefined>
	maxErrors?: MaybeRef<number>
	selectedDates: Ref<DateObjectValue>
	isUpdatingFromInternal: Ref<boolean>
	readonly?: MaybeRef<boolean>
	disabled?: MaybeRef<boolean>
	useVuetifyValidation?: MaybeRef<boolean>
	rules?: Ref<VuetifyValidationRule[] | undefined>
	modelValue?: MaybeRef<unknown>
	skipValidationWhenReadonly?: boolean
	useCalendarModeRequiredFlow?: boolean
	isInitialValidation?: Ref<boolean>
	isValidateOnBlur?: Ref<boolean>
	hasBlurred?: Ref<boolean>
	fieldIdentifier?: MaybeRef<string>
	revalidateOnCustomRulesChange?: boolean
	deferCustomRulesRevalidation?: MaybeRef<boolean>
	displayFormat?: MaybeRef<string>
	/**
	 * Format de la chaîne transmise au `validate` des règles personnalisées par le flux
	 * de saisie texte. `undefined` → `displayFormat` (comportement historique).
	 * Renseigné par les composants uniquement quand `validateWithReturnFormat` est activé.
	 */
	returnFormat?: MaybeRef<string | undefined>
	parseDate?: (dateStr: string, format: string) => Date | null
	hasInteracted?: Ref<boolean>
	formRegistration?: UseCustomValidationOptions['formRegistration']
}

/**
 * Options du point d'entrée unifié `validate()`.
 *
 * ## Quand utiliser quelle option ?
 *
 * | Contexte d'appel                     | Options                    | Flow déclenché              |
 * |---------------------------------------|----------------------------|-----------------------------|
 * | Saisie texte (blur, input)            | `{ textValue: '01/01/25' }`| validateTextInput           |
 * | Fermeture calendrier CalendarMode     | `{ calendarMode: true }`   | validateCalendarModeDates   |
 * | Blur / submit CalendarMode            | `{ force: true, calendarMode: true }` | validateCalendarModeDates (forcé) |
 * | Montage, watcher selectedDates        | `{}` (par défaut)          | validateDates (flow standard) |
 * | Submit ComplexDatePicker              | `{ force: true }`          | validateDates (forcé)       |
 *
 * ### Pourquoi `calendarMode` est-il nécessaire ?
 * CalendarMode a un flow de validation différent du flow standard :
 * - Il gère le `required` différemment (skip en readonly, au blur sans validateOnBlur, au montage)
 * - Il valide les champs vides avec `null` si des customRules existent
 * - Si on utilisait toujours le flow CalendarMode, les custom rules ne s'exécuteraient pas au montage
 *   (à cause du flag `isInitialValidation` qui skipp la validation)
 * → C'est pourquoi le montage et les watchers utilisent le flow standard (`validateDates`),
 *   tandis que les interactions utilisateur (close, blur, submit) utilisent `calendarMode: true`.
 */
export interface ValidateOptions {
	/**
	 * Force la validation même si les conditions interactives ne sont pas remplies.
	 * Utilisé pour : validation on submit, validation au blur, validation forcée.
	 * Sans cette option, la validation peut être skippée si l'utilisateur n'a pas interagi,
	 * si `isInitialValidation` est true, ou si `isValidateOnBlur` est true (la validation
	 * ne doit alors se faire qu'au blur, pas pendant la frappe ou la sélection).
	 */
	force?: boolean
	/**
	 * Si fourni, déclenche le flow de validation texte (parsing, format, plages).
	 * Si absent, déclenche le flow de validation des dates sélectionnées (calendrier).
	 */
	textValue?: string
	/**
	 * Utiliser le flow CalendarMode (gestion required spécifique).
	 * Par défaut, le flow standard `validateDates` est utilisé.
	 * Mettre `true` pour les interactions utilisateur dans CalendarMode/DatePicker.vue
	 * (fermeture calendrier, blur, submit).
	 * NE PAS mettre `true` pour le montage ou les watchers — le flow standard exécute
	 * les custom rules même pendant l'initialisation, ce qui est nécessaire pour
	 * les composants parents comme PeriodField qui injectent des custom rules.
	 */
	calendarMode?: boolean
}

/**
 * Interface publique du contrôleur de validation DatePicker.
 *
 * Exposée aux composants (DatePicker.vue, ComplexDatePicker.vue, DateTextInput.vue)
 * pour piloter la validation et lire son état.
 *
 * ## Point d'entrée principal
 *
 * `validate(options?)` — route automatiquement vers le bon flow selon le contexte :
 * - `{ textValue }` → flow texte (parsing, format, plages) — utilisé par DateTextInput
 * - `{ calendarMode: true }` → flow CalendarMode (gestion required spécifique) — utilisé par CalendarMode/DatePicker
 * - `{}` ou `{ force: true }` → flow standard (validation des dates) — utilisé par ComplexDatePicker, watchers, montage
 *
 * ## Alias de compatibilité
 *
 * Les méthodes `validateDates()`, `validateTextInput()`, `validateCalendarModeDates()`
 * sont conservées pour les composables qui les reçoivent en paramètre (`useDatePickerVisibility`,
 * `useDatePickerState`, `useDatePickerInputBlurHandler`) et pour les tests existants.
 * Dans les nouveaux développements, utiliser `validate()` directement.
 */
export interface DatePickerValidationController {
	validity: ComputedRef<boolean | null>
	/** true tant qu'aucune validation réelle n'a eu lieu (champ vierge ou validé silencieusement). */
	isPristine: ComputedRef<boolean>
	errors: Ref<string[]>
	warnings: Ref<string[]>
	successes: Ref<string[]>
	hasError: Ref<boolean> | ComputedRef<boolean>
	hasWarning: Ref<boolean> | ComputedRef<boolean>
	hasSuccess: Ref<boolean> | ComputedRef<boolean>
	errorMessages: Ref<string[]> | ComputedRef<string[]>
	warningMessages: Ref<string[]> | ComputedRef<string[]>
	successMessages: Ref<string[]> | ComputedRef<string[]>

	/** Point d'entrée unifié : route vers le bon flow selon les options. */
	validate: (options?: ValidateOptions) => ValidationResult | Promise<ValidationResult> | Promise<boolean>
	clearValidation: () => void
	isRangeValid: ReturnType<typeof useDateRangeValidation>['isRangeValid']

	// --- Alias de compatibilité (déléguent à validate) ---
	pushError: (message?: string) => void
	replaceErrors: (messages: string[]) => void
	validateField: (
		value: unknown,
		rules?: ValidationRule[],
		warningRules?: ValidationRule[],
		successRules?: ValidationRule[],
	) => ValidationResult | Promise<ValidationResult>
	validateDates: (forceValidation?: boolean) => ValidationResult | Promise<ValidationResult>
	validateTextInput: (value: string, force?: boolean) => Promise<boolean>
	validateCalendarModeDates: (forceValidation?: boolean) => ValidationResult | Promise<ValidationResult>
}

// --- Fabriques de ValidationResult statiques ---
// Importées depuis le module dédié (validationFlows/validationResultFactories.ts)
import { emptyValidationResult } from './validationFlows/validationResultFactories'
import type { ValidationContext } from './validationFlows/types'
import { createValidateDatesFlow } from './validationFlows/validateDatesFlow'
import { createValidateCalendarModeFlow } from './validationFlows/validateCalendarModeFlow'
import { createValidateTextInputFlow } from './validationFlows/validateTextInputFlow'

/**
 * Crée un état de validation "inactif" (no-op) utilisé quand le DatePicker
 * n'a pas besoin de validation (ex: mode readonly pur, ou composant désactivé).
 * Toutes les méthodes sont des no-ops qui retournent des résultats vides.
 */
const createInactiveValidationState = () => {
	const errors = ref<string[]>([])
	const warnings = ref<string[]>([])
	const successes = computed(() => [] as string[])
	const hasSuccess = computed(() => false)

	return {
		errors,
		warnings,
		successes,
		hasSuccess,
		clear: () => {},
		pushError: () => {},
		replaceErrors: () => {},
		validate: () => emptyValidationResult(),
		validateSubmit: () => emptyValidationResult(),
		validateField: () => emptyValidationResult(),
	}
}

/**
 * Factory qui crée un contrôleur de validation DatePicker "inactif".
 *
 * Utilisé par les composants DatePicker quand la validation n'est pas nécessaire
 * (ex: `noCalendar` + pas de règles + pas de required).
 * Toutes les méthodes sont des no-ops, toutes les refs sont vides.
 */
export const createInactiveDatePickerValidationController = (): Pick<
	DatePickerValidationController,
	| 'errors'
	| 'warnings'
	| 'successes'
	| 'hasError'
	| 'hasWarning'
	| 'hasSuccess'
	| 'errorMessages'
	| 'warningMessages'
	| 'successMessages'
	| 'clearValidation'
	| 'pushError'
	| 'replaceErrors'
	| 'validateField'
	| 'validateDates'
	| 'validateTextInput'
	| 'validateCalendarModeDates'
	| 'validate'
> => {
	const validationState = createInactiveValidationState()
	const hasError = computed(() => false)
	const hasWarning = computed(() => false)

	return {
		errors: validationState.errors,
		warnings: validationState.warnings,
		successes: validationState.successes,
		hasError,
		hasWarning,
		hasSuccess: validationState.hasSuccess,
		errorMessages: validationState.errors,
		warningMessages: validationState.warnings,
		successMessages: validationState.successes,
		clearValidation: validationState.clear,
		pushError: validationState.pushError,
		replaceErrors: validationState.replaceErrors,
		validateField: validationState.validateField,
		validateDates: validationState.validate,
		validateTextInput: async () => true,
		validateCalendarModeDates: validationState.validateSubmit,
		validate: async () => emptyValidationResult(),
	}
}

export function useDatePickerValidation(options: DatePickerValidationOptions): DatePickerValidationController {
	// --- État interne de validation ---
	const errors = ref<string[]>([])
	const warnings = ref<string[]>([])
	const successes = ref<string[]>([])

	// Token d'invalidation async (encapsulé dans un objet pour passage par référence aux flows)
	const currentValidationToken = { value: 0 }

	// --- Instanciation du validateur unifié (couche basse) ---
	// useCustomValidation est l'interface avec le système de validation unifié du DS.
	// On lui passe :
	// - modelValue : la valeur réactive à valider (ici selectedDates)
	// - customRules / customWarningRules / customSuccessRules : les règles DatePicker adaptées
	// - errors / warnings / successes : refs partagées (le validateur y écrit)
	// - options diverses : showSuccessMessages, fieldIdentifier, isValidateOnBlur, etc.
	// - reactiveValidation: false → on désactive la validation réactive automatique de
	//   useCustomValidation car le DatePicker gère lui-même ses watchers (section plus bas).
	// `useVuetifyValidation` peut basculer quand il est passé en Ref : useCustomValidation est
	// alors toujours créé (sinon `validation` resterait null après true→false), mais se
	// désenregistre du SyForm tant que le mode Vuetify est actif.
	const isCustomMode = computed(() => !unref(options.useVuetifyValidation))
	const validation = options.useVuetifyValidation === true
		? null
		: useCustomValidation(
				computed(() => options.selectedDates.value),
				options.customRules as Ref<ValidationRule[]>,
				options.customWarningRules as Ref<ValidationRule[]>,
				(options.customSuccessRules as Ref<ValidationRule[]>) ?? ref<ValidationRule[]>([]),
				errors,
				warnings,
				successes,
				computed(() => unref(options.showSuccessMessages)),
				computed(() => unref(options.fieldIdentifier) ?? locales.label),
				ref(false), // focused — non géré ici, le DatePicker a sa propre logique de focus
				computed(() => options.isValidateOnBlur?.value ?? true),
				computed(() => unref(options.disableErrorHandling)),
				computed(() => Boolean(unref(options.readonly))),
				computed(() => Boolean(unref(options.disabled))),
				{
					registerWithForm: Boolean(options.formRegistration),
					reactiveValidation: false, // Désactivé : le DatePicker gère ses propres watchers
					formRegistration: options.formRegistration,
					// Les erreurs injectées par le parent (ex. erreur serveur) doivent invalider
					// le champ auprès du SyForm, pas seulement s'afficher (cf. useDisplayMessages).
					externalErrors: options.errorMessages,
					forcedError: computed(() => Boolean(unref(options.hasErrorProp))),
					enabled: isCustomMode,
				},
			)

	// --- Item VForm Vuetify hébergé par cette couche (mode Vuetify natif) ---
	// L'item enregistré dans le VForm vit ICI, dans la couche de validation du
	// DatePicker — jamais dans le SyTextField imbriqué, qui est inerte
	// (`disable-error-handling`), comme pour PhoneField / PasswordField. C'est cet
	// item qui fait bloquer le submit d'un champ pristine et porte le reset natif
	// du VForm. Il est créé dès le montage, avec des règles vidées en mode Synapse
	// (« item fantôme » qui n'évalue rien, cf. useValidation) : la bascule
	// useVuetifyValidation garde ainsi un item à jour sans collision de nom.
	const vuetifyItemLabel = computed(() => unref(options.fieldIdentifier) ?? locales.label)
	const setupLabel = vuetifyItemLabel.value
	const vuetifyItemName = unref(options.useVuetifyValidation) && setupLabel
		? `${setupLabel}-${useId()}`
		: undefined
	// Modèle vu par l'item VForm : synchronisé sur le modèle externe. L'écriture du
	// modèle métier reste la propriété du DatePicker (updateModel, resetField).
	const vuetifyItemModel = ref<unknown>(unref(options.modelValue))
	watch(() => unref(options.modelValue), (value) => {
		vuetifyItemModel.value = value
	})
	// Erreurs de l'item VForm, dans une ref dédiée : l'item (via la sync de
	// useVuetifyValidation) est son unique écrivain, les flows n'écrivent que
	// `errors` (token-guardé) — pas de conflit entre les deux canaux. La ref est
	// fusionnée dans l'affichage par useDisplayMessages (dédupliquée).
	const vuetifyItemErrors = ref<string[]>([])
	// L'hébergement de l'item VForm exige un contexte de setup (composable Vuetify).
	// Hors contexte (tests unitaires appelant le composable directement), on retombe
	// sur l'évaluation ad hoc des règles Vuetify (evaluateVuetifyRules).
	const vuetifyValidator = getCurrentInstance()
		? createVuetifyValidator(
				vuetifyItemModel,
				computed(() => (isCustomMode.value ? [] : options.rules?.value ?? []) as VuetifyValidationRule[]),
				computed(() => Boolean(unref(options.disabled))),
				vuetifyItemErrors,
				computed(() => Boolean(unref(options.hasErrorProp))),
				computed(() => options.errorMessages?.value || []),
				ref(false), // focused — le DatePicker pilote ses propres validations au blur
				computed(() => (options.maxErrors ? unref(options.maxErrors) : undefined)) as Ref<number>,
				computed(() => vuetifyItemName),
				vuetifyItemLabel,
				computed(() => Boolean(unref(options.readonly))),
				// `input` : l'item se re-valide au changement de modèle (le blur du DatePicker
				// passe par updateModel), sans dépendre d'un état de focus que cette couche
				// ne possède pas. La validation explicite des flows reste ad hoc (token-guardée).
				computed(() => 'input' as const),
			)
		: null

	// --- Mutateurs d'erreur ---

	/** Vide toutes les refs d'erreurs / warnings / succès. */
	const clearMessages = () => {
		validation?.clearValidation()
		// En mode Vuetify, remettre l'item VForm à l'état vierge : sans lui, sa sync
		// réécrirait ses erreurs dans `errors` juste après le nettoyage (messages
		// obsolètes qui survivent au reset / readonly / disabled). En mode Synapse,
		// l'item est un fantôme pristine : le toucher déclencherait une sync qui
		// effacerait les erreurs fraîchement écrites par le flow.
		if (!isCustomMode.value) void vuetifyValidator?.resetValidation()
		errors.value = []
		warnings.value = []
		successes.value = []
	}

	const clearValidation = () => {
		currentValidationToken.value++
		clearMessages()
	}

	/** Retourne la limite d'erreurs à afficher, ou undefined si pas de limite. */
	const getMaxErrors = (): number | undefined => options.maxErrors ? unref(options.maxErrors) : undefined

	/**
	 * Remplace toutes les erreurs par `messages`, en appliquant la limite maxErrors.
	 * Utilise normalizeMessagesUtil pour tronquer si nécessaire.
	 */
	const replaceErrors = (messages: string[]): void => {
		errors.value = normalizeMessagesUtil(messages, getMaxErrors())
	}

	/**
	 * Ajoute une erreur à la liste existante (sans déduplication).
	 * La déduplication est faite plus tard par dedupeValidationState().
	 */
	const pushError = (message?: string): void => {
		if (!message) {
			return
		}

		replaceErrors([...errors.value, message])
	}

	// --- Couche d'affichage : fusion messages internes + externes ---
	// useDisplayMessages fusionne les erreurs/warnings/succès internes (calculés par validation)
	// avec les messages externes injectés par le parent via props (errorMessages, etc.).
	// C'est ce que les composants affichent dans l'UI. Les refs displayHasError/Warning/Success
	// tiennent compte des props hasError/hasWarning/hasSuccess forcées par le parent.
	const {
		displayErrors,
		displayWarnings,
		displaySuccesses,
		displayHasError,
		displayHasWarning,
		displayHasSuccess,
	} = useDisplayMessages({
		errors,
		warnings,
		successes,
		// Erreurs injectées par le parent (props) + erreurs de l'item VForm hébergé
		// (mode Vuetify natif, évaluées au changement de modèle et au submit du VForm).
		externalErrors: () => [
			...(options.errorMessages?.value ?? []),
			...vuetifyItemErrors.value,
		],
		externalWarnings: () => options.warningMessages?.value,
		externalSuccesses: () => options.successMessages?.value,
		maxErrors: () => options.maxErrors ? unref(options.maxErrors) : undefined,
		hasErrorProp: () => Boolean(unref(options.hasErrorProp)),
		hasWarningProp: () => Boolean(unref(options.hasWarningProp)),
		hasSuccessProp: () => Boolean(unref(options.hasSuccessProp)),
		internalHasSuccess: computed(() => isCustomMode.value && (validation?.hasSuccess.value ?? false)),
		disableErrorHandling: () => Boolean(unref(options.disableErrorHandling)),
	})

	// --- Validation des plages de dates ---
	// useDateRangeValidation vérifie si la plage [start, end] est valide (start <= end).
	// Exposé via isRangeValid dans le contrôleur pour que les composants puissent le consulter.
	const {
		isRangeValid: isDateRangeValid,
		currentRangeIsValid,
		getRangeValidationError: rangeValidationError,
	} = useDateRangeValidation(
		options.selectedDates,
		options.displayRange,
	)

	watch([
		() => unref(options.readonly),
		() => unref(options.disabled),
		() => unref(options.disableErrorHandling),
	], () => {
		if ((options.skipValidationWhenReadonly && unref(options.readonly))
			|| unref(options.disabled) || unref(options.disableErrorHandling)) {
			clearValidation()
		}
	}, { flush: 'sync' })

	// Les messages calculés dans un mode ne s'appliquent plus après bascule de l'autre.
	// En quittant le mode Vuetify, remettre l'item VForm à l'état vierge (fantôme) ;
	// en quittant le mode Synapse, vider l'état custom.
	watch(isCustomMode, (customMode) => {
		if (customMode) void vuetifyValidator?.resetValidation()
		clearValidation()
	})

	// --- Validation bas niveau : wrapper autour de useCustomValidation ---
	const validateField = (
		value: unknown,
		rules: ValidationRule[] = [],
		warningRules: ValidationRule[] = [],
		successRules: ValidationRule[] = [],
	): Promise<ValidationResult> | ValidationResult => {
		if (options.skipValidationWhenReadonly && unref(options.readonly)) {
			return emptyValidationResult()
		}

		if (!unref(options.useVuetifyValidation)) {
			// Le repli « chaîne formatée » pour les règles custom est appliqué en
			// amont par les flux qui valident réellement des objets Date
			// (validateDatesFlow, ComplexDatePicker.validateCalendarSelection).
			return validation!.validateValue(
				value,
				rules,
				warningRules,
				successRules,
			)
		}

		const token = currentValidationToken.value

		// L'item VForm hébergé n'est PAS utilisé pour les validations explicites des
		// flows : sa validation async n'est pas annulable, une résolution tardive
		// réécrirait des messages obsolètes via sa sync. L'évaluation ad hoc
		// (token-guardée) reste la source des messages ; l'item ne sert qu'au
		// dialogue avec le VForm (submit bloqué sur champ pristine, reset natif).
		return evaluateVuetifyRules(
			unref(options.modelValue) ?? value,
			options.rules?.value,
		).then((results) => {
			if (token !== currentValidationToken.value) {
				return emptyValidationResult()
			}

			errors.value = results.filter((message): message is string => message !== null)
			warnings.value = []
			successes.value = []

			return {
				hasError: errors.value.length > 0,
				hasWarning: false,
				hasSuccess: false,
				state: {
					errors: errors.value,
					warnings: [],
					successes: [],
				},
			}
		})
	}

	// --- Prédicats et builders partagés ---
	const shouldDisplayErrors = (): boolean => !unref(options.disableErrorHandling)

	const hasNoSelection = (): boolean => !options.selectedDates.value
		|| (Array.isArray(options.selectedDates.value) && options.selectedDates.value.length === 0)

	const getDatesToValidate = (): Date[] => {
		if (!options.selectedDates.value) {
			return []
		}

		return Array.isArray(options.selectedDates.value)
			? options.selectedDates.value.filter((date): date is Date => !!date)
			: [options.selectedDates.value]
	}

	const shouldValidateRequired = (forceValidation: boolean): boolean => (
		(forceValidation || !options.isUpdatingFromInternal.value)
		&& unref(options.required)
		&& hasNoSelection()
	)

	const dedupeValidationState = (): void => {
		replaceErrors(errors.value)
		warnings.value = [...new Set(warnings.value)]
		successes.value = [...new Set(successes.value)]
	}

	const buildValidationResult = (isValid: boolean): ValidationResult => {
		dedupeValidationState()

		return {
			hasError: !isValid || displayHasError.value,
			hasWarning: displayHasWarning.value,
			hasSuccess: displayHasSuccess.value,
			state: {
				errors: errors.value,
				warnings: warnings.value,
				successes: successes.value,
			},
		}
	}

	const applyRangeValidationErrors = (initialIsValid: boolean): ValidationResult => {
		let isValid = initialIsValid

		if (!currentRangeIsValid.value) {
			const rangeError = rangeValidationError.value
			if (rangeError) {
				pushError(rangeError)
				isValid = false
			}
		}

		return buildValidationResult(isValid)
	}

	// --- Construction du contexte partagé ---
	const ctx: ValidationContext = {
		options,
		errors,
		warnings,
		successes,
		currentValidationToken,
		// Les flows nettoient les messages sans annuler leur propre exécution.
		clearValidation: clearMessages,
		replaceErrors,
		pushError,
		getMaxErrors,
		displayHasError,
		displayHasWarning,
		displayHasSuccess,
		displayErrors,
		displayWarnings,
		displaySuccesses,
		validateField,
		shouldDisplayErrors,
		hasNoSelection,
		getDatesToValidate,
		shouldValidateRequired,
		dedupeValidationState,
		buildValidationResult,
		applyRangeValidationErrors,
		isDateRangeValid,
	}

	// --- Instanciation des 3 flows ---
	const { validateDates, revalidateSelectedDates } = createValidateDatesFlow(ctx)
	const { validateCalendarModeDates } = createValidateCalendarModeFlow(ctx, validateDates)
	const { validateTextInput } = createValidateTextInputFlow(ctx)

	// --- Watchers de validation automatique ---

	// Watcher 1 : revalidation quand les règles changent
	if (options.revalidateOnCustomRulesChange) {
		watch(() => [options.customRules.value, options.rules?.value], () => {
			if (options.isInitialValidation?.value || options.selectedDates.value === null) {
				return
			}

			revalidateSelectedDates()
		}, { deep: true })
	}

	// Watcher 2 : validation automatique sur changement de selectedDates
	watch(options.selectedDates, (newDates) => {
		if (options.useCalendarModeRequiredFlow) {
			if (options.isUpdatingFromInternal.value) return
			if (newDates === null || (Array.isArray(newDates) && newDates.length === 0)) {
				// Quand isValidateOnBlur est true, la validation se fait au blur (handleInputBlur).
				// Quand isValidateOnBlur est false, la validation est en temps réel → on valide les dates vides.
				if (!options.isValidateOnBlur?.value && !options.isInitialValidation?.value) {
					validateCalendarModeDates()
				}
			}
			return
		}

		// Skip validation when the update is internal (from withInternalUpdate).
		// This prevents concurrent validateDates + validateTextInput when the blur
		// handler updates selectedDates inside withInternalUpdate and then calls
		// validateTextInput separately.
		if (options.isUpdatingFromInternal.value) return

		if (unref(options.noCalendar) && (newDates === null || (Array.isArray(newDates) && newDates.length === 0))) {
			clearValidation()
			return
		}

		// Quand isValidateOnBlur est true, la validation se fait au blur, pas sur changement de selectedDates
		if (options.isValidateOnBlur?.value) return

		validateDates()
	})

	// --- Point d'entrée unifié : validate() ---
	const validate = (opts: ValidateOptions = {}): ValidationResult | Promise<ValidationResult> | Promise<boolean> => {
		// Quand isValidateOnBlur est true, seules les validations forcées (blur, submit) sont autorisées.
		// La frappe, la sélection dans le calendrier et les watchers ne doivent pas déclencher de validation.
		if (options.isValidateOnBlur?.value && !opts.force) {
			// Pour le flow texte (runRules → bridgeValidate), retourner Promise<true> pour
			// maintenir la compatibilité avec le cast `as Promise<boolean>` côté DateTextInput.
			if (opts.textValue !== undefined) {
				return Promise.resolve(true)
			}
			return emptyValidationResult()
		}
		if (opts.textValue !== undefined) {
			return validateTextInput(opts.textValue, opts.force ?? false)
		}
		if (opts.calendarMode && options.useCalendarModeRequiredFlow) {
			return validateCalendarModeDates(opts.force ?? false)
		}
		return validateDates(opts.force ?? false)
	}

	// --- Retour du contrôleur ---
	return {
		validity: computed(() => validation?.validity.value ?? null),
		isPristine: computed(() => validation?.isPristine.value ?? true),
		errors,
		warnings,
		successes,
		hasError: displayHasError,
		hasWarning: displayHasWarning,
		hasSuccess: displayHasSuccess,
		errorMessages: displayErrors,
		warningMessages: displayWarnings,
		successMessages: displaySuccesses,
		validate,
		clearValidation,
		isRangeValid: isDateRangeValid,
		pushError,
		replaceErrors,
		validateField,
		validateDates,
		validateTextInput,
		validateCalendarModeDates,
	}
}
