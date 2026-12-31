# Versions de la documentation

Chaque version publiée de Synapse peut garder sa propre documentation en ligne. Un sélecteur, dans la barre d'outils de Storybook, permet de passer de l'une à l'autre. Une ancienne version affiche un bandeau qui renvoie vers la dernière.

## Fonctionnement

| Élément | Rôle |
|---|---|
| `.storybook/public/versions.json` | Liste des versions et de leur adresse |
| `.storybook/addons/versions/` | Sélecteur et bandeau |
| `netlify.toml` | Autorise les autres versions à lire `versions.json` et `index.json` |

- La dernière version est à l'adresse principale : `https://cnam-design-system.netlify.app/`.
- Une ancienne version vient d'une branche `docs-X.Y.Z`, publiée par Netlify à l'adresse `https://docs-X-Y-Z--cnam-design-system.netlify.app/`.
- Toutes les documentations lisent la liste du site principal. Une ancienne version connaît donc celles publiées après elle.
- Le sélecteur ouvre la même page, avec le même thème. Si la page n'existe pas dans la version choisie, il ouvre l'accueil.
- Le sélecteur est masqué quand il n'y a qu'une version. Le site de développement s'affiche sous le nom « Développement ».

## À chaque release

Exemple pour la sortie de la 1.3.0, quand la dernière version est la 1.2.3 :

1. Créer la branche de l'ancienne version depuis son tag, puis attendre sa publication par Netlify :

   ```bash
   git push origin "v1.2.3^{commit}:refs/heads/docs-1.2.3"
   ```

2. Dans la PR de release, mettre à jour `versions.json` : ajouter la 1.3.0 en tête et donner à la 1.2.3 sa nouvelle adresse.

   ```json
   [
   	{ "version": "1.3.0", "url": "https://cnam-design-system.netlify.app/" },
   	{ "version": "1.2.3", "url": "https://docs-1-2-3--cnam-design-system.netlify.app/" }
   ]
   ```

Jusqu'à la 1.2.3 incluse, le code publié ne contient pas le sélecteur : il faut l'ajouter à la branche `docs-X.Y.Z` (`git cherry-pick` du commit qui l'a introduit) avant de la publier.

Un test vérifie que la version du `package.json` est en tête de la liste et que les adresses suivent ce format : la CI échoue si l'étape 2 est oubliée.

## Prérequis Netlify

Les déploiements de branche doivent être autorisés pour les branches `docs-*` sur le site `cnam-design-system` (« Branches and deploy contexts »). Netlify conserve le dernier déploiement réussi de chaque branche, sans limite de durée.

## Retirer une version

Supprimer sa ligne de `versions.json`, puis sa branche `docs-X.Y.Z` une fois la liste publiée.
