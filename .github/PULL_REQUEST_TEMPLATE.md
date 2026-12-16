<!-- Titre de la PR : « Composant : descriptif », par exemple « SyAlert : corriger le focus à la fermeture ». -->

## Contexte

<!--
  Le problème ou le besoin, en deux ou trois phrases.
  Liez l'issue concernée si elle existe : « Fixes #123 ».
-->

## Changements

<!--
  Ce que fait la PR et les choix techniques importants.
  Mentionnez la ou les stories associées.
-->

## Hors périmètre

<!--
  Ce qui est volontairement laissé de côté, avec le ticket de suivi s'il existe.
  Supprimez la section si elle est sans objet.
-->

## Comment vérifier

<!--
  La story à ouvrir et les étapes à suivre pour constater le changement.
  Pour un changement visuel, ajoutez une capture avant et après.
-->

1.

## Changement de contrat

<!--
  Impact de la PR sur le contrat du composant ou de la librairie.
  Conservez uniquement la ligne pertinente.
  Si changement de contrat cassant : ajoutez un fichier dans dev/ReleasesAlerts/vX.X.X/<Composant>/
  (format : dev/ReleasesAlerts/README.md). À fournir avant la fin de la PR.
-->

- Aucun changement de contrat
- Changement de comportement (non cassant, observable par le consommateur)
- Changement cassant : props/événements/slots renommés ou supprimés (détaillez ci-dessous)

## Avant de demander la review

<!--
  Ne cochez que ce qui s'applique à votre PR.
  La CI vérifie déjà le lint, les tests unitaires, les tests axe, le build et les tests visuels : inutile de le redire ici.
-->

- [ ] J'ai relu, compris et testé ce code, et relu cette description, qu'ils soient générés ou non
- [ ] Passe IA faite avec la skill `review`, avant l'ouverture de la PR (voir `doc/Review/README.md`)
- [ ] Maquettes respectées et design tokens utilisés, équipe design informée si évolution
- [ ] Responsive vérifié, aucun impact sur les usages existants
- [ ] Story créée ou mise à jour (usage standard, état d'erreur ou vide)
- [ ] Test de régression ajouté (pour un correctif)

## Checklist Accessibilité obligatoire

<!-- À vérifier dès que la PR touche un composant, quelle que soit la nature du changement. -->

- [ ] Restitution vocale vérifiée : intitulés des boutons, alertes
- [ ] Navigation au clavier seule
- [ ] Zoom de la taille de texte à 200 % (10.4) et viewport 320 px (10.11) : pas de perte de contenu ou de fonctionnalité
- [ ] Pas d'erreur Tanaguru, faux positifs documentés
- [ ] Page d'accessibilité mise à jour
