# SyTable, SyServerTable — dialog « Gestion des colonnes » : déplacements robustes (non cassant)

Le déplacement des colonnes (chevrons du dialog « Gestion des colonnes ») est réécrit :

- il fonctionne désormais quelles que soient les valeurs `order` des headers (manquantes, en doublon, non contiguës) — avant, ces cas levaient une erreur ou n'avaient aucun effet ;
- les colonnes identifiées par `value` seul sont prises en charge (avant, une `key` était requise) ;
- les valeurs `order` uniques que vous fournissez ne sont plus réécrites par le composant ; le déplacement échange les deux valeurs concernées ;
- au passage, les propriétés fonction des headers (`cellProps`) ne sont plus perdues lors d'un déplacement — c'était un bug des versions précédentes.

## Conduite à tenir

- Aucune action obligatoire.
- Si vous comptiez sur la renumérotation automatique des `order` au montage, normalisez-les côté consommateur : le composant ne modifie plus vos valeurs en dehors d'un déplacement.
