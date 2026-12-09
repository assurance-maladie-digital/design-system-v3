# Cartographie Synapse : visionneuse graphique

Mini app Vue 3 autonome qui affiche le graphe des composants publics du DS
(depen­dances, props, API Vuetify) avec Vue Flow : pan, zoom, minimap, filtres
par catégorie, recherche, panneau de détail.

## Données

`public/graph-data.json` est généré par le script racine, à lancer
**depuis la racine du dépôt** (pas depuis ce dossier) :

```bash
# cwd = racine design-system-v3
node scripts/component-graph.mjs
```

Le JSON est commité : le déploiement Netlify n'a pas besoin de régénérer.
Relancer le script puis commiter le JSON après toute évolution du catalogue.

## Architecture

```
src/
├── constants.ts        # constantes partagées (palette, dimensions, couleurs, clé storage)
├── types.ts            # types du domaine (GraphData, Decision, FilterState, FlowNode/FlowEdge)
├── graph/              # logique métier : fonctions pures, testables isolément
│   ├── colors.ts       # catColor : couleur par catégorie
│   ├── filters.ts      # selectVisible, searchMatches, countByCategory, collectPropNames
│   ├── scenario.ts     # applyDecisions, inheritMerged, computeImpactedBy (scénario v2)
│   ├── layout.ts       # runLayout (dagre), nodeHeight
│   ├── elements.ts     # toGroupNodes, toComponentNodes, toFlowEdges, isGroupNode
│   ├── decorate.ts     # decorateNodes/decorateEdges (état visuel focus/recherche)
│   └── index.ts        # buildElements : orchestrateur du pipeline + réexports
├── composables/        # état réactif de l'app (convention Vue)
│   ├── useGraphData.ts # chargement du JSON (+ erreur)
│   ├── useFilters.ts   # FilterState (v-model multiple de la sidebar)
│   ├── useScenario.ts  # décisions + persistance localStorage
│   └── useFocus.ts     # sélection, survol, voisinage
├── components/         # présentation uniquement
│   ├── AppSidebar.vue  # filtres + légende (slot #scenario)
│   ├── ComponentNode.vue, CatGroupNode.vue
│   ├── DetailPanel.vue, ScenarioPanel.vue
└── App.vue             # orchestrateur : câble les composables et le pipeline
```

Règle : la logique métier vit dans `graph/` (fonctions pures), l'état
réactif dans `composables/`, les `.vue` restent de la présentation.
Le graphe se reconstruit via `computed` : plus de `rebuild()` manuel.

## Dev local

Prérequis : Node >= 22 et pnpm 10 dans le PATH. Si `node` n'est pas
reconnu (installation via nvm sans version active), ouvrir un terminal
et faire d'abord `nvm use 22.17.0`, ou préfixer le PATH :

```powershell
$env:PATH = "$env:APPDATA\nvm\v22.17.0;$env:PATH"
```

Puis :

```bash
cd dev/cartographie
pnpm install --ignore-workspace   # hors pnpm-workspace racine
pnpm dev
```

## Déploiement Netlify

Créer un site Netlify distinct du Storybook, pointant sur ce repo avec :

- Base directory : `dev/cartographie`
- Build command : `pnpm install --ignore-workspace && pnpm build` (déjà dans netlify.toml local)
- Publish : `dist`

Les branch deploys Netlify donnent alors une URL d'aperçu par branche.
