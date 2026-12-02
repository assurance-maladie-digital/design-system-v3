# Étude — FilterInline : controls des stories

## Description du bug

**Périmètre :** `src/components/FilterInline/FilterInline.stories.ts`.

Attendu : chaque control exposé modifie effectivement la prop visée ; les états figés sont explicitement documentés.

Constats rapportés par l’audit :

- `Default`, `FilterCombination`, `Boolean` : contrôle `label` signalé.
- `ManyFields` : libellés dans le composant de démonstration, sans preuve d’un contrôle `label` exposé sur `FilterInline`.
- `Loading` de `TableToolbar` : contrôlé séparément pour vérifier les deux états `true` et `false`.

## Qualification

Les signalements automatiques ont été confirmés ou qualifiés sur les instances concernées :

- Les libellés signalés dans `Default`, `FilterCombination` et `Boolean` sont des libellés de composants internes aux slots. Ils ne sont pas des props de `FilterInline`.
- Sur l’instance `FilterInline` de chaque story, `label` est absent des `args`, des `argTypes` et des attributs explicites. Les labels sont placés sur `VTextField`, `VSelect`, `SearchListField` ou `BooleanFilter` dans les slots : le signalement est un faux positif pour le control de `FilterInline`.
- Ces états sont intentionnellement figés dans les slots ; ils ne doivent donc pas devenir des controls de `FilterInline`.
- La documentation doit néanmoins expliciter leur caractère figé afin d’éviter une interprétation trompeuse.
- Aucun conflit `v-bind="args"` / attribut explicite sur une même instance de `FilterInline` n’a nécessité un déplacement de valeur dans `args`.
- Pour `TableToolbar`, le control `loading` est transmis sur le composant concerné et les vérifications couvrent ses valeurs `true` et `false`.

## Cause racine

Hypothèse I4 à vérifier : un attribut explicite après `v-bind="args"` peut écraser la prop fournie par les args.

Sur le dépôt, le défaut qualifié ne concernait pas une prop réelle de `FilterInline`. Les `label` observés appartiennent aux composants ou champs définis dans les slots : `VTextField`, `VSelect`, `SearchListField` ou `BooleanFilter`. Ils ne doivent pas être déclarés comme argTypes ou args de `FilterInline`.

## Correction

- Ajout d’une description de story pour `Default`, `FilterCombination`, `Boolean` et `ManyFields`.
- Chaque description indique que les libellés sont fixés dans les slots/composants de démonstration et ne constituent pas des props de `FilterInline` exposées comme controls.
- Aucun ajout artificiel de prop `label` dans les args ou argTypes.
- Correction de l’extrait source `Default` : balise d’ouverture conforme, `<script setup lang="ts">`.
- Correction de l’import `filterInline` en `FilterInline` dans le script source de `FilterCombination`, pour correspondre au composant utilisé dans le template.
- Ajout de `ManyFields` aux assertions qui garantissent la documentation de son état figé et l’absence de `label` sur `FilterInline`.
- Correction des exceptions d’extraits génériques : retrait de `Default` et `FilterCombination` de `knownBrokenSnippets`, car leurs extraits sont désormais analysables.
- Conservation des exceptions `Boolean` et `ManyFields`, dont les trois onglets sont volontairement répartis sur plusieurs fichiers/source SFC et ne sont pas analytiques comme un seul SFC par le test générique.

## Fichiers concernés

| Fichier | Modification |
|---|---|
| `src/components/FilterInline/FilterInline.stories.ts` | Documentation des états figés dans les quatre stories concernées et corrections des extraits source `Default` et `FilterCombination`. |
| `src/components/FilterInline/tests/FilterInline.stories.spec.ts` | Vérifie la non-exposition de `label`, les descriptions documentant les quatre stories et l’absence de `label` sur les templates `FilterInline` documentés. |
| `tests/stories/knownBrokenSnippets.ts` | Retrait des exceptions devenues obsolètes pour `Default` et `FilterCombination`. |

Aucun changement n’a été effectué dans les composants de production `FilterInline.vue` ou `TableToolbar.vue`.

## Vérifications

- Comparaison des args, argTypes et attributs sur les instances de composant concernées.
- Vérification que `label` n’est ni dans les args des stories signalées ni dans les argTypes globaux.
- Vérification que les descriptions documentent explicitement les libellés fixes.
- Vérification du control `loading` de `TableToolbar` avec les deux valeurs `true` et `false`.
- Vérification des extraits source de toutes les stories `FilterInline`.

### Résultats exécutés

- `corepack pnpm vitest run src/components/FilterInline/tests/FilterInline.stories.spec.ts src/components/TableToolbar/tests/TableToolbar.stories.spec.ts tests/stories/storySnippets.snippets.spec.ts` : **3 fichiers, 1144 tests réussis**.
- Les 25 tests de stories `TableToolbar` passent, notamment les tests sur `loading` avec `true` et `false`.
- Les extraits `Default` et `FilterCombination` sont retirés de la liste des extraits connus cassés et passent comme extraits valides. L’extrait `FilterCombination` importe maintenant le bon symbole.
- Le test spécifique `FilterInline` vérifie l’absence de control `label`, les descriptions des quatre stories et l’absence de label directement sur les éléments `FilterInline` des templates source.
- `corepack pnpm exec eslint src/components/FilterInline/FilterInline.stories.ts src/components/FilterInline/tests/FilterInline.stories.spec.ts tests/stories/knownBrokenSnippets.ts` : réussi.
- `git diff --check` : réussi.
- L’interface Storybook n’a pas été ouverte dans un navigateur ; la variation des contrôles est couverte par les tests de stories montées, dont le contrôle `loading` de `TableToolbar` sur les deux valeurs.

## Historique

- `Default` et `FilterCombination` : les labels des champs sont présents depuis `2c5aede` (6 mars 2025), lors de l’ajout de `FilterInline`.
- `Boolean` : le label de slot est présent depuis `0a7287e` (8 avril 2025), lors de l’ajout des stories `Boolean` et `ManyFields`.
- La documentation explicitant leur caractère figé a été ajoutée par `485a358` (1 décembre 2026).
- Ces éléments sont des exemples historiques de labels dans les slots, pas un control de `FilterInline` qui aurait cessé de fonctionner.

## Impact

- **Sévérité :** moyenne — contrôles potentiellement trompeurs dans les démonstrations.
- **Utilisateurs concernés :** développeurs et contributeurs consultant ou réutilisant les stories `FilterInline`.
- **Risques :** liaison des args, contrôles Storybook et extraits `sourceCode`.
- Aucun changement de comportement du composant de production n’est requis.

## Checklist

- [x] La correction traite la cause racine : qualification des props réellement liées et documentation des états intentionnellement figés.
- [x] Un test existe pour prévenir la régression : `FilterInline.stories.spec.ts`.
- [x] Tests Vitest ciblés passés sur les périmètres modifiés, y compris les tests `TableToolbar` de bascule `loading`.
- [ ] Tests a11y ciblés non requis : aucun markup du composant de production ni rendu Storybook interactif modifié.
- [ ] Tests visuels Cypress non requis : aucun changement de rendu du composant de production.
- [ ] Storybook local et inspection manuelle de la console navigateur non réalisés ; les tests ciblés n’ont remonté aucun avertissement lié à cette correction.

## Décisions

- Ne pas exposer `label` pour les stories `FilterInline` : le libellé appartient au composant placé dans le slot.
- Conserver les démonstrations avec des libellés fixes afin de documenter un exemple de mise en forme réel.
- Ne pas modifier `FilterInline.vue` : aucune anomalie de production n’est démontrée.
- Conserver `knownBrokenSnippets` pour `Boolean` et `ManyFields` tant que le format actuel représente plusieurs onglets source qui ne constituent pas un seul SFC autonome.

