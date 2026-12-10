# Skill Synapse

## En bref

- La skill Synapse est un dossier de consignes pour les assistants IA des équipes projet et des designers : elle leur apprend à construire une interface avec `@cnamts/synapse`. Elle vit dans son propre dépôt : [assurance-maladie-digital/synapse-skill](https://github.com/assurance-maladie-digital/synapse-skill).
- Elle couvre deux usages distincts : écrire du code Vue avec les composants Synapse, et concevoir une maquette dans Figma avec la bibliothèque Synapse.
- Elle s'appuie sur le serveur MCP du Storybook Synapse, qui donne à l'assistant la documentation à jour des composants.
- Sa règle centrale : l'assistant ne devine jamais un nom de composant, une prop, un slot ou un événement. Il le vérifie dans le MCP, puis dans la version installée du projet.

## À quoi elle sert

Un assistant IA qui ne connaît pas Synapse recrée des composants qui existent déjà, les surcharge ou invente des props. La skill lui donne une méthode : partir du besoin, chercher le composant dans la documentation, vérifier son API, puis écrire le code.

Elle s'installe dans les projets qui utilisent Synapse, pas dans le dépôt du design system (`design-system-v3`). C'est ce qui la distingue de la [skill review](../Review/SkillReview.md), qui sert à relire les contributions au design system lui-même.

| Skill | Pour qui | Où elle s'installe |
| --- | --- | --- |
| `synapse-skill` | Équipes projet et designers | Dans le projet qui utilise Synapse |
| `review` | Contributeurs du design system | Déjà dans le dépôt du design system (`.agents/skills/review/`) |

## L'installer dans un projet

1. Copier le dossier de la skill dans le projet :
   - `.claude/skills/synapse-skill/` pour Claude Code ;
   - `.agents/skills/synapse-skill/` pour GitHub Copilot dans VS Code.
2. Garder le dossier complet : `SKILL.md`, et `references/design-guidelines/` pour les tâches Figma.
3. Connecter l'assistant au serveur MCP, sous le nom `synapse-storybook`. La marche à suivre et l'adresse du serveur sont dans le guide [Utiliser Synapse avec le MCP](../../src/stories/GuideDuDev/UtiliserLeMcp.mdx).
4. Vérifier que la skill est vue par l'outil : dans VS Code, la commande `/skills` la liste.

L'assistant charge ensuite la skill de lui-même quand la demande concerne une interface Synapse. Par exemple :

```text
Crée un formulaire de contact avec les composants Synapse.
```

```text
Remplace ce tableau HTML par le composant Synapse qui convient.
```

## Ce qu'elle fait pour le code Vue

| Étape | Ce que fait l'assistant |
| --- | --- |
| 1. Comprendre le projet | Il relève les versions de Vue, de `@cnamts/synapse` et de Vuetify, et les conventions du code existant |
| 2. Partir du besoin | Il liste les éléments d'interface nécessaires avant de chercher des composants |
| 3. Consulter le MCP | Il lit la documentation et les exemples : props, slots, événements, variantes, accessibilité |
| 4. Choisir | Il prend un composant Synapse documenté. Vuetify n'est qu'un repli, si rien ne convient dans Synapse |
| 5. Implémenter | Il suit les conventions du projet et n'ajoute pas de dépendance sans validation |
| 6. Valider | Il lance les tests, le lint et le contrôle de types disponibles, et dit ce qu'il n'a pas pu vérifier |

Les règles que l'assistant applique tout du long :

- ne rien deviner : chaque nom de composant, prop, slot, événement ou chemin d'import est vérifié dans le MCP, puis dans la version installée ;
- ne pas remplacer un composant Synapse qui convient par du HTML ou du CSS maison ;
- n'utiliser Vuetify qu'après avoir établi qu'aucun composant Synapse ne répond au besoin, et demander un arbitrage en cas de doute ;
- respecter l'accessibilité documentée : libellés, erreurs, navigation au clavier, focus ;
- limiter les modifications au périmètre demandé.

## Ce qu'elle fait pour une maquette Figma

Pour une tâche de maquette, la skill renvoie l'assistant vers quatre fichiers de référence, dans `references/design-guidelines/` :

| Fichier | Contenu |
| --- | --- |
| `overview.md` | Les fondations : couleurs, typographie, espacements, thèmes |
| `component-guidelines.md` | Une fiche par composant de la bibliothèque Figma, avec ses propriétés et ses règles |
| `examples.md` | Des compositions types |
| `anti-patterns.md` | Ce qu'il ne faut pas faire |

Trois règles à connaître :

- l'assistant ne modifie une maquette que si des outils Figma sont disponibles dans sa session. Sinon, il donne des consignes de maquette ;
- il utilise les composants de la bibliothèque sans les détacher ni créer de substitut ;
- les propriétés Figma ne sont pas les props Vue. Les références servent aux maquettes, jamais de preuve pour l'API du code.

## Si le MCP n'est pas disponible

La skill demande à l'assistant de le dire, de donner les instructions de configuration et de ne pas prétendre avoir consulté la documentation. Il peut continuer à partir de ce qui est vérifiable dans la version installée (exports, types), ou s'arrêter si l'API ne peut pas être confirmée.

## À savoir

- La skill ne dit rien des composants dépréciés : un assistant peut encore proposer un composant qui porte un avis de dépréciation.
- Les références Figma sont figées sur Synapse v1.2.1 et signalent des composants incomplets. Elles sont à mettre à jour quand la bibliothèque Figma évolue.
- Pour l'adresse du serveur MCP, se fier au guide [Utiliser Synapse avec le MCP](../../src/stories/GuideDuDev/UtiliserLeMcp.mdx) : celle que cite la skill est différente.

## Faire évoluer la skill

La skill se modifie par PR sur le dépôt [synapse-skill](https://github.com/assurance-maladie-digital/synapse-skill).

- Un usage inventé par un assistant dans un projet, ou un composant mal choisi, est une raison de la corriger.
- Cette page décrit la skill : elle se met à jour quand la skill change.
