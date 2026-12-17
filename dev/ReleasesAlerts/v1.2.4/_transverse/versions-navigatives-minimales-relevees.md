# Transverse — versions minimales de navigateur relevées (changement cassant)

La montée de Vite 6 vers Vite 8 relève les versions minimales de navigateur du paquet publié. Sur un navigateur plus ancien, le CSS responsive est ignoré.

| Navigateur | Avant (Vite 6) | Désormais (Vite 8) |
|---|---|---|
| Chrome | 87 | 111 |
| Edge | 88 | 111 |
| Firefox | 78 | 114 |
| Safari | 14 | 16.4 |

## Conduite à tenir
- Si vos navigateurs supportés sont tous ≥ Chrome 111 / Edge 111 / Firefox 114 / Safari 16.4 : **aucune action**.
- Sinon, ajouter une étape de retranspilation du CSS sur votre build (PostCSS ou Lightning CSS avec des `targets` couvrant vos navigateurs minimum).
- Si votre déclaration d'accessibilité cite « Safari 16 » (par exemple avec VoiceOver), la réviser : Safari 16.0 à 16.3 ne reconnaît pas la syntaxe de range et perd le responsive.
