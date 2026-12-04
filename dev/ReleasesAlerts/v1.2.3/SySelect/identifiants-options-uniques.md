# SySelect — identifiants des options désormais uniques par instance

Les options de la listbox portaient les ids `option-0`, `option-1`… identiques pour toutes les instances : deux `SySelect` sur un même écran produisaient des ids dupliqués et un `aria-activedescendant` ambigu pour les aides techniques.

Les options portent désormais des ids préfixés par l'id de leur listbox (`sy-select-menu-<id unique>-option-<index>`, ou `<menuId>-option-<index>` quand `menuId` est renseigné).

## Conduite à tenir

- Ne pas s'appuyer sur les ids `#option-N` dans du CSS, des tests e2e ou des requêtes DOM : cibler les classes (`.v-list-item`, `.sy-select-grid__row`) ou le rôle `option`.
