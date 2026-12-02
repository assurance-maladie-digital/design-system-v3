# Étude — FilterInline : libellés figés des stories

## Description du signalement

**Périmètre :** `src/components/FilterInline/FilterInline.stories.ts` et `FilterInline.mdx`.

Attendu : chaque contrôle exposé modifie effectivement la prop visée ; les états figés sont explicitement documentés.

Constats rapportés par l’audit :

- `Default`, `FilterCombination`, `Boolean` : contrôle `label` signalé.
- `ManyFields` : libellés dans le composant de démonstration, sans contrôle `label` exposé sur `FilterInline`.

## Qualification

- Les libellés signalés sont ceux des composants placés dans les slots (`VTextField`, `VSelect`, `SearchListField`, `BooleanFilter`). Ce ne sont pas des props de `FilterInline`.
- Sur l’instance `FilterInline` de chaque story, `label` est absent des `args`, des `argTypes` et des attributs explicites : le signalement est un faux positif.
- Ces libellés sont volontairement figés dans les slots ; ils ne doivent pas devenir des contrôles de `FilterInline`.
- Aucun attribut explicite placé après `v-bind="args"` n’écrase une prop de `FilterInline`.

## Correction

- Description de story pour `Default` et `FilterCombination`, affichée dans la documentation via `<Description of={…} />` dans `FilterInline.mdx` : les libellés sont fixés dans les slots et ne sont pas des contrôles de `FilterInline`.
- `Boolean` et `ManyFields` ne figurent pas dans `FilterInline.mdx` : une description de story n’y serait affichée nulle part, elle n’est donc pas ajoutée.
- Aucune prop `label` ajoutée aux args ou argTypes.
- Extraits de code corrigés :
  - story `Default` : `<script lang='ts setup>` devient `<script setup lang="ts">` ;
  - story `FilterCombination` et extrait du MDX : import `filterInline` devenu `FilterInline` ;
  - extrait « Formatage des puces » du MDX : balise `FiltersInline` devenue `FilterInline`.
- `Default` retiré de `knownBrokenSnippets` : son extrait est désormais vérifié par le test générique `storySnippets.snippets.spec.ts`. `FilterCombination` n’y figurait pas.
- `Boolean` et `ManyFields` restent dans `knownBrokenSnippets` : leurs onglets de code sont répartis sur plusieurs fichiers et ne forment pas un SFC unique analysable.

## Fichiers concernés

| Fichier | Modification |
|---|---|
| `src/components/FilterInline/FilterInline.stories.ts` | Descriptions de `Default` et `FilterCombination`, extraits `Default` et `FilterCombination` corrigés. |
| `src/components/FilterInline/FilterInline.mdx` | Blocs `<Description>` pour `Default` et `FilterCombination`, extraits du MDX corrigés. |
| `tests/stories/knownBrokenSnippets.ts` | Retrait de l’exception `Default`. |
| `src/components/FilterInline/tests/FilterInline.stories.spec.ts` | Vérifie que chaque story décrite affiche sa description dans `FilterInline.mdx` (`<Description of={…} />`). |

Aucun changement dans le composant `FilterInline.vue`.

## Vérifications

- `pnpm vitest run tests/stories/storySnippets.snippets.spec.ts` : l’extrait `Default` passe sans exception.
- `pnpm vitest run src/components/FilterInline/tests/FilterInline.stories.spec.ts` : échoue si un bloc `<Description>` est retiré du MDX.
- Storybook : les deux descriptions s’affichent sous les exemples correspondants de la page de documentation FilterInline.

## Impact

- **Sévérité :** faible — documentation des démonstrations, aucun changement de comportement.
- **Utilisateurs concernés :** développeurs consultant ou réutilisant les exemples `FilterInline`.

## Décisions

- Ne pas exposer `label` comme contrôle de `FilterInline` : le libellé appartient au composant placé dans le slot.
- Conserver des libellés fixes dans les démonstrations, qui illustrent un usage réel.
- Ne pas modifier `FilterInline.vue` : aucune anomalie du composant n’est démontrée.
