# Étude — Liste de navigation avec actions et sous-niveau (#2634)

## Demande

**Issue :** #2634, « VList: Nouvelle fonctionnalité », ouverte par la PO du Portail Agents (PA). Impact : non bloquant.

**Besoin :** dans la navigation secondaire du PA, chaque entrée de menu doit permettre trois choses distinctes :

1. naviguer vers la page de l'entrée ;
2. déclencher une ou plusieurs actions récurrentes (raccourcis) ;
3. ouvrir un sous-niveau de navigation.

**Structure proposée par l'issue :** icône (optionnelle), libellé, slot d'actions (plusieurs icônes), bouton « expand ».

**Alternative écartée par la PO :** n'utiliser que le sous-niveau et y placer les actions comme des entrées classiques, ce qui alourdirait le menu.

**Maquettes :**

- https://www.figma.com/design/m2tWjSODYdgi5POFx0cmJr/branch/KFzlaApzASWBkdAiL6gweT/Synapse?m=auto&node-id=22777-28031&t=sWzaQ3HyIGXP2EFK-1
- https://www.figma.com/design/h04MWzewvPFCloOTJysYTq/Portail-Agent-V3?node-id=310-33787&t=n1dMa9MKGWpmFgGW-1

## Ce que montrent les maquettes

### Synapse — page « Lists » (branche du fichier Synapse)

- **Statut affiché :** composant « Publié » ; documentation « À compléter » ; thème CNAM « Ok », thème Portail Agent « À compléter », thème amelipro « À faire ». La page renvoie à la documentation Vuetify : côté design, la liste correspond à `VList`.
- **Quatre usages annoncés :** liste de contenu, liste de navigation, liste de sélection (avec cases à cocher et élément « Tous »), liste d'actions. **L'issue ne concerne que la liste de navigation.**
- **Anatomie documentée :** libellé (obligatoire), case à cocher (facultative), chevron droit pour un sous-menu (facultatif). **Les actions n'y figurent pas.** Pourtant, le composant `List-element` contient déjà un calque `Slot` avec une icône `logout`, masquée dans les 64 instances de la page : l'emplacement des actions est prévu dans le composant, mais ni montré ni documenté.
- **Variantes :** `Selected` (oui/non) × `Hover` (oui/non). **Pas d'état focus, désactivé ni chargement.**

### Portail Agents — frame « exemple » (sous-menu « Dossiers client »)

Le cadre s'appelle « Sous-menu — Dossiers client » : la liste est elle-même le sous-menu déroulant d'une entrée de navigation. Il est montré dans cinq états, avec un pointeur de souris.

| Constat | Détail relevé |
|---|---|
| **Sous-niveau en panneau latéral** | Le sous-niveau s'ouvre dans un panneau à droite de la liste (« Droit de base » → « Demande d'affiliation » ; « CMU-B » → « Réception », « Instruction », « Révision »), pas en dépliage dans la liste. Le chevron pointe à droite. |
| **Au moins trois niveaux** | « Dossiers client » → « Droit de base » → « Demande d'affiliation », qui porte lui-même un chevron. |
| **Ouverture au survol** | Dans les maquettes, le panneau est ouvert quand le pointeur survole l'entrée, sans clic visible. À confirmer : la maquette ne dit pas si un clic est nécessaire. |
| **Actions visibles au survol uniquement** | Au repos, aucune action n'est affichée, seul le chevron l'est. Au survol, 1 action (entrée avec sous-niveau) ou 2 actions (entrée sans sous-niveau) apparaissent. |
| **Jusqu'à 4 actions par entrée** | Le composant `List-element [TEST]` prévoit un cadre `SLOT ACTION` avec 4 `IconBtn` ; 1 ou 2 sont affichés dans les exemples. |
| **Icônes d'action sans libellé visible** | Un carré avec un crayon (modification) et un engrenage (paramètres), dans la couleur primaire. |

**Valeurs relevées sur une entrée (`List-element [TEST]`) :**

| Élément | Valeur | Variable Figma |
|---|---|---|
| Entrée | 300 × 48 px, marge intérieure 12 px | `Padding/3` |
| Libellé | Arial 14 px, interligne 1,5, `#222324` | `Body/Body`, `Colors/Surface/on-surface` |
| Bouton d'action | 28 × 28 px, entièrement arrondi, icône 16 px, couleur `#0c419a` | `Spacing/Radius/radius-rounded`, `Icon-size/small`, `Colors/Primary/primary` |
| Chevron | 24 × 24 px | — |
| Survol de l'entrée | primaire à 8 % (`#0c419a14`) | `Colors/Interaction/Dark/Hover` |
| Espacement | 8 px | `Gap/2` |

**Conséquences pour l'accessibilité et le responsive :**

- **Actions révélées au survol uniquement :** sans survol, elles sont inaccessibles au clavier et sur écran tactile. Si elles sont masquées par `display: none` ou `visibility: hidden`, la tabulation ne les atteint pas (RGAA 12.11, 7.3). Elles doivent apparaître aussi à la prise de focus dans l'entrée (`:focus-within`) et rester visibles sur les appareils sans survol (`@media (hover: none)`). Un contenu révélé au survol relève aussi du critère RGAA 10.13 (contenu additionnel au survol ou au focus).
- **Sous-niveau ouvert au survol :** il doit aussi s'ouvrir au clavier et au toucher, par un vrai bouton ; rester ouvert quand le pointeur passe de l'entrée au panneau ; et se fermer avec Échap (RGAA 10.13).
- **Panneaux en cascade :** trois panneaux de 300 px côte à côte demandent plus de 900 px. Sur mobile, un autre affichage est nécessaire (dépliage dans la liste ou navigation par écrans successifs), et il n'est pas maquetté.
- **Focus non maquetté :** aucune variante focus dans le composant Figma, alors qu'il doit être visible (RGAA 10.7).
- **Cible tactile :** 28 × 28 px pour les actions et 24 × 24 px pour le chevron respectent le minimum de 24 × 24 px (WCAG 2.5.8), sans atteindre les 44 × 44 px recommandés pour le tactile.

## Existant

### Dans Vuetify (3.12.2)

`VListItem` fournit déjà l'icône (`prepend-icon`), le libellé (`title`) et un slot `append` ; `VListGroup` gère l'ouverture d'un sous-niveau. La structure demandée semble donc disponible nativement. Elle ne l'est pas, pour les raisons mesurées plus bas.

### Dans le Design System

Aucun composant ne couvre ce besoin :

| Composant | Ce qu'il fait | Pourquoi il ne convient pas |
|---|---|---|
| `HeaderNavigationBar` | Navigation horizontale | Entrées à plat (`NavigationItem` : `label`, `href`, `to`, `disabled`), sans sous-niveau ni action. |
| `HeaderBurgerMenu` / `HeaderSubMenu` | Menu burger du header, avec sous-menus | Le sous-menu suit le bon motif (bouton avec `aria-expanded`, `aria-controls`, fermeture par Échap), mais tout le titre est le bouton : pas de lien vers une page, pas d'actions. |
| `ContextualMenu` | Sommaire d'ancres (`hash`), avec niveaux | Navigation intra-page, pas de navigation applicative. |
| `AmeliproMenu` | Menu Amelipro, jusqu'à trois niveaux (`children`) | Propre à la marque Amelipro, sans actions. Une entrée qui a des enfants n'est qu'un bouton d'ouverture (`AmeliproBtn` avec `aria-expanded`), sans lien vers sa propre page. |
| `VNavigationDrawer` (doc `composantsVuetify`) | Tiroir de navigation avec `v-list` | Documentation d'usage de Vuetify, sans sous-niveau ni action. |

Briques réutilisables : `SyIconButton` (bouton icône avec `aria-label` et `title` obligatoires via la prop `label`), `SyIcon`, et le motif d'ouverture de `HeaderSubMenu`.

## Constats

Les structures A et B ont été rendues avec Vuetify 3.12.2 et analysées avec axe (`vitest-axe`, jsdom), dans un test temporaire supprimé après mesure. Le prototype C a été mesuré dans Chrome.

### A — Approche Vuetify directe : `VListGroup` + `VListItem` lien + actions dans `append`

```vue
<VListGroup value="dossiers">
	<template #activator="{ props }">
		<VListItem v-bind="props" href="/dossiers" prepend-icon="…" title="Dossiers">
			<template #append>
				<VBtn icon="…" aria-label="Créer un dossier" />
			</template>
		</VListItem>
	</template>
	<VListItem href="/dossiers/recents" title="Dossiers récents" />
</VListGroup>
```

| # | Constat mesuré | Conséquence |
|---|---|---|
| A1 | Le `VListItem` qui porte `href`/`to` est rendu en `<a role="link">`, et le slot `append` est rendu **dans** ce `<a>` : les `<button>` d'action sont imbriqués dans le lien. | HTML invalide (contenu interactif interdit dans `<a>`, RGAA 8.2). Les lecteurs d'écran restituent mal un bouton dans un lien. |
| A2 | Un clic sur un bouton d'action déclenche l'action, **ouvre le sous-niveau** (le lien est aussi l'activateur du groupe) et remonte jusqu'au lien sans `preventDefault` : le navigateur suit aussi le lien. | Un seul clic produit trois effets. Les trois fonctions demandées ne sont pas séparables. |
| A3 | L'activateur de `VListGroup` ne reçoit ni `aria-expanded` ni `aria-controls` (seuls `onClick`, `class` et `id` sont transmis). | L'état ouvert/fermé n'est pas restitué (RGAA 7.1). |
| A4 | axe : 2 violations, `aria-allowed-attr` (`aria-selected` sur un `role="link"`) et `aria-required-children` (le `role="list"` contient un `div.v-list-group` qui n'est pas un `listitem`). | Non-conformités automatiquement détectables, qui feraient échouer un `*.a11y.spec.ts`. |

**Conclusion :** l'approche la plus naturelle avec Vuetify, celle que la plupart des projets écriraient, n'est pas conforme et ne répond pas fonctionnellement au besoin.

### B — Structure séparée : item non cliquable, lien dans le titre, actions et bouton d'ouverture frères

```vue
<VListItem>
	<template #title><a href="/dossiers">Dossiers</a></template>
	<template #append>
		<VBtn icon="…" aria-label="Créer un dossier" />
		<VBtn icon="…" aria-label="Dossiers : afficher le sous-menu" aria-expanded="false" aria-controls="sub-dossiers" />
	</template>
</VListItem>
```

Rendu : `role="listitem"` contenant un lien et des boutons frères, sans imbrication. **axe : 0 violation.**

Cette structure est la bonne base, mais elle ne suffit pas seule : l'ouverture du sous-niveau, le panneau latéral, le clavier et le responsive restent à écrire. Le prototype C montre ce que cela demande.

### C — Prototype complet sur Vuetify (Playground)

La structure B a été développée jusqu'au comportement de la maquette PA, puis testée dans le Playground. Comme `dev/Playground.vue` ne peut pas être commité (bloqué par le hook de pre-commit), le prototype est conservé avec l'étude, dans `dev/Etudes/Traité/etude-vlist-2634/` :

- `DemoVListNav.vue` : la page de démonstration, avec le sous-menu « Dossiers client » et les entrées de la maquette (« Pièces justificatives » est une donnée d'exemple, le contenu de ce niveau n'étant pas maquetté) ;
- `VListNavPanel.vue` (environ 330 lignes) : le panneau, récursif pour les sous-niveaux.

**Relancer le prototype :** remplacer localement le contenu de `dev/Playground.vue` par le code ci-dessous, puis lancer `pnpm dev`. Ne pas commiter cette modification.

```vue
<script setup lang="ts">
	import DemoVListNav from './Etudes/Traité/etude-vlist-2634/DemoVListNav.vue'
</script>

<template>
	<DemoVListNav />
</template>
```

**Comportement :** actions masquées au repos, visibles au survol, au focus et en permanence sur tactile ; panneaux en cascade à droite sur au moins trois niveaux ; ouverture par le chevron (clic, Entrée, Espace), et au survol sur grand écran seulement ; Échap referme le panneau le plus profond ; sous 960 px, le sous-niveau s'ouvre sous l'entrée.

**Première version : 5 non-conformités** relevées en mesurant dans Chrome les critères contrôlés par Tanaguru, alors qu'axe ne signalait rien :

| # | Critère RGAA | Constat mesuré |
|---|---|---|
| C1 | 8.2 / 7.1 | Menu fermé, `aria-controls` des chevrons pointait vers un `id` absent (panneau rendu par `v-if`). Tanaguru a déjà relevé ce type d'erreur dans le DS (étude #2678). |
| C2 | 1.1 / 1.2 | `VIcon` rend `<svg role="img" aria-hidden="true">`, ce que la directive `vRgaaSvgFix` du DS corrige précisément pour Tanaguru. |
| C3 | 10.13 | Un panneau ouvert au survol, focus ailleurs, ne se fermait pas avec Échap. |
| C4 | 10.11 | À 320 px, trois niveaux ouverts : page de 932 px, défilement horizontal. |
| C5 | 10.12 / 10.4 | Libellés sur une ligne, coupés par des points de suspension : un libellé long perdait sa fin. |

**Après correction :**

| Mesure | Résultat |
|---|---|
| axe (WCAG 2.0 à 2.2 A/AA + bonnes pratiques), fermé, ouvert, à 320 px | 0 violation |
| Tanaguru, testé en local sur le Playground (30/10/2026) | 0 erreur |
| Cibles d'`aria-controls`, menu fermé | 3 sur 3 présentes |
| SVG avec `role="img"` | 0 sur 9, tous masqués aux technologies d'assistance |
| Échap, deux niveaux ouverts au survol, focus ailleurs | 1er appui : niveau le plus profond fermé ; 2e : parent fermé |
| Largeur à 320 px, trois niveaux ouverts | 320 px, sans défilement horizontal |
| Libellé long + espacement du texte augmenté (RGAA 10.12) | Aucun libellé tronqué ; la ligne passe de 48 à 80 px |
| Clavier | Ordre lien → actions → chevron ; Entrée ouvre ; flèches dans le panneau sans saut double ; Échap rend le focus au chevron |
| Dimensions | Lignes de 48 px, boutons de 28 × 28 px, comme dans la maquette |
| Console | Aucune erreur |

**Contournements nécessaires.** Chacun répond à un comportement de Vuetify 3.12.2 et repose sur un détail interne qui peut changer à une mise à jour :

| # | Contournement | Pourquoi | Détail interne de Vuetify utilisé |
|---|---|---|---|
| 1 | `.v-list` en `overflow: visible` | `.v-list` coupe ce qui dépasse : le panneau latéral serait rogné. | Style de `.v-list` |
| 2 | Panneau placé dans le slot `append` | `.v-list-item__content` coupe aussi son débordement. | Structure et styles de `VListItem` |
| 3 | `tabindex="-1"` sur `VList` | `VList` pose un arrêt de tabulation sur son conteneur. | `tabindex` fixé par `VList` |
| 4 | Flèches, Début, Fin et Échap arrêtés (`.stop`) dans les sous-listes | `VList` gère les flèches sur tout son sous-arbre : une liste imbriquée faisait bouger le focus deux fois. | Gestion clavier de `VList` |
| 5 | `pa-0` sur les boutons de 28 px | Un `VBtn` icône garde 16 px de marge intérieure de chaque côté et ne descend pas sous 32 px. | Styles de `VBtn` dans le thème |
| 6 | Titre en `white-space: normal` | `.v-list-item-title` est sur une ligne avec points de suspension (C5). | Style de `.v-list-item-title` |
| 7 | `SyIcon decorative` au lieu de `VIcon` | `role="img"` sur le SVG (C2). | Rendu SVG de `VIcon` |
| 8 | `v-show`, fermeture en cascade des sous-niveaux et pile d'Échap partagée | Cible d'`aria-controls` toujours présente (C1), Échap global (C3). Avec `v-show`, un sous-niveau restait ouvert, et dans la pile d'Échap, quand son parent se fermait : bug trouvé à la vérification et corrigé. | — (logique propre au prototype) |

L'affichage des actions au survol et au focus cible aussi `.v-list-item__append` (sélecteur `:deep`).

**Limites :** axe et Tanaguru ne couvrent que les critères testables automatiquement ; pas de test avec un lecteur d'écran réel ; sous 960 px, le sous-niveau recouvre les entrées suivantes au lieu de les pousser, ce qui est conforme mais reste à valider avec le design ; libellés écrits en dur, `VBtn` au lieu de `SyIconButton`, aucun test automatisé.

**Conclusion :** une solution sur Vuetify est atteignable et passe toutes les mesures. Mais elle demande huit contournements, dont la plupart ne se devinent pas : la première version, pourtant construite avec les bonnes intentions, avait 5 non-conformités.

## Options

| Option | Description | Avantages | Inconvénients |
|---|---|---|---|
| **1. Documentation** | Page `composantsVuetify/VList` présentant le prototype C, à recopier par les projets, avec un avertissement sur la structure A. | Coût faible, aucun nouveau composant à maintenir. | Chaque projet recopie environ 330 lignes et 8 contournements ; une erreur de recopie réintroduit les non-conformités C1 à C5 ; une mise à jour de Vuetify peut casser chaque copie sans que personne ne le voie. |
| **2a. Composant `Sy…` construit sur Vuetify** (nom à définir, par ex. `SyNavList`) | Le prototype C repris dans `src/components/`, aux conventions du DS. Données par prop (`items` avec `actions` et `children`) et slot par entrée pour des actions personnalisées, comme le demande l'issue. | Prototype déjà validé et fidèle à la maquette ; thème, densité et états fournis par Vuetify, cohérent avec un DS construit sur Vuetify et avec la page Figma « Lists », qui renvoie à `VList` ; contournements écrits et testés une seule fois. | Dépend de détails internes de Vuetify (tableau des contournements) : à couvrir par des tests pour qu'une mise à jour qui les casse fasse échouer la CI ; coût de développement ; justification multi-produits à apporter. |
| **2b. Composant `Sy…` en HTML natif** | `nav > ul > li` sans `VList` (conception en fin d'étude). | Aucun contournement, indépendant des détails internes de Vuetify. | Tout le style est à refaire (survol, densité, thèmes) ; non prototypé ; même coût de maintenance que 2a sans l'avantage d'un prototype validé. |
| **3. Étendre un composant existant** | Ajouter actions et liens à `HeaderSubMenu` ou à `HeaderNavigationBar`. | Réutilisation du code. | Contextes différents (menu burger, barre horizontale) : élargit leur contrat pour un usage qui n'est pas le leur. |

**Recommandation :** option **2a**, à partir du prototype C, sous réserve des réponses aux questions ouvertes. Le prototype montre que la solution sur Vuetify fonctionne, mais aussi qu'aucun projet ne retrouverait seul les huit contournements : c'est ce qui écarte l'option 1. L'option 2b reste l'alternative si la dépendance aux détails internes de Vuetify est jugée trop risquée. Si le besoin reste propre au PA (question 8), l'option 1 est le minimum à livrer, en reprenant le prototype C tel quel.

## Exigences pour l'option 2 (2a et 2b)

- **Sémantique :** `nav` avec `aria-label`, liste (`ul`/`li`, ou `role="list"`/`listitem` posés par `VList` dans l'option 2a), lien réel par entrée, `aria-current="page"` sur l'entrée active. Pas de `role="menu"` : c'est une navigation, pas un menu d'application. Un seul nom pour la navigation : sur le `nav`, pas répété sur la liste racine.
- **Séparation des trois fonctions :** lien, actions et bouton d'ouverture sont des éléments frères ; aucun élément interactif imbriqué.
- **Sous-niveau :** motif « disclosure » de `HeaderSubMenu` : `aria-expanded`, `aria-controls`, intitulé qui reprend le nom de l'entrée (« Dossiers : afficher le sous-menu »). Affiché en panneau à droite, comme dans la maquette PA ; ouvert par le bouton (clic, Entrée, Espace), le survol n'étant qu'un complément ; le panneau reste ouvert quand le pointeur passe de l'entrée au panneau.
- **Actions :** `SyIconButton`, intitulé explicite et propre à l'entrée (« Créer un dossier », pas « Créer »). Si une action mène à une page, c'est un lien, pas un bouton. Jusqu'à 4 par entrée, comme dans le composant Figma.
- **Révélation des actions :** si elles restent masquées au repos (maquette PA), elles apparaissent au survol **et** au focus dans l'entrée (`:focus-within`), et restent visibles sur les appareils sans survol (`@media (hover: none)`). Masquage par opacité, jamais par `display: none` ni `visibility: hidden`, pour qu'elles restent atteignables à la tabulation.
- **Clavier :** tous les éléments atteignables à la tabulation, ordre lien → actions → ouverture ; Échap referme le sous-niveau et rend le focus au bouton d'ouverture. Référence : exemple *Disclosure Navigation Menu* de l'APG (https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/examples/disclosure-navigation/), dont les flèches, Début et Fin sont facultatives.
- **Focus visible :** état à ajouter dans Figma, absent des variantes actuelles.
- **Cible tactile :** au moins 24 × 24 px par bouton (WCAG 2.5.8) ; respecté par la maquette (28 et 24 px).
- **Responsive :** les panneaux en cascade ne tiennent pas en largeur réduite (au moins 900 px pour trois niveaux). Le prototype C ouvre le sous-niveau sous l'entrée en dessous de 960 px, sans défilement horizontal à 320 px (RGAA 10.11) ; l'affichage mobile reste à valider avec le design.
- **Libellés longs :** retour à la ligne, jamais de points de suspension (RGAA 10.4, 10.12).
- **Cible d'`aria-controls` toujours présente :** sous-niveaux masqués (`v-show`) plutôt que retirés de la page (`v-if`), avec fermeture en cascade quand un parent se ferme.
- **Échap :** ferme le panneau ouvert le plus profond, y compris ouvert au survol alors que le focus est ailleurs (RGAA 10.13). En accordéon, seulement quand le focus est dans la navigation : rien n'y est ouvert au survol, et Échap revient alors à l'élément qui a le focus.
- **Focus sorti de l'entrée :** un panneau superposé à la page se referme (APG, au titre de WCAG 1.4.13) ; un accordéon, qui ne recouvre rien, reste ouvert.
- **Icônes :** `SyIcon` (correction `vRgaaSvgFix`), jamais `VIcon` directement.
- **Contrat :** libellés dans `locales.ts`, surchargeables par prop ; composant exporté dans `src/components/index.ts` ; stories (cas standard, sans action, sans sous-niveau, slot d’actions ; la liste vide, qui ne rend rien, est documentée et testée sans story) ; tests unitaires, `*.a11y.spec.ts` et visuels.
- **Non-régression :** dans l'option 2a, chaque contournement est couvert par un test, pour qu'une mise à jour de Vuetify qui le casse fasse échouer la CI.
- **Éco-conception :** aucune nouvelle dépendance. Les sous-niveaux sont rendus dès le départ, masqués, pour que la cible d'`aria-controls` existe : coût négligeable pour quelques dizaines d'entrées.

## Conception recommandée : option 2a, à partir du prototype C

Passer du Playground à un composant du DS :

1. **Déplacer** `dev/Etudes/Traité/etude-vlist-2634/VListNavPanel.vue` vers `src/components/SyNavList/` (nom à définir), avec `types.ts`, l'export dans `src/components/index.ts`, la documentation `*.mdx` et les stories.
2. **Libellés** : passer les textes écrits en dur (« afficher / masquer le sous-menu », « Sous-menu … ») dans `locales.ts`, avec des fonctions à paramètre, surchargeables par la prop `locales`.
3. **Liens** : remplacer les ancres de démonstration par le motif de `FooterBar.vue:85-93` (`<component :is="item.href ? 'a' : 'RouterLink'">`), pour obtenir `aria-current="page"` sur la page active via `RouterLink`.
4. **Boutons** : essayer `SyIconButton` à la place de `VBtn` (nom accessible obligatoire). Il transmet bien `aria-expanded` et `aria-controls` (vérifié) ; reste à vérifier qu'on peut le ramener à 28 px (contournement 5).
5. **Slot d'actions** par entrée, comme le demande l'issue, en plus des actions déclarées en données.
6. **Tests** qui figent chaque contournement et chaque correction : cible d'`aria-controls` présente menu fermé, aucun `role="img"` sur les SVG, pile d'Échap, fermeture en cascade, focus rendu au chevron, absence de bouton dans un lien ; `*.a11y.spec.ts` fermé et ouvert ; tests visuels en largeur réduite et en grand écran.
7. **Story publiée** : relancer Tanaguru sur la story du composant, dans le deploy preview de la PR, pour confirmer le résultat obtenu en local sur le Playground.

## Implémentation : `SyNavList` (option 2a)

Le composant est dans `src/components/SyNavList/`, exporté dans la catégorie Navigation de `src/components/index.ts` avec ses types (`SyNavListItem`, `SyNavListAction`, `SyNavListLocales`, `SyNavListActionsVisibility`). Dans la documentation, il est classé dans la rubrique **Labs** (composants en cours de validation, API susceptible d'évoluer dans une version mineure), avec une page `Labs/Introduction` et un bandeau en tête de sa page. L'ajout est documenté dans `dev/ReleasesAlerts/v1.2.2.md`. Le prototype C reste dans `dev/Etudes/Traité/etude-vlist-2634/` comme référence de l'étude.

| Fichier | Rôle |
|---|---|
| `SyNavList.vue` | `<nav>` nommé (`label`, sinon `locales.navLabel`) ; ne rend rien si `items` est vide. Props `iconColor`, `width`, `actionsVisibility`, `flat`, `locales` ; événements `action` et `sub-level-change` ; slot `actions` (voir le contrat ci-dessous). |
| `SyNavListPanel.vue` | Un niveau, récursif : le prototype C, aux conventions du DS (interne, non exporté). |
| `escapeStack.ts` | Pile d'Échap partagée ; écouteur posé seulement tant qu'un sous-niveau est ouvert (rien côté serveur). |
| `flyoutPosition.ts` | Côté d'ouverture et remontée d'un sous-niveau ouvert à droite, selon la place dans la fenêtre et le sens de lecture (fonction pure, testée à part). |
| `types.ts`, `locales.ts` | Contrat et libellés ; `locales` accepte un objet partiel. |
| `SyNavList.stories.ts`, `SyNavList.mdx`, `accessibilite/Accessibility.mdx` | Stories de la plus simple à la plus complète, une option à la fois : `Default` (liens seuls), `WithIcons`, `WithActions`, `WithSubLevel`, `Complete`, `IconColor`, `CustomWidth` (300 px, largeur de la maquette), `RightEdge` (liste contre le bord droit : les sous-niveaux s'ouvrent à gauche ; dans la page Docs, rendue dans sa propre iframe d'au moins 960 px, voir « Documentation Storybook »), `ActiveItem` (l'entrée cliquée devient active : la story simule la navigation), `DisabledItem`, `ActionsAlways`, `SlotActions`. Une story `InHeaderBar` (sous-menu de l'entrée « Dossiers client » dans le slot `append` du `HeaderBar`) a existé, puis a été retirée. Pas de story vide : sans entrée, le composant ne rend rien ; ce cas est documenté dans `SyNavList.mdx` et testé dans `SyNavList.spec.ts`. |
| `tests/` | `SyNavList.spec.ts` (56 tests), `flyoutPosition.spec.ts` (7), `SyNavList.a11y.spec.ts` (2), `SyNavList.stories.spec.ts` (21), `SyNavList.visual.cy.ts` (24). |

**Contrat**

| | |
|---|---|
| `items` | `id`, `label`, et optionnellement `icon` (décorative), `href` ou `to`, `active` (page en cours pour un lien `href` ; un `RouterLink` la détecte seul), `disabled` (entrée indisponible), `actions` (jusqu'à 4), `children` (sous-niveau, récursif). |
| `label` | Nom accessible du `<nav>`. |
| `iconColor` | Couleur de toutes les icônes : entrée, actions, chevron (`primary` par défaut). |
| `width` | Largeur du premier niveau : nombre en pixels ou valeur CSS. Par défaut `fit-content` (suit le contenu) ; aussi réglable par la variable CSS `--sy-nav-list-width`. |
| `actionsVisibility` | `'hover'` (défaut, maquette PA) : actions au survol, au focus et sur tactile ; `'always'` : en permanence. |
| `flat` | Premier niveau sans ombre ni arrondi (barre latérale) ; les sous-niveaux ouverts à droite gardent leur ombre. |
| `locales` | Libellés surchargeables un par un. |
| `@action` | `(item, action)` au clic sur une action déclarée dans `items`. |
| `@sub-level-change` | `true` à l'ouverture du premier sous-niveau, `false` à la fermeture du dernier ou quand la liste est démontée avec un sous-niveau ouvert : permet à un menu qui contient la liste de laisser Échap fermer d'abord les sous-niveaux. |
| `#actions="{ item }"` | Remplace les actions de `items`, à tous les niveaux ; repli sur `items` si le slot ne rend rien pour une entrée. |

**Étapes de la conception recommandée :**

| # | Étape | Réalisé |
|---|---|---|
| 1 | Composant, types, export, doc, stories | Oui. |
| 2 | Libellés dans `locales.ts` | `navLabel`, `subMenuLabel`, `openSubMenu`, `closeSubMenu`, `actionLabel` (« Modifier (AME) »), surchargeables un par un. |
| 3 | Liens | `href` → `<a>`, `to` → `RouterLink` (`aria-current="page"` vérifié avec `createRouter`), ni l'un ni l'autre → libellé sans lien. Option `active` pour un lien `href`. |
| 4 | `SyIconButton` | Pour les actions et le chevron. Taille de 28 px : `width`/`height` transmis au `VBtn`, et pour les boutons du slot, une règle CSS avec `padding: 0 !important`, car le thème impose `.v-btn { padding: 0 var(--spacing-4) !important }`. |
| 5 | Slot `actions` | Reçoit l'entrée, à tous les niveaux. Pour une entrée où il ne rend rien, les actions déclarées dans `items` s'affichent (contenu de repli de Vue). |
| 6 | Tests des contournements | Oui ; voir ci-dessous. |
| 7 | Tanaguru sur la story publiée | **À faire** dans le deploy preview de la PR. |

**Évolutions après l'implémentation initiale**, à la demande de la revue de la PR :

- **Largeur :** le premier niveau suit son contenu par défaut (`fit-content`), ou la prop `width`. Les sous-niveaux ouverts à droite suivent leur propre contenu, 300 px au plus (largeur de la maquette ; au-delà, le libellé passe à la ligne). Le plafond est nécessaire : positionné à droite, un sous-niveau en `fit-content` serait limité à la largeur de la ligne parente.
- **Colonne du chevron :** dans un niveau qui contient un sous-niveau, les entrées sans sous-niveau réservent la place du chevron (espace décoratif, `aria-hidden`) : les chevrons restent à droite de tous les libellés, et les actions s'alignent en colonnes.
- **Espacements :** 8 px entre libellé, actions et chevron (`Gap/2` de la maquette, token `--spacing-2`) ; 4 px entre deux actions (`--spacing-1`). Sans eux, en `fit-content`, le libellé le plus long touchait ses actions.
- **Entrée active :** fond (`--v-activated-opacity`), texte en gras et couleur primaire ; l'entrée dont le sous-niveau contient l'entrée active a un libellé en gras, pour se repérer menu fermé (sélecteurs `:has()`).
- **Documentation Storybook :** une règle globale de `.storybook/storybook.css` (correctif des menus de `SySelect`) plaçait toutes les `v-list` des aperçus en position absolue et en largeur automatique : la liste se réduisait à son texte dans la page de doc. `SyNavList` en est exclue (`:not(.sy-nav-list-panel)`). La page Docs, réduite par le menu de Storybook, passe sous 960 px dès que la fenêtre fait moins d'environ 1260 px : la story `RightEdge` s'y ouvrait alors en accordéon, sans montrer la bascule à gauche. Elle y est rendue dans sa propre iframe (`docs.story.inline: false`), élargie à 960 px au moins par `storybook.css` ; le cadre défile horizontalement si la page est plus étroite, à partir de la droite (`direction: rtl`), là où se trouve la liste. Une story dans sa propre iframe d'une page Docs reçoit la classe `sb-docs-iframe` (décorateur de `preview.ts`) et un fond blanc, comme les exemples rendus dans la page ; seule, elle garde le fond gris de l'addon backgrounds. Rubrique Labs, carte dans la Vue d'ensemble (thèmes CNAM et AmeliPro) et icônes devant les rubriques du menu de Storybook.

**Revue UX du composant (02/11/2026)**, constats et suites données :

| # | Constat | Suite |
|---|---|---|
| 1 | **Mesuré :** un trajet en diagonale de « Droit de base » vers son sous-niveau, en passant sur « CMU-B », ouvrait le sous-niveau de « CMU-B » à la place. | **Corrigé.** Délais d'intention : ouverture au survol après 150 ms (un simple passage n'ouvre rien) ; un sous-niveau ouvert reste affiché 300 ms quand le pointeur traverse une autre entrée. Vérifié à la souris réelle : le sous-niveau reste ouvert pendant le trajet, et le pointeur atteint « Révision » (3ᵉ entrée) en traversant « CMU-C/AS ». |
| 2 | **Mesuré :** chevron de 28 × 28 px dans une ligne de 48 px ; juste autour, c'est le lien : un clic légèrement à côté changeait de page. | **Corrigé.** Zone cliquable étendue à 40 × 48 px par un pseudo-élément `::before` (Vuetify utilise `::after`), sans changer l'icône ni le focus. |
| 3 | Actions invisibles au repos. | Prop `actionsVisibility` (`'always'`) ; valeur par défaut inchangée (`'hover'`, maquette), à trancher (question 2). |
| 4 | Page en cours peu visible, aucune indication sur l'entrée parente. | **Corrigé** (voir « Entrée active »). |
| 5 | Sous 960 px, le sous-niveau recouvre les entrées suivantes. | **Corrigé : accordéon.** Le sous-niveau s'ouvre sous l'entrée, dans la liste, et pousse les entrées suivantes vers le bas. Texte décalé de 16 px par niveau, fonds et contour de focus jusqu'au bord de la liste, sans ombre ni arrondi ; chevron vers le bas, puis vers le haut une fois ouvert ; la ligne de l'entrée garde ses 48 px. Entrée ouverte : zone cliquable et contour de focus du lien limités à sa ligne, sans le sous-niveau (contour autour du libellé, sans les actions ni le chevron). Grand écran inchangé. Détails techniques ci-dessous. À valider avec le design (question 5). |
| 6 | Intitulé des actions visible au seul survol (`title`). | **Abandonné.** Une infobulle `VTooltip` au survol et au focus a été essayée : au premier plan (`z-index` 2000), mais semi-transparente (style commun du DS, `_tooltips.scss`) et placée au-dessus du bouton, elle laissait transparaître le libellé de l'entrée précédente et semblait passer sous le menu ; aucun placement ne l'évite (à droite, elle recouvre le chevron et le sous-niveau ouvert). Les actions gardent l'infobulle native, comme tous les `SyIconButton` du DS. À traiter dans `SyIconButton` si besoin. |
| 7 | Aspect de carte flottante, peu adapté à une barre latérale. | Prop `flat`. |
| 8 | Largeur variable d'une page à l'autre (`fit-content`). | La documentation recommande de fixer `width` pour une navigation persistante. |
| 9 | Pas d'état désactivé ni de chargement. | **Désactivé : ajouté** (option `disabled` d'une entrée, story `DisabledItem`) : libellé atténué (`--v-disabled-opacity`), sans fond au survol ; ni lien, ni actions, ni ouverture du sous-niveau (clic, survol, clavier) ; lien sans `href` avec `role="link"` et `aria-disabled="true"`, annoncé comme lien indisponible et hors de l'ordre de tabulation ; chevron affiché mais désactivé, pour signaler qu'un sous-niveau existe. **Chargement : non traité**, le composant ne fait aucun traitement asynchrone (les entrées sont fournies par le projet). À valider avec le design (question 6). |
| 10 | Flèches non documentées, valeurs en dur. | Flèches documentées dans la page d'accessibilité ; espacements sur `--spacing-*`. 28 px, 300 px et 960 px n'ont pas de token, et une variable CSS ne peut pas servir dans une media query ; le survol à 8 % reste celui de la maquette (`--v-hover-opacity` vaut 4 %). |

**Fermeture et position des sous-niveaux ouverts à droite**, après une relecture des cas limites (02/11/2026) :

- **Clic en dehors :** un sous-niveau se fermait seulement quand le focus quittait son entrée (`focusout`). Safari et Firefox sur macOS ne donnent pas le focus à un bouton cliqué : un clic ailleurs dans la page ne le refermait pas. Il se referme désormais au clic ou au toucher hors de l'entrée ouverte (écouteur `pointerdown` posé seulement tant qu'un sous-niveau est ouvert). La directive `clickOutside` du DS n'est pas utilisable depuis un composant : elle s'enregistre sur une application Vue créée à part.
- **Lien suivi depuis un sous-niveau :** avec un routeur, la page change sans recharger et le focus reste sur le lien : le sous-niveau restait ouvert par-dessus la nouvelle page. Suivre un lien (souris ou Entrée) referme tous les niveaux ; le focus, s'il était dans le sous-niveau, revient au chevron du premier niveau. Un clic avec Ctrl ou Cmd (nouvel onglet) ne ferme rien.
- **Accordéon exclu :** sous 960 px, ces deux fermetures ne s'appliquent pas. Rien n'y recouvre la page, un sous-niveau ouvert sert de repère, et toucher l'écran pour faire défiler la page déclencherait la fermeture.
- **Bords de la fenêtre (RGAA 10.11) :** un sous-niveau s'ouvrait toujours à droite. Une liste collée au bord droit, ou trois niveaux dans une fenêtre de 960 à 1100 px, provoquaient un défilement horizontal. Il s'ouvre désormais à gauche quand la place manque à droite et qu'il y en a davantage à gauche ; la cascade garde ensuite ce côté tant qu'elle y tient, et le chevron pointe vers le côté d'ouverture. Un sous-niveau qui dépasserait le bas de la fenêtre remonte (marge de 8 px), sans en dépasser le haut. Pas de hauteur maximale avec défilement : elle couperait les sous-niveaux imbriqués, comme le débordement de `.v-list`.
- **RTL :** `left: 100%` remplacé par la propriété logique `inset-inline-start` ; en RTL, le sous-niveau s'ouvre à gauche et le chevron pointe vers la gauche.
- **Mise en œuvre :** mesure après l'affichage par `v-show` (`nextTick` ; mesuré plus tôt, le sous-niveau avait une largeur nulle et ne basculait jamais). Recalcul quand le niveau parent remonte : quand deux ouvertures s'enchaînent dans la même tâche, le sous-niveau imbriqué était mesuré avant que son parent remonte et gardait une remontée périmée (28 px de trop, trouvé par le test Cypress). La remontée passe par une variable CSS posée sur chaque sous-niveau : héritée, elle décalait aussi les sous-niveaux imbriqués.
- **Redimensionnement et zoom :** la position était calculée à l'ouverture seulement. Zoomer à 200 ou 400 % redimensionne la fenêtre pour la page : un sous-niveau ouvert pouvait alors sortir de l'écran (RGAA 10.4, 10.11). Elle est recalculée au redimensionnement, une fois par image au plus (`requestAnimationFrame`), avec un écouteur posé seulement tant qu'un sous-niveau est ouvert. Un sous-niveau imbriqué se recalcule aussi quand le côté d'ouverture de son parent change. Mesuré dans Chrome (story `Complete`, liste à 716 px du bord gauche, deux niveaux ouverts) : à 1400 px, sous-niveaux à droite ; réduite à 1100 px, ils passent à gauche, restent ouverts, sans défilement horizontal.
- **Pas au défilement :** attaché à sa ligne, le sous-niveau défile avec elle ; le replacer pendant le défilement le ferait sauter sous le pointeur. Écarté aussi : passer par `VMenu` de Vuetify, qui repositionne seul, mais sort le sous-niveau de la ligne (teleport) et casserait l'accordéon, la zone de survol en diagonale et l'ordre de tabulation.
- **Liste remplacée :** rien ne surveillait `items`. Si le projet remplaçait la liste (droits rechargés, liste filtrée) et que l'entrée ouverte n'y était plus, le panneau la croyait toujours ouverte : `sub-level-change` restait à `true`, le panneau restait dans la pile d'Échap avec ses écouteurs, et l'entrée remise dans la liste réapparaissait ouverte. Chaque niveau ferme désormais le sous-niveau d'une entrée qui n'existe plus, n'a plus de sous-niveau ou est désactivée.
- **Liste démontée sous-niveau ouvert** (relevé en review) : le panneau nettoyait ses écouteurs sans émettre `sub-level-change` à `false`. Dans la story `InHeaderBar` (retirée depuis), fermer le sous-menu par son bouton, sous-niveau ouvert, laissait l'état à `true` : une fois le sous-menu rouvert, Échap ne le fermait plus. Le panneau émet désormais `false` à son démontage si un sous-niveau est ouvert. Test de régression unitaire, sur une liste démontée par son parent.
- **Focus sorti de l'entrée en accordéon** (relevé en review) : le `focusout` refermait le sous-niveau dans les deux affichages, alors que le clic en dehors ne ferme pas l'accordéon. Choix retenu : le focus qui quitte l'entrée ne referme que le sous-niveau ouvert à droite, superposé à la page. C'est le cas que vise l'APG (*Disclosure Navigation Menu*, au titre de WCAG 1.4.13) ; l'accordéon ne recouvre rien, et le refermer ferait remonter les entrées suivantes, où va le focus. Conséquence : un accordéon peut rester ouvert le focus ailleurs dans la page. La pile d'Échap, qui écoute tout le document, aurait alors pris l'Échap d'un champ ou d'un dialogue (c'était déjà le cas après un clic en dehors) : en accordéon, Échap n'agit plus que si le focus est dans la navigation. Les deux comportements sont figés par des tests, dans chaque affichage.
- **Modèle clavier comparé à l'APG** (question posée en review) : `SyNavList` suit l'exemple *Disclosure Navigation Menu*, pas le motif *menu* (c'est une navigation). Touches obligatoires : tabulation entre liens et boutons, Entrée/Espace sur le bouton, Échap qui ferme et rend le focus au bouton : toutes présentes. Touches facultatives : Haut, Bas, Début, Fin déplacent le focus au sein d'un niveau (comportement de `VList`) ; Droite et Gauche ne sont pas gérées. L'APG précise que ces touches servent surtout hors lecteur d'écran, qui les intercepte souvent en mode lecture. Écart avec l'exemple : il ne referme le sous-menu que quand le focus quitte toute la navigation, `SyNavList` dès qu'il quitte l'entrée ouverte ; dans les deux cas, ouvrir une autre entrée referme la précédente. Documenté dans la page d'accessibilité.
- **Navigation sans clic dans la liste :** après un retour arrière ou un `router.push`, un sous-niveau ouvert le reste, car le composant ne suit pas la route. Non traité dans le composant : écouter `popstate` ne couvrirait pas `router.push`, et vue-router est facultatif. Documenté dans `SyNavList.mdx` avec la solution côté projet : `:key="route.path"` recrée la liste à chaque changement de page ; l'application place ensuite le focus, comme pour tout changement de page.
- **Contraste élevé (Windows) :** **mesuré** en simulation dans Chrome (`forced-colors: active`) : le navigateur retirait ombres et fonds. Les sous-niveaux n'avaient ni bordure ni ombre et flottaient sur la page, l'entrée ouverte n'était plus signalée, l'entrée active n'était distinguée que par le gras, et l'entrée désactivée s'affichait dans une couleur arbitraire. Un bloc `@media (forced-colors: active)` les remplace par des contours en couleurs système, sans rien changer à la mise en page : liste et sous-niveaux (1 px, `CanvasText`), entrée ouverte (2 px, `Highlight`), entrée survolée (pointillés) ; page en cours soulignée en plus du gras ; entrée désactivée en `GrayText`. Les couleurs dépendent du thème de contraste choisi sous Windows : à vérifier sur un vrai poste.
- **Identifiants :** l'`id` d'une entrée sert de clé de rendu et relie le chevron à son sous-niveau (`aria-controls`) ; deux entrées d'un même niveau avec le même `id` partageraient leur état ouvert et leur sous-niveau. Non vérifié par le composant ; documenté dans `types.ts` et `SyNavList.mdx` (unique dans son niveau, et pour une action, unique parmi les actions de son entrée).

**Accordéon sous 960 px : mise en œuvre.**

- Sous 960 px, la zone de droite de la ligne (`.v-list-item__append`) passe en `display: contents` : les actions et le chevron restent dans leur colonne, et le sous-niveau occupe une deuxième rangée de la grille de la ligne, sur toute sa largeur.
- L'ombre `elevation-2` de Vuetify est en `!important` dans une couche CSS : une feuille de style du composant ne peut pas la retirer. Le panneau suit donc la largeur de la fenêtre par `matchMedia` (écouteur posé au montage, retiré au démontage ; valeur mobile côté serveur) et ne pose l'ombre que sur les sous-niveaux ouverts à droite.
- Au-dessus de 960 px, le sous-niveau revient en position absolue, et son placement dans la grille est réinitialisé (`grid-row: auto`). **Défaut trouvé et corrigé :** sans cette réinitialisation, Chrome appliquait le placement en deuxième rangée au sous-niveau positionné à droite, car son bloc conteneur est la ligne, une grille. Le sous-niveau partait alors du bas de la ligne parente, 44 px trop bas. Signalé à la relecture du rendu ; couvert par un test Cypress.

**Intégration au menu burger du `HeaderBar` (slot `menu`) : essayée, abandonnée.** Trois obstacles mesurés : le panneau du menu (350 px, `overflow: hidden auto`) coupe les sous-niveaux ouverts à droite ; le menu se ferme au relâchement d'Échap (`keyup`), donc le même appui fermait le sous-niveau et tout le menu ; le conteneur `role="menu"` du menu burger contient un bouton et une `nav`, ce que axe signale (`aria-required-children`), y compris sur ses propres stories, sans `SyNavList`. Ce dernier point mérite une issue à part.

**Défaut du prototype C trouvé et corrigé.** À la souris sur grand écran, le survol de l'entrée ouvrait le sous-niveau, puis le clic sur le chevron le refermait aussitôt : `toggle` basculait l'état ouvert par le survol. Trouvé par le test Cypress, absent des mesures du prototype, qui cliquaient par script sans survol. Désormais, un clic sur un sous-niveau ouvert au survol le garde ouvert, et seul un sous-niveau ouvert au survol se referme à la sortie du pointeur. Le prototype de `dev/Etudes/` garde ce défaut.

**Tests qui figent les contournements et les corrections**, vérifiés en retirant chaque correction une à une (le test concerné échoue, puis la correction est remise) :

| Correction retirée | Tests en échec |
|---|---|
| `v-show` remplacé par `v-if` (C1) | 6 tests, dont « cible de aria-controls présente, sous-niveau fermé » |
| `SyIcon` remplacé par `VIcon` (C2) | « aucune icône avec role="img" » |
| Pile d'Échap (C3) | « Échap ferme le niveau le plus profond, focus ailleurs » et « fermeture en cascade » |
| Fermeture en cascade (`active`) | « referme les sous-niveaux d'une entrée qui se ferme » |
| `tabindex="-1"` (contournement 3) | « listes retirées de l'ordre de tabulation » |
| `.stop` sur les flèches (contournement 4) | « flèches d'un sous-niveau non transmises à la liste parente » |
| Clic après survol | « garde ouvert au clic un sous-niveau ouvert au survol » |
| Délais d'intention du survol (revue UX, point 1) | « ouvre le sous-niveau après un court délai » et « garde le sous-niveau ouvert quand le pointeur le rejoint en diagonale » |
| Zone cliquable du chevron (revue UX, point 2) | Cypress « extends the chevron click area to the full row height » |
| Accordéon sous 960 px (revue UX, point 5) | Cypress « opens sub-levels as an accordion on a narrow screen, pushing the next entries down » |
| Réinitialisation du placement en grille au-dessus de 960 px | Cypress « aligns the first entry of each sub-level with its parent row » (68 px au lieu de 24) |
| Écouteur de clic hors de l'entrée ouverte | « referme les sous-niveaux au clic hors de la liste, même sans focus sur le chevron (Safari) » |
| Fermeture au clic sur un lien d'un sous-niveau | « referme tous les sous-niveaux quand on suit un lien d'un sous-niveau, et rend le focus au premier chevron » |
| Fermetures limitées aux sous-niveaux ouverts à droite | « garde l'accordéon ouvert au toucher de la page et au clic sur un lien, sous 960 px » |
| Ouverture à gauche | Cypress « opens sub-levels on the left when the list touches the right edge » |
| Remontée, variable posée sur chaque sous-niveau, recalcul quand le parent remonte | Cypress « moves a sub-level up so that it stays above the bottom of the window » (chacune des trois retirée à tour de rôle) |
| `inset-inline-start` | Cypress « opens sub-levels on the left in a right-to-left page » |
| Écouteur de redimensionnement | Cypress « repositions open sub-levels when the window shrinks » |
| Fermeture d'une entrée retirée, désactivée ou sans sous-niveau dans `items` | « ferme le sous-niveau d'une entrée retirée de items » et « ferme le sous-niveau d'une entrée devenue désactivée, ou sans sous-niveau » |
| Émission de `sub-level-change` au démontage (review) | « émet sub-level-change à false quand la liste est démontée avec un sous-niveau ouvert » |
| `focusout` sans effet en accordéon (review) | « garde l'accordéon ouvert quand le focus quitte son entrée, sous 960 px » ; le cas inverse est figé par « referme le sous-niveau ouvert à droite quand le focus quitte son entrée » |
| Échap limité à la navigation en accordéon (review) | « en accordéon, ne ferme le sous-niveau à Échap que si le focus est dans la navigation, sous 960 px » |
| Bloc `forced-colors` | Cypress « outlines the list, the sub-levels and the open entry, underlines the current page and greys out a disabled entry » (mode activé par le protocole de débogage d'Electron) |

Les contournements de style (débordement, panneau dans `append`, boutons de 28 px, retour à la ligne) et les règles de largeur ne sont pas mesurables dans happy-dom : ils sont couverts par les assertions de `SyNavList.visual.cy.ts` (sous-niveau à droite et non recouvert, boutons de 28 × 28 px et icônes de 16 px, libellé long sur plusieurs lignes, aucun défilement horizontal à 320 px, largeurs `fit-content`, fixe et `auto`, sous-niveau plafonné à 300 px, espacements, colonne du chevron, entrée active et parent en gras, accordéon, entrée désactivée atténuée, alignement des sous-niveaux sur leur ligne parente).

**Mesures dans Chrome sur les stories (Storybook local, 30/10 et 02/11/2026) :**

| Mesure | Résultat |
|---|---|
| axe (WCAG 2.0 à 2.2 A/AA + bonnes pratiques) : toutes les stories, sous-niveaux ouverts, à 1280 et 320 px, thèmes CNAM et AmeliPro | 0 violation |
| Cibles d'`aria-controls`, menu fermé | toutes présentes |
| SVG | tous `aria-hidden="true"`, aucun `role="img"` |
| Boutons d'action (données et slot) et chevron | 28 × 28 px ; icônes d'action de 16 px, chevron de 24 px ; zone cliquable du chevron de 40 × 48 px |
| Ordre de tabulation | lien → actions (opacité 1 au focus) → chevron, entrée par entrée ; pas de piège |
| Focus du lien | contour de 2 px sur toute la ligne, à l'intérieur (décalage -3 px), comme les items de `SyBtnMenu` |
| Échap, deux niveaux ouverts, focus ailleurs | 1er appui : niveau le plus profond fermé ; 2e : parent fermé |
| Survol en diagonale vers un sous-niveau | sous-niveau conservé pendant la traversée d'une autre entrée |
| 320 px, trois niveaux ouverts | sans défilement horizontal |
| 360 px, sous-niveau ouvert en accordéon (`Complete`) | « CMU-B » poussé sous le sous-niveau (de 88 à 176 px) ; zone du lien parent de 44 px de haut pour une ligne de 136 px |
| 1280 px, deux niveaux ouverts (`Complete`) | premier élément de chaque sous-niveau aligné sur sa ligne parente (24 px) |
| Entrée désactivée (`DisabledItem`) | sautée par la tabulation ; axe : 0 violation à 360 et 1280 px |
| Clic en dehors, sous-niveaux ouverts sans focus sur le chevron (cas Safari) | tous refermés ; clic dans un sous-niveau hors lien : rien ne change |
| Clic sur « Pièces justificatives » (souris), puis Entrée sur ce lien | tous les niveaux refermés ; au clavier, focus rendu au chevron « Droit de base » |
| 1280 px, liste collée au bord droit, deux niveaux ouverts | sous-niveaux à gauche (cascade vers la gauche), chevrons vers la gauche, sans défilement horizontal (1280/1280) |
| `RightEdge` dans la page Docs, fenêtres de 1440, 1200 et 400 px | iframe de 998, 960 et 960 px : sous-niveaux à gauche dans les trois cas ; liste visible au chargement (défilement calé à droite) ; fond blanc dans la page Docs, gris pour la story seule |
| Fenêtre de 280 px de haut, liste en bas de page | sous-niveaux remontés jusqu'à 272 px (marge de 8 px), imbriqué aligné sur sa ligne (208 px) |
| Contraste élevé simulé (`Complete`, `ActiveItem`, `DisabledItem`) | liste et sous-niveau délimités, entrée ouverte encadrée, page en cours soulignée, entrée désactivée en `GrayText` ; mode normal inchangé |
| Libellé long + espacement du texte augmenté | aucun libellé tronqué |
| Entrée active (`ActiveItem`) | suit les clics ; fond, gras et couleur primaire ; parent en gras |
| Console | aucune erreur ni avertissement |

**Reste à faire avant fusion :** Tanaguru sur le deploy preview ; baselines visuelles générées par la CI (non commitées depuis macOS) ; restitution avec un lecteur d'écran ; contraste élevé sur un vrai poste Windows ; réponses de la PO et du design aux questions ouvertes, en particulier l'accordéon mobile (question 5), l'état désactivé (question 6) et la visibilité des actions (question 2) ; critères de sortie des Labs à fixer par l'équipe.

## Alternative : option 2b, composant en HTML natif

Conception sans `VList`, à retenir si la dépendance aux détails internes de Vuetify (contournements du prototype C) est jugée trop risquée. Elle n'est ni implémentée ni testée, en dehors du point vérifié ci-dessous.

**Principe :** HTML natif (`nav > ul > li`) et composants du Design System. Elle évite par construction les comportements de `VList` à contourner (débordement coupé, arrêt de tabulation, gestion des flèches) ; en contrepartie, tout le style est à écrire.

### Briques réutilisées

| Besoin | Brique | Raison |
|---|---|---|
| Icône de l'entrée | `SyIcon` avec `decorative` | Masquée aux technologies d'assistance : le libellé suffit. |
| Actions | `SyIconButton` | `label` est obligatoire et sert d'`aria-label` et de `title` : aucun bouton sans nom accessible. |
| Bouton d'ouverture | `SyIconButton` + `aria-expanded` et `aria-controls` en attributs | Vérifié : les attributs non déclarés sont transmis au `<button>`, l'élément racine du composant est le `<button>` (le focus peut lui être rendu), et le clic émet une seule fois `click-icon-button`. |
| Lien de l'entrée | Motif de `FooterBar.vue:85-93` : `<component :is="item.href ? 'a' : 'RouterLink'">`, en ne liant que `href` ou `to` | Pas de dépendance à `vue-router` (absent des `peerDependencies`). `RouterLink` pose `aria-current="page"` sur la page active. |
| Ouverture du sous-niveau | Comportement de `HeaderSubMenu` (`aria-expanded`, `aria-controls`, Échap qui referme et rend le focus) | `HeaderSubMenu` n'est pas réutilisable tel quel : il lève une erreur hors de `HeaderBurgerMenu` (`inject` de `registerSubMenu`). Sa logique est extraite dans un composable générique `useDisclosure` (modèle du `CLAUDE.md`, §6). |
| Libellés | `locales.ts` avec fonctions à paramètre, surchargeable par la prop `locales` | Convention du dépôt ; intitulés propres à chaque entrée. |

### Fichiers

```
src/components/SyNavList/
├── SyNavList.vue          # <nav> + liste racine
├── SyNavListItem.vue      # une entrée, récursive pour les sous-niveaux
├── types.ts
├── locales.ts
├── SyNavList.stories.ts / SyNavList.mdx
└── tests/                 # spec, a11y, visual
src/composables/useDisclosure.ts   # extrait de HeaderSubMenu, exporté via src/composables/index.ts
```

### Esquisse

```ts
// types.ts
import type { RouteLocationRaw } from 'vue-router'
import type { IconValue } from 'vuetify/lib/composables/icons.mjs'

export interface SyNavListAction {
	id: string
	icon: IconValue
	label: string // intitulé complet : « Créer un dossier », pas « Créer »
}

export interface SyNavListItem {
	id: string
	label: string
	icon?: IconValue
	to?: RouteLocationRaw
	href?: string
	actions?: SyNavListAction[]
	children?: SyNavListItem[]
}
```

```ts
// locales.ts
export const locales = {
	navLabel: 'Navigation secondaire',
	openSubMenu: (label: string): string => `${label} : afficher le sous-menu`,
	closeSubMenu: (label: string): string => `${label} : masquer le sous-menu`,
}
```

```vue
<!-- SyNavListItem.vue -->
<script setup lang="ts">
	import { ref, useId } from 'vue'
	import { mdiChevronDown, mdiChevronUp } from '@mdi/js'
	import SyIcon from '@/components/Customs/SyIcon/SyIcon.vue'
	import SyIconButton from '@/components/Customs/SyIconButton/SyIconButton.vue'
	import { useDisclosure } from '@/composables/useDisclosure'
	import { locales as defaultLocales } from './locales'
	import type { SyNavListAction, SyNavListItem as Item } from './types'

	const props = withDefaults(defineProps<{
		item: Item
		locales?: typeof defaultLocales
	}>(), {
		locales: () => defaultLocales,
	})

	const emit = defineEmits<{ action: [item: Item, action: SyNavListAction] }>()

	const subListId = useId()
	const { isOpen, toggle, close } = useDisclosure()
	const toggleBtn = ref<InstanceType<typeof SyIconButton> | null>(null)

	function onEscape(): void {
		close()
		toggleBtn.value?.$el.focus()
	}
</script>

<template>
	<li class="sy-nav-list-item">
		<div class="sy-nav-list-item__row">
			<component
				:is="props.item.href ? 'a' : 'RouterLink'"
				v-bind="props.item.href ? { href: props.item.href } : { to: props.item.to }"
				class="sy-nav-list-item__link"
			>
				<SyIcon
					v-if="props.item.icon"
					:icon="props.item.icon"
					decorative
				/>
				{{ props.item.label }}
			</component>

			<!-- Slot demandé par l'issue ; actions déclarées en données par défaut -->
			<slot
				name="actions"
				:item="props.item"
			>
				<SyIconButton
					v-for="action in props.item.actions"
					:key="action.id"
					:icon="action.icon"
					:label="action.label"
					size="small"
					@click-icon-button="emit('action', props.item, action)"
				/>
			</slot>

			<SyIconButton
				v-if="props.item.children?.length"
				ref="toggleBtn"
				:icon="isOpen ? mdiChevronUp : mdiChevronDown"
				:label="isOpen ? props.locales.closeSubMenu(props.item.label) : props.locales.openSubMenu(props.item.label)"
				:aria-expanded="isOpen ? 'true' : 'false'"
				:aria-controls="subListId"
				size="small"
				@click-icon-button="toggle"
			/>
		</div>

		<ul
			v-if="props.item.children?.length"
			v-show="isOpen"
			:id="subListId"
			class="sy-nav-list-item__children"
			@keyup.esc.stop="onEscape"
		>
			<SyNavListItem
				v-for="child in props.item.children"
				:key="child.id"
				:item="child"
				:locales="props.locales"
				@action="(i, a) => emit('action', i, a)"
			/>
		</ul>
	</li>
</template>
```

```vue
<!-- SyNavList.vue (template) -->
<template>
	<nav :aria-label="props.label ?? props.locales.navLabel">
		<ul class="sy-nav-list">
			<SyNavListItem
				v-for="item in props.items"
				:key="item.id"
				:item="item"
				:locales="props.locales"
				@action="(i, a) => emit('action', i, a)"
			>
				<template
					v-if="$slots.actions"
					#actions="slotProps"
				>
					<slot
						name="actions"
						v-bind="slotProps"
					/>
				</template>
			</SyNavListItem>
		</ul>
	</nav>
</template>
```

Usage côté produit :

```vue
<SyNavList :items="menu" @action="onAction" />
```

### Ce que la conception règle par rapport à la structure A

- **Pas d'imbrication :** lien, actions et bouton d'ouverture sont frères. Un clic sur une action ne suit plus le lien et n'ouvre plus le sous-niveau (A1, A2).
- **État restitué :** `aria-expanded` et `aria-controls` toujours présents ; l'intitulé du bouton reprend le nom de l'entrée et reste unique dans la page (A3).
- **Sémantique :** `nav > ul > li`, sans `role="list"` sur un `div` ni `aria-selected` (A4). Page active signalée par `aria-current`, posé par `RouterLink`.
- **Clavier :** ordre de tabulation identique à l'ordre visuel (lien, actions, ouverture) ; Échap referme le sous-niveau. Pas de navigation aux flèches imposée comme dans `VList` : ce n'est pas attendu dans une navigation.
- **SSR :** aucun accès à `window` ; l'état actif vient de `RouterLink`, contrairement à `HorizontalNavbar.vue`, qui lit `window.location`.

### Points à valider

1. **`useDisclosure` est un nouveau composable.** Une fois extrait, `HeaderSubMenu` pourrait l'utiliser, mais c'est une refonte distincte.
2. **Si une action mène à une page** (question ouverte 3), elle doit être un lien et non un `SyIconButton` : le type `SyNavListAction` devra alors accepter `to` ou `href`.
3. **Styles :** SCSS scopé avec les variables `--v-theme-*`, à partir des valeurs relevées dans la maquette PA (entrée 48 px, marge 12 px, survol primaire à 8 %, boutons 28 px avec icône 16 px). La correspondance entre ces 28 px et les tailles de `SyIconButton` reste à vérifier.
4. **Panneau latéral :** l'esquisse affiche le sous-niveau sous l'entrée ; la maquette PA l'ouvre en panneau à droite. Le balisage (bouton + `ul` contrôlée par `aria-controls`) ne change pas, seul le positionnement change. Un positionnement CSS dans le `li` garde l'ordre de tabulation naturel, mais le panneau peut être rogné par un conteneur en `overflow: hidden` (tiroir de navigation). Un `VMenu`, comme dans `SyBtnMenu`, évite le rognage mais déplace le panneau en fin de document : il faut alors gérer le focus à l'ouverture et au retour.
5. **Profondeur :** au moins trois niveaux dans la maquette PA ; la récursivité de l'esquisse convient, une limite éventuelle reste à fixer.

## Questions ouvertes

**Tranchées par les maquettes :**

- **Sous-niveau :** panneau qui s'ouvre à droite, pas de dépliage dans la liste.
- **Nombre d'actions :** jusqu'à 4 par entrée dans le composant Figma, 1 ou 2 dans les exemples.
- **Profondeur :** au moins trois niveaux.

**À trancher avec la PO et l'équipe design avant le développement :**

1. **Ouverture du sous-niveau :** au survol, au clic, ou les deux ? Le clic (et le clavier) est obligatoire ; le survol ne peut être qu'un complément. `SyNavList` ouvre au clic partout, et aussi au survol sur grand écran, avec des délais d'intention (150 ms à l'ouverture, 300 ms pour changer de sous-niveau).
2. **Actions masquées au repos :** est-ce voulu ? Si oui, valider leur affichage au focus et leur affichage permanent sur tactile. Sinon, les afficher en permanence. `SyNavList` propose les deux (`actionsVisibility`), masquées par défaut comme la maquette : reste à fixer la valeur par défaut.
3. **Nature des actions :** l'icône « modifier » et l'engrenage déclenchent-ils un traitement (bouton) ou mènent-ils à une page (lien) ? Quels intitulés pour les lecteurs d'écran ?
4. **Entrée parente sans page :** une entrée qui a un sous-niveau mène-t-elle aussi à une page ? Sinon, son libellé devient le bouton d'ouverture.
5. **Affichage mobile :** les panneaux en cascade ne tiennent pas en largeur réduite. Le prototype C ouvrait le sous-niveau sous l'entrée en le superposant aux entrées suivantes. `SyNavList` l'ouvre en accordéon : il pousse les entrées suivantes vers le bas, avec un décalage de 16 px par niveau. Il reste ouvert, comme repère, au clic en dehors et quand le focus quitte l'entrée (choix fait en review, voir « Focus sorti de l'entrée en accordéon »). Ce choix convient-il, ou faut-il naviguer par écrans successifs ?
6. **États manquants dans Figma :** focus (obligatoire), désactivé, entrée active (la variante `Selected` peut-elle porter la page courante ?). `SyNavList` implémente le focus (comme `SyBtnMenu`) et l'entrée active (fond, gras, couleur primaire, parent en gras), ainsi que l'état désactivé (libellé atténué, chevron désactivé), à faire valider par le design.
7. **Documentation Synapse :** l'anatomie de la page « Lists » doit-elle intégrer le slot d'actions, déjà présent mais masqué dans `List-element` ?
8. **Multi-produits :** le critère « intérêt d'usage pour plusieurs produits » n'est pas coché dans l'issue. La page Synapse « Lists » couvre les thèmes CNAM, PA et amelipro, mais le slot d'actions n'apparaît que dans le composant de test du PA (`List-element [TEST]`). D'autres produits ont-ils ce besoin ? La réponse conditionne le choix entre les options 1 et 2a.
9. **Infobulles du DS :** leur fond semi-transparent (`_tooltips.scss`) laisse transparaître le texte qu'elles recouvrent ; dans un menu dense, elles semblent passer dessous. À revoir globalement, pas pour `SyNavList` seul.
10. **Sortie des Labs :** quels critères (validation design, usage en projet, Tanaguru, restitution vocale) pour que `SyNavList` rejoigne la rubrique Composants ?

## Vérifications effectuées

- [x] Code source de Vuetify 3.12.2 (`VList`, `VListItem`, `VListGroup`) : rôles, rendu en `<a>`, slot `append` dans le lien, props transmises à l'activateur du groupe.
- [x] Rendu réel des structures A et B (jsdom) et analyse axe : A, 2 violations ; B, aucune.
- [x] Clic sur une action dans la structure A : action déclenchée, sous-niveau ouvert, clic transmis au lien sans `preventDefault`.
- [x] Recensement des composants du Design System qui gèrent une navigation ou des sous-niveaux.
- [x] Maquettes Figma (lecture via le connecteur Figma) : captures des deux nœuds et de l'en-tête de la page Synapse, structure des calques (`List-element`, `List-element [TEST]`, cadre `SLOT ACTION`), variables appliquées à une entrée au survol.
- [x] `SyIconButton` (test temporaire, jsdom) : `aria-expanded` et `aria-controls` passés en attributs sont rendus sur le `<button>`, avec `aria-label` et `title` issus de `label` ; l'élément racine est le `<button>` ; un clic émet une fois `click-icon-button`.
- [x] Prototype C (`dev/Etudes/Traité/etude-vlist-2634/`, testé via le Playground) : ESLint et `vue-tsc` sans erreur, vérifiés aussi après le déplacement ; comportement testé dans jsdom (test temporaire, supprimé) et dans Chrome headless piloté au clavier et à la souris (survol, tabulation, Entrée, flèches, Échap), à 1200 et 320 px ; axe-core 4.14 injecté dans la page ; mesures des critères C1 à C5 avant et après correction ; captures comparées à la maquette PA.
- [x] Tanaguru : 0 erreur, testé en local sur le Playground (30/10/2026), après les corrections C1 à C5. À relancer sur la story du composant, dans le deploy preview de la PR.
- [x] `SyNavList` (option 2a) : 86 tests unitaires, axe et stories ; 24 tests Cypress passés en local (captures supprimées, baselines à produire par la CI) ; mesures dans Chrome sur les stories, au clavier et à la souris réelle ; `pnpm build`, ESLint, Stylelint et `vue-tsc` sans erreur. Détail dans « Implémentation ».
- [ ] Tanaguru sur la story `SyNavList`, dans le deploy preview de la PR.
- [ ] Esquisse de l'option 2b (`SyNavList` en HTML natif) : ni implémentée, ni compilée, ni testée.
- [ ] Restitution par un lecteur d'écran réel (NVDA, VoiceOver) : non faite, ni pour les constats A1 et A3 (HTML rendu et axe), ni pour le prototype C.
