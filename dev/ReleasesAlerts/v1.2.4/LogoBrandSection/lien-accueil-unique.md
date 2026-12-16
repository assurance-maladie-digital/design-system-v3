# LogoBrandSection — lien d’accueil unique et noms accessibles modifiés (#2922)

Les thèmes `ameli` et `ameli-pro` ont un seul lien d’accueil englobant les deux logos. En mode `compte-ameli` mobile, les deux logos sont également regroupés.
Le nom accessible combine les marques, les textes visibles du logo principal (dont la signature lorsqu’elle est affichée) et le libellé d’accueil, séparés par des virgules, sans répéter une partie déjà fournie. `locales.homeLinkPrefix` reste accepté mais est sans effet.

## Conduite à tenir

- Adapter les tests qui comptent les liens d’accueil ou les recherchent par leur ancien nom accessible.
- Personnaliser le libellé avec `homeLink.ariaLabel`, `locales.homeLinkLabel` et les clés de marque de `locales`.
