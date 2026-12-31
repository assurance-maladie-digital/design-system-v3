# Publier une version

Étapes d'une release de Synapse. Dans les exemples, on publie la 1.3.0 et la version précédente est la 1.2.3.

## 1. Préparer la PR de release

La PR part de `dev` à jour, avec tous les changements de la version. Un commentaire automatique y indique ce qui manque.

1. Changer la version dans `package.json`.
2. Lancer `pnpm generate:changelog`, puis reporter le résultat (`CHANGELOG-TEMP.md`) dans `CHANGELOG.md`.
3. Mettre à jour la page Releases (`src/stories/Demarrer/Releases.stories.ts`), s'il y a des changements à signaler.
4. Lancer `pnpm docs:update` **après** le changement de version : les badges et le suivi des composants affichent alors la 1.3.0, sans attendre le tag. Compter quelques minutes.
5. Garder la documentation de la version précédente en ligne, **avant** de mettre à jour `prod`. Inutile si le commentaire indique ✅ (déjà fait pour la 1.2.3) :

   ```bash
   git fetch origin
   git push origin origin/prod:refs/heads/docs-1.2.3
   ```

6. Mettre à jour `.storybook/public/versions.json` avec le contenu donné dans le commentaire.

Si un composant est modifié sur `dev` avant le merge de la PR, mettre la branche à jour et relancer `pnpm docs:update`.

## 2. Mettre à jour `prod`

Merger la PR de release sur `dev`, puis :

```bash
git checkout dev && git pull
git checkout prod && git pull
git merge --ff-only dev
git push
```

`--ff-only` s'arrête si `prod` contient un commit absent de `dev`. Dans ce cas, chercher d'où il vient plutôt que forcer le push.

Le push publie la documentation principale.

## 3. Publier sur npm

Depuis `prod` :

```bash
rm -rf node_modules
pnpm install && pnpm build
npm login   # si besoin
npm publish
```

Vérifier la version sur npm.

## 4. Terminer

1. Publier la release sur GitHub depuis `prod`, avec le tag `v1.3.0` et le changelog. Pour une pré-version, cocher « Set as a pre-release ».
2. Vérifier la [documentation](https://cnam-design-system.netlify.app/) : la 1.3.0 est la dernière version du sélecteur, et la 1.2.3 s'ouvre.
3. Annoncer la version sur Slack et sur Zoom.
4. Sur le kanban, passer les cartes de « Changelog » à « Terminé ».

## Voir aussi

- [Versions de la documentation](../VersionsDocumentation/README.md)
- [Badges de version](../Badges/release-workflow.md)
