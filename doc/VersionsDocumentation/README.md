# Versions de la documentation

Chaque version publiée de Synapse peut garder sa propre documentation en ligne. Un sélecteur, dans la barre d'outils de Storybook, permet de passer de l'une à l'autre. Une ancienne version affiche un bandeau qui renvoie vers la dernière.

## Fonctionnement

| Élément | Rôle |
|---|---|
| `.storybook/public/versions.json` | Liste des versions et de leur adresse |
| `.storybook/addons/versions/` | Sélecteur et bandeau |
| `netlify.toml` | Autorise les autres versions à lire `versions.json` et `index.json` |

- La dernière version est à l'adresse principale : `https://cnam-design-system.netlify.app/`.
- Une ancienne version vient d'une branche `docs-X.Y.Z`, publiée par un site Netlify séparé, `synapse-versions`, à l'adresse `https://docs-X-Y-Z--synapse-versions.netlify.app/`.
- Toutes les documentations lisent la liste du site principal. Une ancienne version connaît donc celles publiées après elle.
- Le sélecteur ouvre la même page, avec le même thème. Si la page n'existe pas dans la version choisie, il ouvre l'accueil.
- Le sélecteur est masqué quand il n'y a qu'une version. Le site de développement s'affiche sous le nom « Développement ».

## À chaque release

Toutes les étapes d'une release sont dans [Publier une version](../Release/README.md). Un commentaire automatique rappelle celles de la documentation dans la PR de release, avec la commande et le contenu à copier (`.github/workflows/release-checklist.yml`).

Ces deux étapes ne bloquent pas la release. En cas d'oubli, la documentation principale s'affiche normalement ; il manque seulement la version précédente dans le sélecteur.

Exemple pour la sortie de la 1.3.0, quand la dernière version est la 1.2.3 :

1. Avant de mettre à jour `prod`, créer la branche de l'ancienne version à partir de `prod`, puis attendre sa publication par Netlify :

   ```bash
   git fetch origin
   git push origin origin/prod:refs/heads/docs-1.2.3
   ```

2. Dans la PR de release, mettre à jour `versions.json` : ajouter la 1.3.0 en tête et donner à la 1.2.3 sa nouvelle adresse.

   ```json
   [
   	{ "version": "1.3.0", "url": "https://cnam-design-system.netlify.app/" },
   	{ "version": "1.2.3", "url": "https://docs-1-2-3--synapse-versions.netlify.app/" }
   ]
   ```

De la 1.1.2 à la 1.2.3, le code publié ne contient pas le sélecteur. Il a été ajouté à la main dans les branches `docs-X.Y.Z` : ne pas les recréer.

Les versions antérieures à la 1.1.2 ne sont pas proposées : elles utilisent Storybook 8, que le sélecteur ne prend pas en charge.

Un test vérifie le format des adresses.

## Site Netlify

Les anciennes versions ont leur propre site, `synapse-versions`, pour ne toucher ni aux réglages ni aux déploiements de la documentation principale (`cnam-design-system`) et de celle de développement (`synapse-dev`).

- Seules les branches `docs-*` y sont publiées. Il ne doit pas définir `SYNAPSE_INTERNAL`, qui affiche les pages internes.
- Un déploiement de branche ne consomme pas de crédit Netlify. Les visites et les builds simultanés sont partagés avec les autres sites de l'équipe.
- Les anciennes versions ne sont pas indexées par les moteurs de recherche.
- Netlify conserve le dernier déploiement réussi de chaque branche, sans limite de durée.

## Retirer une version

Supprimer sa ligne de `versions.json`, puis sa branche `docs-X.Y.Z` une fois la liste publiée.
