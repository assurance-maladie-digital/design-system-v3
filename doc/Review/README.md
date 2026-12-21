# Charte review et IA

## En bref

- L'auteur fait la passe IA, une seule fois, avant d'ouvrir la PR, dès que celle-ci peut changer ce que reçoivent les projets.
- Le reviewer relit en humain, vérifie lui-même et assume chaque remarque.
- Chaque commentaire porte un préfixe : `bloquant:`, `suggestion:` ou `détail:`. Seul un bloquant empêche le merge : sans bloquant, le reviewer approuve dès le premier tour.
- Deux tours écrits maximum, puis on s'appelle dix minutes.
- Les règles évoluent pendant le créneau technique hebdomadaire.

## Le déroulé

![Schéma du déroulé d'une review en trois étapes. Avant la PR, l'auteur fait la passe IA une seule fois, trie les constats, relit et teste son code, puis ouvre la PR. Au tour 1, le reviewer relit en humain et préfixe chaque commentaire : sans bloquant, il approuve. Au tour 2, si besoin, l'auteur corrige les bloquants et le reviewer revérifie ; si la PR reste bloquée, on s'appelle dix minutes.](./schema-deroule-review.svg)

La suite de la page détaille chaque étape.

## Pourquoi cette charte

Une PR doit avoir une ligne d'arrivée connue de tous : c'est ce que cette charte fixe. Sans règle commune, chacun relance sa propre IA sur les PR des autres : chaque passe trouve de nouvelles remarques, les reviews s'allongent et on se parle moins.

L'IA reste la bienvenue. On cadre seulement le moment où elle intervient et le poids de ce qu'elle produit.

Le principe qui guide toutes les règles : l'IA propose, un humain décide et signe.

Cette charte s'adresse à l'équipe du design system. Pour une PR venue d'une équipe projet, le reviewer applique sa part (relecture humaine, préfixes, deux tours) et fait lui-même la passe IA si l'auteur ne l'a pas faite.

## Avant la PR : l'auteur

La passe IA a lieu une seule fois, avant l'ouverture de la PR, et c'est l'auteur qui la fait.

- L'auteur lance la review IA avec la configuration partagée, versionnée dans le dépôt : la skill [`review`](./SkillReview.md), référencée dans [AGENTS.md](../../AGENTS.md).
- Il traite les remarques pertinentes et écarte les autres, sans avoir à s'en justifier.
- Il a relu, compris et testé le code avant d'ouvrir la PR, qu'il soit généré ou non : il doit pouvoir expliquer chaque ligne.
- Il ouvre la PR avec la checklist remplie et une description courte, qui suit le [gabarit de PR](../../.github/PULL_REQUEST_TEMPLATE.md) et dit ce qui est volontairement laissé de côté.
- Si la description est générée, il la relit et la raccourcit. Un texte que l'auteur n'a pas lu, personne n'a à le lire.
- Une PR vise un seul sujet. Si elle grossit, on la découpe.
- Pour un changement conséquent (API publique, nouveau composant), 15 minutes de cadrage à deux précèdent le code.
- API publique, tokens et dépréciations restent des décisions humaines : l'IA peut en proposer, elle ne les tranche pas.

### Lancer la passe IA

1. Se placer sur sa branche, à jour avec `dev`, tous les changements commités.
2. Ouvrir son assistant IA à la racine du dépôt. La skill `review` est chargée automatiquement par Claude Code, opencode et Windsurf ; pour les autres outils, voir [AGENTS.md](../../AGENTS.md) §2.
3. Demander : « Fais une review de ma branche par rapport à `dev` avec la skill review. »
4. Lire le résultat en entier avant de corriger quoi que ce soit.
5. Ouvrir la PR seulement après, et cocher la case « Passe IA faite » du gabarit de PR.

Il n'est pas nécessaire de lire la skill pour s'en servir. Elle classe ses remarques par sévérité, en anglais :

| Sévérité de la skill | Ce que l'auteur en fait |
| --- | --- |
| `critical`, `high` | À corriger avant d'ouvrir la PR, sauf faux positif |
| `medium`, `low` | À son appréciation |

Ces sévérités ne sont pas les préfixes de review : `bloquant:`, `suggestion:` et `détail:` servent aux commentaires du reviewer.

### Quand la passe IA ne s'applique pas

La passe IA est obligatoire dès que la PR peut changer ce que reçoivent les projets :

- un fichier de `src/`, stories, documentation `.mdx` et libellés compris ;
- tout fichier qui joue sur le paquet publié : `package.json`, `vite.config.ts`, les `tsconfig`, `pnpm-workspace.yaml`, le dossier `patches/`. Une montée de dépendance faite à la main en fait partie.

Elle ne s'applique pas :

- aux PR qui ne touchent rien de cela : documentation interne de `doc/`, CI, gabarits GitHub ;
- aux PR ouvertes par Renovate, sauf montée de version majeure.

Un hotfix garde la passe IA. Sa review se fait en un seul tour, rapidement, et ne traite que les bloquants.

## Pendant la review : le reviewer

Le reviewer relit en humain et ne relance pas sa propre IA sur la PR.

- Il se concentre sur ce que l'IA juge mal : l'intention, l'API publique, la rétro-compatibilité, la cohérence avec le reste du DS, l'accessibilité, les choix de design.
- Il peut interroger une IA pour comprendre un passage, mais il ne colle pas sa sortie en commentaire.
- Il assume chaque remarque : s'il ne saurait pas la défendre à l'oral, il ne la poste pas.
- Il vérifie lui-même avant de commenter : il ne demande pas à l'auteur de « vérifier que… ».
- Chaque commentaire dit ce qui est attendu : une proposition concrète ou une question explicite.
- Un commentaire porte une seule idée, en une ou deux phrases.
- Une demande de correction se pose en commentaire GitHub sur les lignes concernées, dans l'onglet « Files changed », et non dans un commentaire général de la PR : elle reste ainsi rattachée au code et l'auteur peut la marquer comme résolue.
- Il poste tous ses commentaires en une fois.

## Trois niveaux de commentaires

Seul un commentaire bloquant empêche le merge, et il doit s'appuyer sur un bug réel ou une règle écrite.

| Préfixe | Quand l'utiliser | Effet sur le merge |
| --- | --- | --- |
| `bloquant:` | Bug, régression, rupture d'API non documentée, non-respect d'AGENTS.md ou de la checklist de PR | À corriger avant le merge |
| `suggestion:` | Une amélioration que le reviewer recommande | L'auteur décide, sans nouveau tour |
| `détail:` | Préférence de style, nommage, micro-optimisation | Facultatif, aucune réponse attendue |

Exemples :

- `bloquant:` la prop `closable` est supprimée sans fichier dans `dev/ReleasesAlerts/` : c'est un changement cassant non documenté.
- `suggestion:` ce `watch` recalcule une valeur dérivée, un `computed` suffirait.
- `détail:` je nommerais cette variable `isOpen` plutôt que `open`.

Un commentaire sans préfixe vaut suggestion. Une préférence qui n'est écrite nulle part n'est jamais bloquante : si elle mérite de le devenir, elle passe par le créneau technique.

### Approuver et répondre aux suggestions

Sans bloquant, le reviewer approuve dès le premier tour, même s'il a laissé des suggestions. L'auteur répond à chacune, au moins d'un mot, mais cette réponse ne conditionne pas le merge.

| Réponse de l'auteur | Ce qu'elle veut dire |
| --- | --- |
| « Pris » | La suggestion est appliquée dans cette PR. |
| « Ticket » + lien | Pertinente mais hors périmètre : un ticket de suivi est créé. |
| « Pas retenu » + une phrase | L'auteur garde son choix et dit pourquoi. |
| « Créneau technique » | Le sujet dépasse la PR : on en parle en équipe. |

Un `détail:` n'appelle aucune réponse. Une suggestion à laquelle le reviewer tient vraiment n'est pas une suggestion : soit elle repose sur un bug ou une règle écrite et c'est un bloquant, soit elle passe par le créneau technique.

## Deux tours maximum

Au-delà de deux tours écrits, on se parle.

1. Premier tour : le reviewer poste tout, l'auteur corrige les bloquants et répond aux suggestions.
2. Deuxième tour : le reviewer vérifie uniquement les corrections demandées. Il n'ouvre pas de nouveau sujet, sauf bug introduit par la correction.
3. S'il reste un désaccord : un appel de 10 minutes, puis une ligne dans la PR qui résume la décision.

Ce qui sort du périmètre de la PR part dans un ticket de suivi et ne retarde pas le merge.

### Quand plusieurs personnes relisent

- Tous les reviewers postent pendant le premier tour. Il se ferme quand l'auteur annonce dans la PR qu'il prend les retours.
- Au deuxième tour, chaque reviewer vérifie uniquement les corrections qu'il a demandées.
- Passé le premier tour, un nouveau reviewer ne signale que du bloquant. Le reste part dans un ticket de suivi ou au créneau technique.
- Deux reviewers en désaccord tranchent entre eux, pas à travers l'auteur.
- Deux approbations sont préférables, une seule peut suffire.

## Faire évoluer les règles

Les règles changent pendant le créneau technique hebdomadaire, jamais dans la PR d'un collègue. Cette charte se modifie par PR, comme le reste du dépôt.

- Chacun y apporte les remarques qui reviennent souvent, qu'elles viennent d'une IA ou d'un humain.
- Pour chacune, l'équipe tranche : elle devient une règle de lint, une ligne dans AGENTS.md ou un point de checklist, ou bien on arrête de la faire.
- La configuration de la review IA évolue au même endroit, par PR comme le reste du code.
