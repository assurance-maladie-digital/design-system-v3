# Transverse — versions minimales de navigateur relevées (changement cassant)

La montée de Vite (5 → 8) change la cible de build par défaut appliquée au paquet publié : `build.target` n'est pas figé dans la configuration de la librairie, donc chaque version de Vite applique sa propre valeur par défaut.

| Navigateur | Avant (Vite 5/6) | Désormais (Vite 8) |
|---|---|---|
| Chrome | 87 | 111 |
| Edge | 88 | 111 |
| Firefox | 78 | 114 |
| Safari | 14 | 16.4 |

Concrètement, dans le CSS publié (`synapse.css`) : les media queries qui étaient écrites `(min-width:600px)` sont désormais en syntaxe de range `(width>=600px)`, reconnue seulement à partir de Safari 16.4, Chrome 104 et Firefox 63. Sur un navigateur plus ancien, ces règles sont ignorées et **tout le responsive du design system disparaît**, sans erreur visible. Dans le JS publié, les opérateurs logiques d'affectation `||=` et `&&=` (ES2021) ne sont plus transpilés.

Le CSS de `node_modules` n'est pas retranspilé par défaut par les builds des consommateurs : la cible de build de votre application ne corrige pas cela.

## Conduite à tenir

- Si vos navigateurs supportés sont tous ≥ Chrome 111 / Edge 111 / Firefox 114 / Safari 16.4 : **aucune action**.
- Sinon, deux options :
  - ajouter une étape de retranspilation du CSS sur votre build (PostCSS ou Lightning CSS avec des `targets` couvrant vos navigateurs minimum), ou
  - épingler la cible dans la config de build de votre application… ce qui n'affecte pas le CSS publié : la retranspilation reste nécessaire pour le responsive.
- Si votre déclaration d'accessibilité cite « Safari 16 » (par exemple avec VoiceOver), la réviser : Safari 16.0 à 16.3 ne reconnaît pas la syntaxe de range et perd le responsive.
