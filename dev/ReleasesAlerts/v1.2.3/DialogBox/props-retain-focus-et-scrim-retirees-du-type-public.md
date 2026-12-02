# DialogBox — retrait des props `retainFocus` et `scrim` du type public (changement de contrat, restriction typée)

Le type public `DialogBoxPublicProps` héritait de l'ensemble des props de `VDialog` Vuetify, y
compris `retainFocus` et `scrim`. Les passer à `<DialogBox>` était accepté par le compilateur, mais
entrait en conflit avec la gestion propre au composant : DialogBox désactive le piège à focus natif
de Vuetify (`retainFocus` forcé à `false`) pour gérer lui-même le cycle Tab / Maj+Tab et le retour
du focus, et possède son propre rendu du scrim (`true`, ou `'transparent'` si `draggable`).

À l'exécution, la valeur passée par le consommateur prévalait sur ces valeurs fixées par le
composant (héritage automatique des attributs de Vue : DialogBox possède une seule racine, le
`VDialog`). Passer `retain-focus` réactivait donc le piège natif de Vuetify en plus du cycle Tab
du composant, et `scrim={false}` supprimait le scrim.

`retainFocus` et `scrim` sont désormais omises du type public (`DialogBoxPublicProps`) : le
compilateur TypeScript les refuse sur `<DialogBox>`. Le comportement à l'exécution n'a pas changé ;
seule l'API typée est restreinte. La prop `scrollable` reste une prop propre à DialogBox (elle
n'a jamais été transmise au `VDialog`).

## Conduite à tenir

- Supprimer `retain-focus` et `scrim` des usages de `<DialogBox>` : le compilateur les signale.
- `retainFocus` : DialogBox gère déjà le cycle Tab et le retour du focus ; le piège natif de
  Vuetify n'a pas à être réactivé.
- `scrim` : le composant gère le rendu du scrim (transparent si `draggable`) ; aucun réglage
  consommateur n'est prévu. Faire une demande d'évolution si un besoin existe.
