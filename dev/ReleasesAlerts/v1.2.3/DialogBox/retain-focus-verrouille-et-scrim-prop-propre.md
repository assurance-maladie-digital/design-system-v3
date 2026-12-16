# DialogBox — `retainFocus` verrouillée, `scrim` devient une prop propre

- **`retainFocus`** : retirée du type public et désormais **ignorée à l'exécution**. DialogBox gère elle-même le cycle Tab et le retour du focus ; le piège à focus natif de Vuetify reste toujours désactivé, quelle que soit la valeur passée.
- **`scrim`** : prop propre de DialogBox (`string | boolean`), officiellement supportée. Défaut `true`, `'transparent'` si `draggable` ; une valeur fournie est prioritaire, y compris avec `draggable`.

## Conduite à tenir

- Supprimez `retain-focus` / `retainFocus` des usages de `<DialogBox>` (le compilateur les signale, et la valeur serait ignorée).
- Une valeur `scrim` passée jusqu'ici était ignorée ; elle est désormais appliquée, y compris avec `draggable`. Vérifiez le rendu des DialogBox concernées.
