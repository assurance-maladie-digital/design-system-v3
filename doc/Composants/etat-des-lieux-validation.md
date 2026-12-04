# État des lieux de la validation

> Document de synthèse manuel, établi le 04/12/2026 à partir du code source.
> Complète `harmonisations-props.md` (§2 famille validation) et `cartographie-composants.md`.

## 1. Vue d'ensemble

Deux couches cohabitent dans `src/composables/` :

```
composables/validation/        = couche historique (moteur de règles + registre SyForm)
composables/unifyValidation/   = façade unifiée utilisée par les composants de champ
composables/rules/             = moteur de règles déclaratives (useFieldValidation)
utils/rules/                   = catalogue de règles prêtes à l'emploi (IsRequired, IsValidEmail…)
```

Point clé : la couche unifiée **n'est pas un remplacement autonome**. Son `useCustomValidation`
réutilise le `useValidation` historique (moteur d'évaluation) et `useValidatable` (enregistrement
au formulaire). Le code legacy reste donc indispensable au runtime, même pour un composant « migré ».

## 2. Les deux API publiques

### 2.1 Système historique — `composables/validation/useValidation`

- Règles déclaratives sous forme d'objets : `{ type: 'required' | 'email' | 'minLength' | 'notWeekend' | …, options: RuleOptions }`, exécutées par `useFieldValidation` (composables/rules).
- API : `errors`, `warnings`, `successes`, `hasError`, `hasWarning`, `hasSuccess`, `validateField(value, rules, warningRules, successRules)`, `validateOnSubmit()`, `clearValidation()`.
- Particularités : message de succès par défaut (« Champ valide »), marquage permanent `fieldsWithCustomSuccess` pour ne plus retomber sur le message par défaut, token anti-course sur les règles asynchrones.
- **Exportés publiquement** dans `src/components/index.ts` : `useValidation`, `useValidatable`, `useFieldValidation`, `ValidationOptions`.

### 2.2 Système unifié — `composables/unifyValidation/useValidation`

- Contrat `FieldValidationProps` (21 props) + `validationPropsDefaults` pour `withDefaults` :
  `customRules`, `customSuccessRules`, `customWarningRules`, `rules` (Vuetify), `errorMessages`,
  `warningMessages`, `successMessages`, `hasError`, `hasWarning`, `hasSuccess`, `required`,
  `isValidateOnBlur`, `validateOn`, `useVuetifyValidation`, `showSuccessMessages`, `maxErrors`,
  `disableErrorHandling`, `readonly`, `disabled`, `label`, `modelValue`.
- Double moteur piloté par la prop `useVuetifyValidation` :
  - **mode Synapse** : `useCustomValidation` (règles `SyValidationRule`, messages trois niveaux, enregistrement SyForm via `useValidatable`) ;
  - **mode Vuetify** : `useVuetifyValidation` (règles `VuetifyValidationRule`, item VForm enregistré, `validateOn`).
  - La bascule de mode remet l'état de l'autre validateur à zéro et conserve les `customRules`.
- API : `errors`, `warnings`, `successes`, `hasError`, `hasWarning`, `hasSuccess`, `state`,
  `validate(): Promise<boolean>`, `clearValidation()`.
- Avertissements DEV intégrés : `required` sans règle en mode Vuetify, `validateOn` ignoré en mode Synapse.
- **Exposition publique** : seul le type `SyValidationRule` est exporté (via `main.ts`). Ni `useValidation`
  ni `FieldValidationProps` ne font partie de l'API publique : le contrat est interne aux composants.

### 2.3 Côté formulaire

- `SyForm` consomme `useFormValidation` (registre `ValidatableComponentsKey`, injection Vue).
- `useValidatable` est le pendant côté champ : chaque champ s'enregistre au formulaire parent,
  avec un jeton anti-double-enregistrement pour les champs composites (NirField, PhoneField, SyAutocomplete
  qui embarquent un SyTextField interne).
- Les deux mondes convergent ici : un champ unifié et un champ legacy s'enregistrent au même registre.

## 3. État par composant

### 3.1 Migrés au système unifié (wrapper `useXxxValidation` dédié)

| Composant | Fichier wrapper | Note |
|---|---|---|
| SyTextField | `useSyTextFieldValidation.ts` | implémentation de référence (types importés du module unifié) |
| SyCheckbox | `composables/useSyCheckboxValidation.ts` + `types.ts` | migré récemment |
| SyCheckBoxGroup | `composables/useSyCheckBoxGroupValidation.ts` | |
| SyRadioGroup | `composables/useSyRadioGroupValidation.ts` | |
| SySelect | `composables/useSySelectValidation.ts` | type `ValidationRule` encore importé du chemin legacy |
| SyAutocomplete | `composables/useSyAutocompleteValidation.ts` | idem |
| SelectBtnField | `composables/useSelectBtnFieldValidation.ts` | idem |
| PhoneField | `usePhoneFieldValidation.ts` | idem |
| SyTextArea | `composables/useSyTextAreaValidation.ts` + `useDefaultValidationRules.ts` | idem (type-only) |
| PasswordField | `usePasswordFieldValidation.ts` | idem |
| MonthPicker | `useMonthPickerValidation.ts` | idem |
| Captcha | `useCaptchaValidation.ts` | idem, composant **déprécié** |
| NirField | `useNirValidation.ts` | unifié, sans reliquat legacy |
| LunarCalendar | `useLunarCalendarValidation.ts` | unifié, sans reliquat legacy |

Ces wrappers sont fins : ils traduisent les props en `FieldValidationProps`, injectent les règles
métier (`required`, formats spécifiques) et exposent `errors`, `state`, `validate`, `clearValidation`.

### 3.2 Unifié mais implémentation spécifique

| Composant | Situation |
|---|---|
| DatePicker | Orchestration propre : appelle directement `useCustomValidation`, `evaluateVuetifyRules`, `mergeMessages`, avec des flows dédiés (`validateDatesFlow`, `validateCalendarModeFlow`, `validateTextInputFlow`, `useDateRangeValidation`). Type de règle propre `DatePickerRule`. Le cas le plus complexe du DS. |
| PeriodField | Pas de wrapper : le `.vue` pioche dans `unifyValidation` (types) + `useFieldValidation` (moteur de règles). Expose `customRules: ValidationRule[]`. |

### 3.3 Restés sur le système historique

| Composant | Situation |
|---|---|
| SyInputSelect | `useValidation` + `useValidatable` legacy au runtime. **Déprécié** (→ SySelect) : pas de migration à prévoir. |
| SyForm | `useFormValidation` : c'est le registre côté formulaire, commun aux deux mondes. Rien à migrer en l'état. |

### 3.4 Champs sans aucune validation

Aucune mention de validation dans le code (hors stories/tests) :

- **RangeField**, **SearchListField**, **DiacriticPicker**, **FileUpload**, **RatingPicker**, **UploadWorkflow**

À arbitrer : manque assumé (pas de besoin métier) ou dette (un champ de formulaire devrait pouvoir
être requis + validé en soumission SyForm). `FileUpload`/`RatingPicker` sont les candidats les plus
plausibles à un besoin de `required`/`errorMessages`.

## 4. Écarts constatés

- **4 formes de règles en circulation** :
  - `SyValidationRule` (objet `{type, options}` déclaré dans `validation/useValidation`, ré-exporté par `unifyValidation`) : 13 composants ;
  - `ValidationRule` importé du chemin legacy : PeriodField, SyInputSelect ;
  - `DatePickerRule` : DatePicker ;
  - `VuetifyValidationRule` (fonction `(value) => string | boolean` de Vuetify, et `utils/rules/types.d.ts` en définit une variante locale).
- **Imports de type legacy résiduels** dans 8 wrappers migrés (SySelect, SyAutocomplete, SelectBtnField, PhoneField, MonthPicker, PasswordField, Captcha, SyTextArea) : cosmétique mais brouille la frontière entre systèmes.
- **Défauts divergents** (cf. `harmonisations-props.md` §2) : `isValidateOnBlur`, `maxErrors`, `displayAsterisk`, `showSuccessMessages`, `required` varient selon les composants.
- **Docs historiques neutralisées** : `FormValidation.mdx.old`, `AvecVosComposants.mdx.old`, `FormValidation.stories.ts.old` traînent dans `composables/validation/`.
- **API publique incohérente** : les consommateurs reçoivent le `useValidation` legacy alors que les composants utilisent le système unifié en interne.

## 5. Recommandations

1. **Clarifier l'API publique** : décider si le `useValidation` unifié (ou un sous-ensemble : `FieldValidationProps`, `SyValidationRule`) doit être exporté ; sinon renommer/déprécier l'export legacy pour éviter que les consommateurs construisent des champs maison sur l'ancien moteur.
2. **Unifier le type de règle** : `SyValidationRule` partout en prop publique (cf. recommandation `harmonisations-props.md` §2), avec alias `ValidationRule`/`DatePickerRule` pour compatibilité.
3. **Nettoyer les imports de types** : faire pointer les 8 wrappers migrés vers `unifyValidation/useValidation` (type-only, zéro risque runtime).
4. **Statuer sur les 6 champs sans validation** : documenter « pas de validation » comme choix assumé, ou ouvrir des tickets (FileUpload, RatingPicker en priorité).
5. **Purger les `.old`** dans `composables/validation/` (docs déjà remplacées par `FormValidationGuide.mdx` dans `stories/GuideDuDev`).
6. **Aligner les défauts divergents** (§2 de `harmonisations-props.md`) : `isValidateOnBlur` NirField, `maxErrors` NirField, `displayAsterisk` PhoneField, `showSuccessMessages` NirField/PeriodField.
