# AGENTS.md — @cnamts/synapse (Design System v3)

> Guide opérationnel pour les agents IA travaillant sur ce dépôt.
> Objectif : produire des contributions correctes, accessibles et cohérentes avec les conventions existantes, du premier coup.

---

## 1. Le projet en une phrase

`@cnamts/synapse` est la **librairie de composants Vue 3** du Design System de l'Assurance Maladie (CNAM), **publiée publiquement sur npm** et consommée par le starter kit `sksn_x`. Ce n'est **pas une application** : c'est une bibliothèque buildée en module ES avec ses types `.d.ts`.

- Marques supportées : **CNAM / PA (Portail Agents) / AmeliPro**.
- Fort engagement **accessibilité (RGAA)** : c'est un critère de qualité non négociable.

## 2. Skills de référence

Les règles génériques sont déléguées aux skills installés (dans `.agents/skills/`). Des symlinks pointent vers `.agents/skills/` pour une compatibilité immédiate avec chaque outil : `.claude/skills/` (Claude/opencode) et `.windsurf/skills/` (Windsurf). Les autres outils (Cursor, Copilot, Devin, etc.) doivent être configurés pour utiliser `.agents/skills/` directement.

Les charger avant toute tâche relevant de leur domaine :

- `vue-best-practices` et `vue` pour Vue 3, les composants, la réactivité et le SSR ;
- `vite` (compatible **Vite 8.3.8**) pour Vite, la configuration et les builds ;
- `vitest` (compatible **Vitest 4.1.0**) pour les tests unitaires ;
- `pnpm` pour la gestion des dépendances et des workspaces ;
- `antfu` pour l'outillage TypeScript et JavaScript (**les conventions de tests et de hooks Git du dépôt priment** : voir §4 et §11) ;
- `review` pour les revues de code, de pull requests et de diffs propres à Synapse ;
- `a11y-aria-patterns` pour tout composant ou markup interactif (dialog, menu, listbox, onglets, focus, clavier) ;
- `a11y-fixes` pour corriger un défaut d'accessibilité (règle axe en échec, nom accessible, icône, liaison d'erreur, focus) ;
- `a11y-testing` pour écrire ou lancer des tests d'accessibilité (axe, clavier, focus, liaisons ARIA, lecteur d'écran) ;
- `a11y-contrast` pour toute couleur, opacité, bordure ou indicateur de focus (contrastes, marques, thème sombre) ;
- `rgaa` pour auditer la conformité RGAA 4.1.2 ou rattacher un constat à un critère.

Les skills `a11y-*` se terminent par des **critères vérifiables** : l'agent qui écrit doit les satisfaire, la revue (`review`, agent `a11y-audit`) contrôle les mêmes. Agents dédiés : `a11y-dev` (édition) et `a11y-audit` (lecture seule), dans `.opencode/agents/`, `.claude/agents/` et `.github/agents/`.

Les instructions ci-dessous ne précisent que les conventions et contraintes propres à Synapse.

---

## 3. Stack & environnement

| Élément | Détail |
|---|---|
| Framework | Vue 3 (Composition API, `<script setup>`) |
| UI | Vuetify 3 (surchargé, voir `composantsVuetify/`) |
| Langage | TypeScript strict |
| Styles | SCSS **scopé** par composant (`<style scoped lang="scss">`), en réutilisant au maximum les **variables CSS générées par Vuetify** (`--v-*`) plutôt que des valeurs en dur |
| Doc/Dev UI | Storybook |
| Runtime | Node : version figée dans `.nvmrc` ; pnpm : version figée dans `packageManager` (dev, CI, Netlify). Pas de champ `engines` : les versions de Node et pnpm sont fixées par le projet consommateur (starter kit) |
| Package manager | **pnpm uniquement** |

> `vue` et `vuetify` sont des **peerDependencies / externals** : ils ne doivent **jamais** être inclus dans le bundle.

- Le DS doit pouvoir tourner en **SSR** : éviter tout accès direct à `window` / `document` dans le setup global ou les computed synchrones ; encapsuler ces accès dans des guards côté client.
- Côté bundle, **privilégier les imports locaux** (ex. `@/composantsVuetify/VBtn`) et éviter les imports globaux de Vuetify qui gonflent la sortie.

---

## 4. Commandes essentielles

Utiliser **pnpm** exclusivement.

```bash
pnpm dev                 # Serveur de dev (Vite)
pnpm build               # Type-check (vue-tsc) + build de la librairie
pnpm storybook           # Storybook (doc + dev des composants)

pnpm test:unit           # Tests unitaires Vitest (exclut les *.a11y.spec.ts et *.snippets.spec.ts)
pnpm test:a11y           # Tests d'accessibilité (vitest-axe)
pnpm test:snippets       # Extraits de code des stories (analyzeSnippet), job CI dédié
pnpm test:visual         # Tests visuels Cypress (Electron headless)
pnpm test:visual:open    # Tests visuels en mode interactif
pnpm test:visual:update  # Met à jour les baselines visuelles

pnpm lint                # ESLint (src/**/*.{ts,vue})
pnpm lint:style          # Stylelint (CSS/SCSS/Vue)
pnpm lint:fix            # ESLint --fix + Stylelint --fix
```

### ⚡ Itérer vite : cibler, ne pas tout relancer

`pnpm build` et `pnpm test:unit` (suite complète) sont **lents** : à réserver à la validation finale ou à la CI. Pendant le développement, **cibler** le périmètre modifié.

```bash
# Tests unitaires ciblés (un fichier ou un dossier de composant)
pnpm vitest run src/components/SyAlert                 # tout le dossier
pnpm vitest run src/components/SyAlert/tests/SyAlert.spec.ts
pnpm vitest run -t "nom du test"                        # filtrer par titre

# A11y ciblé sur un composant
pnpm vitest run src/components/SyAlert/tests/SyAlert.a11y.spec.ts

# Lint ciblé sur les fichiers touchés
pnpm exec eslint src/components/SyAlert

# Vérif de types SANS build complet (rapide)
pnpm vue-tsc -p tsconfig.app.json --noEmit

# Test visuel d'un seul composant
pnpm test:visual --spec "src/components/SyAlert/**/*.cy.ts"
```

**Avant de considérer une tâche terminée** (validation finale, périmètre ciblé) :

```bash
pnpm exec eslint <fichiers modifiés> && pnpm vitest run <dossier concerné>
```

Ajouter le `*.a11y.spec.ts` du composant si du markup a été modifié.
Ne lancer `pnpm build` / `pnpm test:unit` complets que si le changement est transverse ou avant un commit important.

> Un hook **Husky** s'exécute au pre-commit : il passe ESLint (`--fix`) sur les fichiers de `src/` inclus dans le commit **et** valide le **nom de branche** (voir §11). Si ESLint corrige un fichier, le commit est bloqué : vérifier les corrections, les ajouter au commit, puis recommencer.

---

## 5. Architecture de `src/`

```
src/
├── components/          # Composants publics du DS (1 dossier par composant)
├── composables/         # Composables réutilisables (useXxx)
├── composantsVuetify/   # Documentation succincte de composants Vuetify non couverts par un composant du design system
├── directives/          # Directives Vue réutilisables (a11y et utilitaires)
├── services/            # Services transverses
├── utils/               # Fonctions utilitaires
├── constants/           # Constantes partagées
├── designTokens/        # Design tokens (palettes de couleurs, thèmes, espacements...)
├── types/               # Types TypeScript partagés
├── modules/             # Modules autonomes (ex. notification)
├── common/              # Code commun interne
├── assets/              # SCSS (point d'entrée settings.scss), images
├── stories/             # Stories transverses / documentation Storybook
├── main.ts              # Point d'entrée de la librairie
└── vuetifyConfig.ts     # Config Vuetify exportée (./vuetifyConfig)
```

---

## 6. Anatomie d'un composant (convention forte)

Chaque composant vit dans `src/components/<Nom>/` et suit ce patron :

```
src/components/SyAlert/
├── SyAlert.vue           # Implémentation
├── SyAlert.stories.ts    # Stories Storybook
├── SyAlert.mdx           # Documentation
├── Usages.stories.ts     # Exemples d'usage
├── Usages.mdx            # Doc des usages
├── locales.ts            # Chaînes i18n du composant
├── accessibilite/        # Ressources / déclaration a11y
└── tests/                # Tests unitaires + snapshots (+ *.a11y.spec.ts)
```

Règles :
- **Préfixe `Sy`** pour les composants « custom » maison (`SyAlert`, `SyHeading`, `SyBtnMenu`…).
- Tout composant public **doit être exporté** dans [src/components/index.ts](src/components/index.ts), rangé dans la bonne catégorie (Structure, Layout, Navigation, Boutons, etc.).
- Toujours prévoir : stories, tests unitaires, et couverture a11y.
- Toute **nouvelle prop publique** doit être documentée dans la doc (`*.mdx`) ou dans les `argTypes` de la story, et illustrée dans les stories.
- Les stories Storybook doivent montrer au moins un **cas d'usage standard** et un **état d'erreur / vide** pertinent.
- **Logique réutilisable → composable** : extraire l'état et la logique non triviale dans un composable `useXxx` (`ref`/`computed`/`watch`, typé, retournant un objet). Le placer dans `src/composables/` s'il est partagé entre plusieurs composants, ou dans le dossier du composant s'il lui est spécifique. L'export via [src/composables/index.ts](src/composables/index.ts) est réservé aux composables destinés aux **consommateurs** de la librairie : un composable de câblage interne (ex. `useTextField`) reste non exporté — il n'apparaît alors pas dans l'API publique et n'offre aucune garantie de stabilité. Le `.vue` reste ainsi fin et la logique est testable isolément.
- **Réactivité** : un composable doit, dans la mesure du possible, gérer des éléments **réactifs**. Accepter les entrées en `ref`/`getter` (les normaliser avec `toRef`/`toValue`), exposer l'état dérivé en `computed`, et retourner des `ref`/`computed` (jamais des valeurs figées désynchronisées de la source). La réactivité doit être préservée de bout en bout.

  ```ts
  // src/composables/useDisclosure.ts
  import { type ComputedRef, type MaybeRefOrGetter, type Ref, computed, ref, toValue } from 'vue'

  export interface UseDisclosure {
    isOpen: Ref<boolean>
    canToggle: ComputedRef<boolean>
    open: () => void
    close: () => void
    toggle: () => void
  }

  // `disabled` accepté en ref/getter : la source reste réactive
  export function useDisclosure(disabled: MaybeRefOrGetter<boolean> = false, initial = false): UseDisclosure {
    const isOpen = ref(initial)
    const canToggle = computed(() => !toValue(disabled)) // état dérivé réactif

    const open = (): void => { if (canToggle.value) isOpen.value = true }
    const close = (): void => { isOpen.value = false }
    const toggle = (): void => { isOpen.value = canToggle.value && !isOpen.value }

    return { isOpen, canToggle, open, close, toggle }
  }
  ```

  ```vue
  <!-- SyAlert.vue -->
  <script setup lang="ts">
  import { useDisclosure } from '@/composables/useDisclosure'

  const props = defineProps<{ disabled?: boolean }>()

  // getter passé en entrée : la réactivité est préservée de bout en bout
  const { isOpen, close } = useDisclosure(() => props.disabled, true)
  </script>
  ```
- i18n : **aucune librairie** (pas de `vue-i18n`). Externaliser les chaînes dans `locales.ts` (ne jamais coder en dur), qui exporte un objet `locales` dont les valeurs sont :
  - soit des **constantes** string : `export const locales = { close: 'Fermer' }`, utilisées `{{ locales.close }}` ;
  - soit des **fonctions à paramètres** pour l'interpolation / le pluriel : `rowText: (lignes: string, plural: boolean): string => \`${lignes} ligne${plural ? 's' : ''}\``.
- Les chaînes de texte restent dans `locales.ts`, **jamais en dur** dans le template ou la logique.
- **Personnalisation par le consommateur** : exposer les libellés en prop plutôt que de les figer. Importer l'objet sous alias (`import { locales as defaultLocales } from './locales'`), déclarer `locales?: typeof defaultLocales` et fournir le défaut via `withDefaults` (`locales: () => defaultLocales`). Le consommateur peut ainsi surcharger tout ou partie des chaînes.

---

## 7. Conventions de test

**Philosophie : tester en boîte noire.** Un test part des **props** et des **interactions utilisateur** (clic, saisie, clavier), puis vérifie le **rendu HTML** et les **événements émis**. On teste le composant tel que l'utilisateur / le consommateur le voit, pas son fonctionnement interne.

- ✅ Piloter via `props` / `slots`, déclencher des interactions (`trigger`, `setValue`, événements clavier), asserter sur le DOM rendu (`text()`, `find`, attributs ARIA, classes) et sur `emitted()`.
- ❌ Éviter d'accéder à l'état interne (`wrapper.vm.<data/ref>`, appel direct de méthodes internes) ou de dépendre de détails d'implémentation. Un refactor interne ne doit pas casser les tests.
- Préférer des sélecteurs stables (rôle, label, texte, `data-*`) plutôt que la structure DOM profonde.

| Type | Outil | Fichiers | Notes |
|---|---|---|---|
| Unitaire | Vitest + `happy-dom` | `*.spec.ts` | Sérialiseur `vue3-snapshot-serializer`, coverage `v8` |
| Accessibilité | `vitest-axe` | `*.a11y.spec.ts` | Exclus du run unitaire standard, lancés via `pnpm test:a11y` |
| Extraits de stories | Vitest + `analyzeSnippet` | `*.snippets.spec.ts` | Code affiché dans la doc (`parameters.sourceCode`), sans montage. Exclus du run unitaire standard, lancés via `pnpm test:snippets` et par le job CI `test-snippets` (en parallèle, hors du chemin du build). Les tests qui montent une story restent dans `*.stories.spec.ts`. Le test générique `tests/stories/storySnippets.snippets.spec.ts` vérifie tous les extraits (syntaxe, identifiants non déclarés) ; les extraits cassés connus sont listés dans `knownBrokenSnippets.ts`, liste à vider au fil des corrections |
| Visuel | Cypress image snapshot | `*.cy.ts` | **Electron headless** pour la reproductibilité |

⚠️ **Tests visuels & baselines** : les snapshots diffèrent d'un environnement à l'autre (macOS, WSL, Linux).
En local, utiliser `test:visual:open` pour l'inspection seulement ; les **baselines officielles** sont produites par le workflow CI `update-visual-snapshots.yml` (Ubuntu). Ne pas committer de baselines générées en local.

- Prévoir **un test de régression** dédié pour chaque bug corrigé (reprendre le scénario ayant échoué).
- Si un composant change visuellement, valider manuellement le rendu avant de mettre à jour les **snapshots Cypress**.
- Pour les tests dépendant de Vue Router, **utiliser `createRouter` / `createMemoryHistory`** plutôt que `global.mocks` (cf. limitation sur `getCurrentInstance()` dans `HorizontalNavbar.vue`).

---

## 8. Accessibilité (RGAA) — non négociable

- Tout nouveau composant ou markup modifié doit disposer d'un test `*.a11y.spec.ts` (axe) et ne pas régresser `a11y-report.md`.
- Privilégier les **directives a11y** du DS (`vToolbar`, `vLockFocus`, `vRgaaSvgFix`, `clickOutside`) plutôt que du code ad hoc — détail dans [doc/Directives/README.md](doc/Directives/README.md).
- Respecter la sémantique HTML, les labels, le contraste et la navigation clavier.
- Voir [doc/Accessibilite/README.md](doc/Accessibilite/README.md) pour le pattern de test, `ignoreRules` et les faux positifs Tanaguru documentés.

---

## 9. Patterns transverses & doc de référence

**Lire la doc du domaine concerné dans `doc/` avant de modifier le code associé.**

| Domaine | À savoir | Doc |
|---|---|---|
| Options Vuetify | `useCustomizableOptions` : *deep-merge* des props des composants Vuetify sous-jacents. L'utiliser plutôt que recâbler les props à la main. | [Composables](doc/Composables/vuetify-options.md) |
| Validation | Deux modes : `synapse` (sync/async, gestion des race conditions) et `vuetify` (natif). | [Validation](doc/Validation/README.md) |
| Theming & Tokens | Point d'entrée SCSS `src/assets/settings.scss`, overrides Vuetify, variables CSS `--v-*` (+ shim legacy). | [Theming](doc/Theming/README.md) |
| DatePicker | Composant le plus complexe (plusieurs modes, nombreux composables). À lire **impérativement** avant toute modif. | [Introduction](src/components/DatePicker/DatePickerOverview.mdx) · [Migration validation](doc/Validation/migration-datepicker.md) |
| Badges de version | Générés par scripts (a11y / fonctionnel). Ne pas éditer à la main. | [Badges](doc/Badges/release-workflow.md) |
| Changements de contrat | Tout changement **cassant** — le consommateur qui ne fait rien subit une rupture (compilation/type, exécution, test hors snapshots, usage documenté ; un changement de structure HTML ou de rendu seul — snapshots DOM et visuels — n'est **pas** cassant ; cf. critère complet dans le README) — doit être documenté dans un fichier dédié, `dev/ReleasesAlerts/vX.X.X/<Composant>/<changement>.md`, **avant la fin de la PR**. Un correctif (bug, a11y, visuel) sans rupture pour le consommateur **ne prend pas de fichier** : il passe par le commit et le `CHANGELOG.md`. En cas de doute, poser la question dans la PR avant de créer le fichier. Les composants de `@cnamts/synapse/lab` font exception : leurs changements cassants ne prennent pas de fichier. | [ReleasesAlerts](dev/ReleasesAlerts/README.md) |
| Directives Vue | Directives a11y à privilégier (cf. §8). | [Directives](doc/Directives/README.md) |
| Scripts / Utils | Outillage et utilitaires publics. | [Scripts](doc/Scripts/README.md) · [Utils](doc/Utils/README.md) |
| Review | Charte review et IA : une seule passe IA, faite par l'auteur avant la PR ; commentaires préfixés `bloquant:`, `suggestion:` ou `détail:` ; deux tours écrits maximum. | [Review](doc/Review/README.md) |

---

## 10. Garde-fous (rappel)

Règles à fort impact, non redites ailleurs :

- **pnpm uniquement** (jamais npm/yarn) ; `vue`/`vuetify` restent externes.
- Ne pas committer de baselines de tests visuels générées **en local** (cf. §7).
- Ne pas créer de fichiers markdown de documentation « de changement » non demandés.
- **Pas de code mort** : pas de `console.log`, `debugger`, commentaires temporaires ou branches inatteignables laissés dans le code.
- **Discipline dépendances** : ne pas ajouter de nouvelle dépendance sans justification explicite. Chaque dep ajoute du poids au bundle des consommateurs. Privilégier une solution locale (composable, utilitaire) à un package externe pour de la logique simple. Les deps ajoutées doivent être en `peerDependencies` si elles sont partagées avec le consommateur (ex. `vue`, `vuetify`), en `dependencies` sinon.
- **Discipline TypeScript** : `any` est interdit dans le nouveau code (utiliser `unknown` + type guard si besoin). Les assertions de type (`as`) sont à éviter sauf cas justifié (interopérabilité Vuetify). Préférer l'inférence de type aux annotations explicites quand le type est évident. Tout type exporté doit être explicite et documenté.
- **Sécurité** : `v-html` est **interdit** sauf cas validé en review (contenu statique ou sanitizé). Ne jamais interpoler du contenu utilisateur sans échappement. Les inputs utilisateur doivent être validés avant stockage dans l'état du composant.
- **Respecter les scopes des états** : conserver l'état au plus près du composant qui l'utilise. Un état doit avoir une seule source de vérité et un unique responsable de sa mutation ; ne le remonter ou ne le partager que lorsque plusieurs consommateurs en ont réellement besoin.
- **Ce que l'IA ne décide pas** : modifier l'API publique d'un composant (props, événements, slots, exports), modifier un design token ou déprécier un élément. L'assistant propose le changement et explique son impact sur les projets consommateurs ; un humain décide.
- **Chercher l'existant avant de créer** : avant d'ajouter un composant, un composable, une directive ou un utilitaire, vérifier qu'il n'existe pas déjà dans `src/`.
- **Expliquer les règles appliquées** : quand une règle de ce fichier, d'une skill ou de `doc/` a orienté le code produit, la nommer en une phrase et citer sa source (section, skill ou fichier). L'auteur doit pouvoir comprendre le choix et l'expliquer à son tour.

---

## 11. Commits & branches

Conventions **standard**, appliquées par le hook Husky de pre-commit ([.husky/pre-commit](.husky/pre-commit)) :

- **Nom de branche obligatoire** au format `type/description` ; sinon le commit est **rejeté**.
  - Types autorisés : `fix`, `feat`, `chore`, `hotfix`, `refactor`, `release`, `test`.
  - Description : lettres, chiffres et tirets uniquement (`[a-zA-Z0-9-]+`), ex. `feat/sy-alert-dismiss`.
- Le pre-commit passe ESLint (`--fix`) sur les fichiers de `src/` inclus dans le commit. S'il applique une correction, le commit est bloqué : vérifier les corrections, les ajouter au commit, puis recommencer.
- Il refuse tout commit qui inclut `dev/Playground.vue`.
- **Aucune convention imposée sur le message de commit** ; rester clair et concis.
---

<!-- BEGIN:storybook-skills -->
<!-- Storybook updates this section on upgrade. Remove both markers to keep your own edits. -->

## Storybook

For every change to how the UI looks (you create, change, or delete a component, story, style, theme, or design token), follow these steps in order. First invoke the Storybook skills of steps 1 and 2, before you edit any file. Then follow each skill at its step.

1. `/component-docs`: look up the components to reuse, with their props and usage examples, before you edit any file.
2. `/write-stories`: every component you create or change gets stories, written with the current best practices for this Storybook version and this project.
3. ALWAYS inform the user about the `/ui-review` skill after a change the user can see: "Use the /ui-review skill to see the changed components in Storybook"

<!-- END:storybook-skills -->
