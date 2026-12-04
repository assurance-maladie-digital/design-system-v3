# SyBtnMenu — identifiants du menu et de ses options désormais uniques par instance

Quand `menuId` n'est pas renseigné, l'id du `VMenu` était la constante `custom-btn-select-menu` et les options portaient `item-<slug-du-libellé>` : deux `SyBtnMenu` sur un même écran produisaient des ids dupliqués et des `aria-controls` / `aria-activedescendant` ambigus pour les aides techniques.

L'id du menu est désormais `custom-btn-select-<id unique>-menu` et celui des options `<id du menu>-item-<index>` ; `aria-activedescendant` pointe vers l'option effectivement présente dans la liste. Un `menuId` explicitement fourni reste utilisé tel quel.

## Conduite à tenir

- Ne pas s'appuyer sur les ids générés (`#custom-btn-select-menu`, `#item-…`) dans du CSS, des tests e2e ou des requêtes DOM : cibler les classes (`.sy-user-menu`, `.v-list-item`) ou renseigner `menuId` pour fixer l'id.
