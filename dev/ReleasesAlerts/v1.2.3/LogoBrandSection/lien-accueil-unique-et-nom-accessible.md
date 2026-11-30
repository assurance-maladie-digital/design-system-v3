# LogoBrandSection — lien d'accueil unique et nom accessible

**Nature :** changement de contrat accessible et DOM (comportement visible pour les consommateurs), non cassant pour l'API.

## Avant

- Les thèmes `ameli` et `ameli-pro` rendaient **deux liens** : le logo principal dans un premier lien, puis le logo de marque secondaire dans un second lien (`secondaryLogoCtnComponent`).
- Le nom accessible était porté par le `aria-label` du `Logo` (un élément `svg` interne au lien).
- Le logo secondaire affichait son propre `alt`/`aria-label` (`« Accueil, AmeliPro »`).

## Après

- **Un seul lien** : le logo de marque secondaire (ameli, ameli-pro) est fusionné dans le lien d'accueil. Un seul lien évite deux tabulations et deux annonces « retour accueil » consécutives.
- Le nom accessible du lien d'accueil est porté par le `aria-label` de l'élément `a`/`router-link` (et non plus par l'image interne).
- Le nom accessible **inclut les textes visibles du lien** (WCAG 2.5.3 « Label in Name ») : d'abord le texte du logo principal (« Sécurité sociale, l'Assurance Maladie : Agir ensemble, protéger chacun », adapté aux variantes avatar/signature cachée/risque-pro), puis celui de la marque secondaire quand elle est fusionnée (ex. « AmeliPro »). Le `img` du logo secondaire est alors décoratif (`alt=""`).
- **Slot par défaut** : comme avant, fournir un slot par défaut remplace le séparateur et le logo secondaire — dans ce cas le logo secondaire n'est pas rendu dans le lien et son nom n'est pas ajouté au libellé.
- Sans destination effective (ni `to` ni `href`), le conteneur reste un `div`, sans `aria-label`, et le logo secondaire conserve son `alt` descriptif.
- `homeLink` accepte toujours `ariaLabel` et la forme `aria-label` ; priorité `ariaLabel` si les deux sont fournis.
- La clé de locales `homeLinkPrefix` est **dépréciée** (`@deprecated`) : elle est toujours acceptée par le type `locales` mais n'a plus d'effet. Elle sera supprimée à la prochaine version majeure.

## Conduite à tenir

- Aucune action requise. Si vous surchargez `locales.homeLinkPrefix`, la clé est acceptée mais ignorée — vous pouvez la retirer.
