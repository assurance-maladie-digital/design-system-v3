# RatingPicker — les flèches sélectionnent la note (comportement modifié) (#2885)

Quand `lockAfterSelection` vaut `false`, les flèches du clavier déplaçaient seulement le focus entre les notes (étoiles, nombres, émotions). Il fallait ensuite appuyer sur `Espace` ou `Entrée` pour cocher la note.

Désormais, les flèches déplacent le focus **et** cochent la note atteinte. Un événement `update:modelValue` est émis à chaque appui sur une flèche. `Espace` et `Entrée` cochent toujours la note qui a le focus.

Avec `lockAfterSelection` à `true` (valeur par défaut) ou `readonly`, rien ne change : les flèches déplacent seulement le focus, pour éviter de verrouiller une note par accident.

## Conduite à tenir

- Si vous écoutez `update:modelValue` avec `lock-after-selection="false"` pour déclencher une action (envoi, appel API, affichage), attendez-vous à un événement par appui sur une flèche. Déclenchez l'action à la validation du formulaire plutôt qu'à chaque changement.
- Le message de remerciement intégré s'affiche dès la première flèche, avant toute validation : utilisez `hide-alert` et affichez votre propre message après la soumission du formulaire. Le contenu du slot par défaut (champ libre affiché pour une note basse) apparaît ou disparaît au fil des flèches. Ce contenu est retiré du DOM quand il disparaît : conservez sa valeur dans votre propre état (`v-model`).
- Si vos tests simulent une flèche puis `Entrée` ou `Espace`, la valeur est émise dès la flèche.
