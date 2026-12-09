# vuetifyOptions : c'est quoi, à quoi ça sert

Un composant du DS est une boîte qui contient des composants Vuetify. Par exemple, DialogBox contient une carte, un titre, des boutons.

Le DS règle tout ça par défaut (couleurs, tailles, variantes) pour garantir un look cohérent.

La prop vuetifyOptions est un passe-partout : elle permet de changer le réglage d'un morceau interne sans prop dédiée. Exemple sur DialogBox : rendre le bouton d'annulation rouge. Le DS fusionne ses réglages par défaut avec ceux du consommateur, qui gagnent en cas de conflit.

En résumé : une soupape d'échappement qui garde la cohérence du DS tout en laissant de la flexibilité.

## Les + et les -

| + | - |
|---|---|
| Une seule prop ouvre des centaines de réglages Vuetify | Boîte noire : les clés disponibles ne sont visibles qu'en lisant le code (config.ts), pas d'autocomplétion fiable |
| API du composant simple, adaptable aux cas particuliers | Signe d'un manque : si tous les consommateurs surchargent la même chose, une vraie prop devrait exister |
| Le consommateur retrouve les réglages Vuetify qu'il connaît | Fragile : si le DS renomme une clé interne, le réglage est ignoré silencieusement, sans erreur |
| Non cassant : ajouter une clé ne change pas le contrat | Fuite d'abstraction : il faut connaître l'intérieur du composant (btn = un VBtn, card = un VCard) |
| | Aucun filtre : on peut passer une couleur illisible ou casser l'a11y et le thème |
| | API non uniforme : SyBtnMenu l'appelle options, CookieBanner mélange clés internes et réglages racine |

## En une phrase

vuetifyOptions est une trappe de secours pratique pour ajuster les entrailles d'un composant, mais non documentée, non garantie et non typée de façon fiable : à réserver aux cas où l'API publique ne suffit pas.
