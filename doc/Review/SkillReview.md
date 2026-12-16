# Skill review

## En bref

- La skill `review` est le fichier de consignes que suit l'assistant IA pour relire un changement : [`.agents/skills/review/SKILL.md`](../../.agents/skills/review/SKILL.md).
- Elle sert à la passe IA que l'auteur fait avant d'ouvrir sa PR, comme le demande la [charte review et IA](./README.md).
- Elle rend une liste de constats classés par sévérité, chacun avec un statut qui dit s'il a été vérifié.
- Elle ne remplace pas le reviewer : la navigation au clavier, la restitution vocale et les choix d'API restent vérifiés par un humain.

## À quoi elle sert

Sans consignes communes, chaque assistant relit à sa façon et remonte des remarques différentes. Une skill est un dossier de consignes versionné dans le dépôt, que l'assistant charge quand la tâche correspond. Tout le monde relit donc avec les mêmes critères, quel que soit l'outil.

La skill est rédigée en anglais, comme les autres skills du dépôt. Ses sévérités et ses statuts sont en anglais eux aussi.

## Lancer une review

Avant de commencer :

- la branche est à jour avec `dev` et tous les changements sont commités : la skill relève l'état de la branche avant de relire ;
- les dépendances sont installées (`pnpm install`) : la skill lance des tests ciblés pour reproduire certains constats.

Ouvrir ensuite l'assistant IA à la racine du dépôt et demander :

```text
Fais une review de ma branche par rapport à dev avec la skill review.
```

La skill est chargée automatiquement par Claude Code, opencode et Windsurf. Pour les autres outils, voir [AGENTS.md](../../AGENTS.md) §2.

Deux demandes utiles pour la suite :

```text
Limite la review à src/components/SyAlert.
```

```text
Reproduis le constat n° 2 par un test.
```

## Ce que fait la skill

![Schéma du fonctionnement de la skill review. À partir de la branche de l'auteur, l'assistant charge les skills associées, inspecte les modifications, puis vérifie et filtre, et rend une liste de constats. Un constat « verified » est à traiter selon sa sévérité, un constat « plausible » est à reproduire ou à écarter. L'auteur décide, puis ouvre la PR.](./schema-skill-review.svg)

Le schéma résume le parcours ; le tableau détaille les étapes que suit l'assistant.

| Étape | Ce que fait l'assistant | Pourquoi |
| --- | --- | --- |
| 1. Fixer la cible | Il relève le commit relu, la base de comparaison et l'état de l'arbre de travail | Ne pas relire la mauvaise branche ni un état périmé |
| 2. Charger les skills associées | `vue-best-practices` pour les fichiers Vue et les composables, les skills `a11y-*` et `rgaa` pour le markup, les styles et les tests d'accessibilité, `antfu` pour le TypeScript | S'appuyer sur les règles déjà écrites au lieu de les réinventer |
| 3. Inspecter | Il lit le diff, l'implémentation et les tests, et cherche l'existant avant de recommander du nouveau code | Juger le changement dans son contexte |
| 4. Vérifier | Il transforme chaque affirmation en commande ou en test, et reproduit les constats de comportement | Écarter les faux positifs |
| 5. Filtrer | Il retire ce que le lint couvre déjà, les hypothèses sans conséquence et les doublons | Ne pas noyer les vrais problèmes |
| 6. Contrôler | Il revérifie le commit relu et chaque point avant de conclure | Rendre un résultat cohérent |

## Ce qu'elle contrôle

| Domaine | Exemples de contrôles |
| --- | --- |
| Périmètre et maintenabilité | Changement minimal, pas de code mort ni de `console.log`, pas de dépendance sans justification |
| État et réactivité Vue | Une seule source de vérité par état, logique réutilisable dans un composable qui reste réactif |
| API et sécurité | Props, événements, slots et exports compatibles ; changement cassant accompagné de son fichier de release alert ; pas de `any` ni de `v-html` non maîtrisé |
| Documentation | Chaque prop, slot ou événement est documenté dans la page `.mdx` ou dans les `argTypes` de la story ; rien n'est documenté sans être déclaré |
| Tests | Un test de régression par correctif, des tests en boîte noire, des baselines visuelles produites par la CI seulement |
| Accessibilité | Les « critères vérifiables » des skills `a11y-*`, les mêmes que ceux que l'auteur doit respecter ; chaque écart est rattaché à un critère RGAA |

### Ce qui compte comme un changement cassant

La skill réclame un fichier de release alert seulement si le projet qui ne fait rien subit une rupture : erreur de compilation ou de type, erreur à l'exécution, test qui échoue, usage documenté qui ne fonctionne plus.

- Un changement de structure HTML ou de rendu n'est pas une rupture, même s'il fait différer les snapshots DOM ou visuels des projets.
- Un correctif de bug, d'accessibilité ou de contraste qui ne provoque aucune de ces ruptures ne prend pas de fichier : le commit et le `CHANGELOG.md` suffisent.
- Les composants de `@cnamts/synapse/lab` ne prennent jamais de fichier.

Le critère complet est dans [`dev/ReleasesAlerts/README.md`](../../dev/ReleasesAlerts/README.md).

## Lire le résultat

Chaque constat donne cinq informations : la sévérité, le fichier et la ligne, la conséquence observable, la plus petite correction possible et le statut de vérification.

| Statut | Ce qu'il veut dire | Ce que l'auteur en fait |
| --- | --- | --- |
| `verified` | Constaté sur le commit relu. Pour un comportement, reproduit par un test : la skill dit comment | Le traiter selon sa sévérité |
| `plausible` | Déduit de la lecture du code, non reproduit. Les étapes de reproduction sont fournies | Le reproduire avant de corriger, ou l'écarter |
| `not verifiable` | Impossible à vérifier avec le dépôt ou les outils disponibles | Le vérifier soi-même |
| `blocked` | Vérification bloquée par l'environnement ou un service externe | Le vérifier soi-même ou relancer plus tard |

La skill distingue deux sortes de constats :

- un constat de structure (code mort, export manquant, chaîne en dur) se vérifie à la lecture ;
- un constat de comportement (double émission d'un événement, réactivité cassée, saut visuel) doit être reproduit. La réactivité de Vue ne déclenche pas toujours ce que la chaîne d'appels laisse croire : c'est la première cause de faux positifs.

Pour ce que l'auteur fait de chaque sévérité (`critical`, `high`, `medium`, `low`), voir la [charte review et IA](./README.md).

## Ce qu'elle ne vérifie pas

- La navigation au clavier et la restitution par un lecteur d'écran. La skill doit dire si elles ont été vérifiées ou non ; elles se contrôlent à la main, avec la checklist accessibilité du [gabarit de PR](../../.github/PULL_REQUEST_TEMPLATE.md).
- L'intention du changement, les choix d'API et de design : c'est le rôle du reviewer.

Quand elle ne trouve rien, la skill le dit et signale ce qui reste peu couvert par les tests. Une review sans constat ne veut pas dire que tout a été vérifié.

## Si quelque chose ne va pas

| Situation | Que faire |
| --- | --- |
| L'assistant ne semble pas utiliser la skill | Vérifier que l'outil lit `.agents/skills/` (voir [AGENTS.md](../../AGENTS.md) §2) et nommer la skill dans la demande |
| Une skill associée manque dans l'outil | La skill le signale et se rabat sur ses propres critères et sur AGENTS.md |
| Un constat est faux | L'écarter, sans avoir à s'en justifier. S'il revient souvent, l'apporter au créneau technique |

## Faire évoluer la skill

La skill se modifie par PR sur `.agents/skills/review/SKILL.md`, après décision au créneau technique.

- Un faux positif qui revient ou un problème que la skill a manqué est une raison de la corriger.
- Cette page décrit la skill : elle se met à jour dans la même PR.
