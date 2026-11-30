# HeaderBar — image décorative quand le lien d'accueil est nommé

**Nature :** changement de contrat accessible et DOM (comportement visible pour les consommateurs), non cassant pour l'API.

## Avant

- L'`img` du logo portait toujours `alt="logoAlt"` (ex. « Accueil »), même lorsque le lien d'accueil avait déjà un `aria-label` explicite fourni via `homeLink` — le `alt` était alors ignoré par les technologies d'assistance car l'`aria-label` du lien écrasait tout son contenu.

## Après

- Quand le lien d'accueil porte un nom accessible (`homeLink.ariaLabel` ou `homeLink['aria-label']`), l'`img` devient décorative (`alt=""`) : l'information n'est annoncée qu'une seule fois, par le nom du lien.
- Sans libellé fourni, l'`img` conserve `logoAlt` — c'est l'alt de l'image-lien qui exprime la destination.
- `homeLink` accepte les deux clés `ariaLabel` et `aria-label` (priorité `ariaLabel` si les deux sont fournis), aligné sur `LogoBrandSection`.
- Le libellé n'est appliqué que sur un vrai lien : un `homeLink` sans destination (ni `to` ni `href`) rend un `div` non interactif qui ne porte pas d'`aria-label`.

## Conduite à tenir

- Aucune action requise.
