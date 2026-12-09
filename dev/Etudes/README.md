# Études

Une étude analyse un ticket avant de décider quoi faire : elle pose le problème, en cherche la cause et recommande une suite.

L'IA aide à explorer. La recommandation et les arbitrages sont écrits par l'auteur, à partir de sources qu'il a vérifiées. Le lecteur doit pouvoir s'arrêter après « Recommandation » et savoir sur quoi elle repose.

## Où ranger une étude

| Dossier | Contenu |
| --- | --- |
| `A-review/` | Études en attente de relecture par l'équipe |
| `Etat-des-lieux/` | États des lieux transverses, sans ticket associé |
| `Traité/` | Études relues, dont la suite est décidée |

## Gabarit

Copiez ce gabarit dans un nouveau fichier Markdown.

```markdown
# Titre de l'étude (#numéro du ticket)

## En bref

<!-- Trois phrases maximum, écrites par l'auteur : le problème, la cause, la recommandation. -->

## Recommandation

<!-- Ce que l'auteur propose et l'arbitrage retenu. Écrit par l'auteur, pas généré. -->

## Impacts

<!-- Ce que la recommandation change : composants touchés, projets consommateurs (changement cassant ou non), accessibilité, documentation. Écrire « aucun » plutôt que laisser vide. -->
```

## Avant de demander la relecture

- L'auteur a relu son étude en entier et l'a raccourcie. Un texte que l'auteur n'a pas lu, personne n'a à le lire.
- « En bref » et « Recommandation » sont de sa main.
- Les impacts sont listés, même quand il n'y en a aucun.
