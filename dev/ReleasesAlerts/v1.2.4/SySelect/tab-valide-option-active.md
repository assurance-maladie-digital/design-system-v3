# SySelect — Tab valide l’option active

En sélection simple, lorsque la liste est ouverte, `Tab` fermait la liste sans sélectionner l’option parcourue au clavier. Il valide désormais cette option et émet `update:modelValue` avant de poursuivre la tabulation, conformément au motif select-only combobox.

## Conduite à tenir

- Si `update:modelValue` déclenche une action immédiate, tenir compte du fait qu’un appui sur `Tab` avec la liste ouverte peut maintenant la déclencher.
- Pour fermer sans changer la sélection, utiliser `Échap`.
