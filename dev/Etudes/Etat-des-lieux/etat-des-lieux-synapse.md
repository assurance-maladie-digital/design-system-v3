# État des lieux de Synapse

> Chiffres vérifiés contre dev/cartographie/public/graph-data.json (généré le 7 décembre 2026) et le code source src/.

## 1. Cartographie des composants

L'analyse des 86 composants cartographiés met en lumière une répartition inégale selon les 10 catégories fonctionnelles du système. Plus de 55 % du DS est concentré sur les formulaires, la structure et la gestion des données.

| Catégorie fonctionnelle | Nombre | Part (%) | Exemples de composants majeurs |
|---|---|---|---|
| Formulaires | 25 | 29,1 % | SyTextField, DatePicker, SySelect, NirField, Captcha, SyForm |
| Structure | 12 | 14,0 % | HeaderBar, FooterBar, SubHeader, HeaderToolbar, HeaderLogo |
| Données | 12 | 14,0 % | SyIcon, SyIconButton, DataList, Accordion, ChipList, SyLogo |
| Navigation | 9 | 10,5 % | SyTabs, HeaderNavigationBar, SyPagination, SyBtnMenu, ContextualMenu |
| Feedback et Modales | 8 | 9,3 % | DialogBox, CookieBanner, SyAlert, NotificationBar, RatingPicker |
| Boutons | 7 | 8,1 % | FranceConnectBtn, CopyBtn, DownloadBtn, BackBtn, BackToTopBtn |
| Templates et Pages | 5 | 5,8 % | StatusPage, ErrorPage, MaintenancePage, NotFoundPage, DeclarationAccessibilityPage |
| Tableaux | 4 | 4,7 % | SyTable, SyServerTable, PaginatedTable, TableToolbar |
| Filtres | 2 | 2,3 % | FilterInline, FilterSideBar |
| Layout et Conteneurs | 2 | 2,3 % | PageContainer, ToolbarContainer |
| **Total catalogue cartographié** | **86** | **100 %** | Hors composants Amelipro (65 dossiers dans src/components/Amelipro, absents du graphe) |

## 2. Dépendances inter-composants

Le calcul des dépendances directes met en évidence une hiérarchie pyramidale très marquée. Trois composants agissent comme des nœuds centraux indispensables, concentrant les risques de régression systémique :

| Composant | Dépendants directs | Profil |
|---|---|---|
| SyIcon | 44 | plus de la moitié du DS en dépend, dont 16 champs de formulaire et la quasi-totalité des boutons |
| SyTextField | 14 | brique de base des champs : DatePicker, Captcha, SyAutocomplete, SyForm, LunarCalendar, MonthPicker, NirField, PasswordField, PhoneField, RangeField, SearchListField, SyServerTable, SyTable, DateTextInput |
| SyHeading | 13 | titres réutilisés par les templates, les headers, DialogBox, DatePicker et les filtres |

Second cercle : SyCheckbox (6), SySelect (6), DatePicker (3), SyIconButton (3), StatusPage (3, dépendance des pages d'erreur).

## 3. Dépendances Vuetify

Le Design System repose sur une intégration forte avec Vuetify 3. Au total, 33 APIs, types et composants Vuetify sont importés à travers le système. L'adhérence est particulièrement forte sur la gestion de l'affichage réactif et les primitives graphiques des formulaires.

| Élément Vuetify | Type | Total | Composants dépendants du Design System |
|---|---|---|---|
| useDisplay | Composable | 13 | BackToTopBtn, CollapsibleList, CookieBanner, DialogBox, FooterBar, HeaderToolbar, NotificationBar, PageContainer, RangeField, RatingPicker, SyBtnMenu, TableToolbar, UserMenuBtn |
| VBtn | Composant UI | 8 | BackToTopBtn, CookiesSelection, DatePicker, DiacriticPicker, DialogBox, FilterSideBar, LangBtn, SyTable |
| useTheme | Composable | 7 | DataListItem, FileUpload, FooterBar, FranceConnectBtn, HeaderLogo, HeaderToolbar, TableToolbar |
| VListItem | Composant UI | 5 | HeaderToolbar, LangBtn, SyNavList, SyServerTable, SyTable |
| ValidationRule | Type TypeScript | 4 | MonthPicker, NirField, PasswordField, SyAutocomplete |
| VRadio | Composant UI | 4 | CookiesInformation, SyRadioGroup, SyServerTable, SyTable |
| IconValue | Type TypeScript | 3 | SyIcon, SyIconButton, SyNavList |
| VDataTable | Composant UI | 3 | PaginatedTable, SyServerTable, SyTable |
| VList | Composant UI | 3 | HeaderToolbar, SyNavList, SySelect |
| VCheckbox | Composant UI | 2 | SyCheckbox, SyForm |
| VDataTableServer | Composant UI | 2 | SyServerTable, SyTable |
| VDialog | Composant UI | 2 | DiacriticPicker, DialogBox |
| VForm | Composant UI | 2 | CookiesSelection, SyForm |
| VIcon | Composant UI | 2 | DatePicker, SyAlert |
| VMessages | Composant UI | 2 | SyCheckBoxGroup, SyRadioGroup |
| VRadioGroup | Composant UI | 2 | CookiesInformation, SyRadioGroup |
| VTextarea | Composant UI | 2 | SyForm, SyTextArea |
| VTextField | Composant UI | 2 | SySelect, SyForm |
| VDatePicker | Composant UI | 2 | ComplexDatePicker, DatePicker |
| 14 autres APIs (1 usage chacune) | mixte | 1 | VMenu, VSheet, VSpacer, VCard, VCardText, VCardTitle, VChip, VSelect, VTooltip, VThemeProvider, VSkeletonLoader, VNavigationDrawer, usePagination, useLocale |

## 4. Système de validation

La couche unifiée n'est pas un remplacement autonome. Son useCustomValidation réutilise le useValidation historique (moteur d'évaluation) et useValidatable (enregistrement au formulaire). Le code legacy reste donc indispensable au runtime, même pour un composant « migré ».

| Segment | Nombre | Composants |
|---|---|---|
| Migrés au contrat unifié (FieldValidationProps) | 14 | SyTextField (référence), SyCheckbox, SyCheckBoxGroup, SyRadioGroup, SySelect, SyAutocomplete, SelectBtnField, PhoneField, SyTextArea, PasswordField, MonthPicker, NirField, LunarCalendar, Captcha |
| Cas particuliers | 3 | DatePicker (orchestration dédiée, type DatePickerRule), PeriodField (props par borne customFromRules/customToRules, pas de props de messages), ComplexDatePicker (validation via Vuetify) |
| Restés legacy | 2 | SyInputSelect (déprécié, aucune migration à prévoir), SyForm (registre formulaire commun aux deux mondes) |
| Sans aucune validation | 6 | RangeField, SearchListField, DiacriticPicker, FileUpload, RatingPicker, UploadWorkflow |

## 5. Vue d'ensemble du contrat d'API

- 1 291 props déclarées sur l'ensemble des 86 composants (moyenne de 15,0 props par composant), pour 436 noms distincts.
- Les composants les plus verbeux : SyTextField (75), DatePicker (52), ComplexDatePicker (51), SySelect (49), NirField (49), LunarCalendar (46), SyServerTable (31), SyTable (30).
- Aucun contrat de champ minimal n'est garanti.

Sur les composants de la catégorie Formulaires (25 composants) :

- Une seule prop est réellement universelle : modelValue, présente sur les 25 sans exception.
- Les props du b.a.-ba d'un champ (disabled, readonly, required, label) manquent à 4 ou 5 composants de saisie chacune, hors SyForm qui n'est pas un champ (hors contrat : RangeField, SearchListField, DiacriticPicker, UploadWorkflow, plus FileUpload et PeriodField selon les props).
- Le contrat partagé de validation couvre 18 champs exposant customRules (72 %), dont 16 avec le triplet complet customRules + customSuccessRules + customWarningRules et les props de messages associées. Il n'existe aucun équivalent FieldLayoutProps pour la mise en page et les états de base.
- Doublon hint / helpText : 6 composants exposent simultanément les deux props (DatePicker, SyTextField, LunarCalendar, MonthPicker, DateTextInput, ComplexDatePicker), ambiguïté d'API à fusionner dans la prochaine version majeure.
- Le conteneur SyForm n'expose que 2 props (modelValue, validateOnSubmit) : son contrat est minimal par conception.

## 6. Personnalisation via vuetifyOptions

- 22 composants exposent la prop vuetifyOptions, fusionnée par useCustomizableOptions avec leur config.ts local (23 fichiers config.ts, HorizontalNavbar ayant le sien en sous-composant de HeaderNavigationBar).
- Convention de clés camelCase pointant vers les sous-composants Vuetify internes (btn, chip, menu, dialog, cardActions...).
- Divergences connues : SyBtnMenu utilise une prop options hors mécanisme ; CookieBanner mélange clés internes et réglages racine ; FilePreview a un config.ts sans prop exposée.
- Détail complet : voir vuetifyOptions.md dans ce dossier.
