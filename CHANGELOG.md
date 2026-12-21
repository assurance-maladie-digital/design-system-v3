## v1.2.3 (15-12-2026)

> **⚠️ Changements de comportement**
>
> Ces changements sont des corrections ou des améliorations, mais un projet existant peut devoir adapter son code, ses tests ou ses baselines visuelles.
>
> **SySelect** ([#2890](https://github.com/assurance-maladie-digital/design-system-v3/pull/2890))
> - **L'option par défaut se déclare avec `defaultOptionValue`** (`filterDefaultOptionValue` dans les filtres select de `SyTable` / `SyServerTable`) : la détection d'après le libellé (`-choisir-`, `- Sélectionner -`) est supprimée. Sans cette prop, une telle option devient sélectionnable et sa valeur est émise.
>
> **UserMenuBtn** ([#2838](https://github.com/assurance-maladie-digital/design-system-v3/pull/2838))
> - **Le slot par défaut ne remplace plus que l'option de déconnexion** : migrez les actions vers `menuItems` et réservez le nouveau slot `menu-header` aux informations.
> - **`vuetifyOptions.identityListItem` s'applique à une `div`** située hors du `ul[role="menu"]` : adaptez les attributs et sélecteurs qui supposaient un `li`.
>
> **DialogBox** ([#2877](https://github.com/assurance-maladie-digital/design-system-v3/pull/2877))
> - **`retainFocus` est retirée du type public et ignorée** : supprimez-la de vos usages, DialogBox gère elle-même le focus.
> - **`scrim` est une prop officielle** : une valeur passée est désormais appliquée, y compris avec `draggable`.
>
> **SyTable / SyServerTable** ([#2862](https://github.com/assurance-maladie-digital/design-system-v3/pull/2862))
> - **Les `order` des headers ne sont plus renumérotés au montage** : avec `enableColumnControls`, une colonne sans `order` s'affiche en premier. Renseignez `order` sur toutes les colonnes ou sur aucune.
>
> **vue-router** ([#2836](https://github.com/assurance-maladie-digital/design-system-v3/pull/2836))
> - **`vue-router` devient une peerDependency optionnelle (`^4.4.0`)** et n'est plus importé dans le bundle. Avec une version 4 antérieure à 4.4, mettez-le à jour pour que les types des props `to` se résolvent.
> - **`to` des liens de `FooterBar` est typé `RouteLocationRaw`** : une valeur qui n'est pas une route valide est désormais signalée au typecheck. `AmeliproPagination` et `ServiceMenu` acceptent aussi un objet de route.
>
> **ChipList, NirField** ([#2847](https://github.com/assurance-maladie-digital/design-system-v3/pull/2847), [#2848](https://github.com/assurance-maladie-digital/design-system-v3/pull/2848))
> - **Le bouton de suppression d'un filtre de `ChipList` s'appelle « Supprimer le filtre Paris »**, sans guillemets simples : adaptez les tests qui le ciblent par son nom.
> - **Les messages d'erreur par défaut de `NirField` sont reformulés** : mettez à jour les tests qui vérifient ces textes, ou surchargez-les via `customLocale`.
>
> **Ajustements visuels, sans impact sur le code** ([#2815](https://github.com/assurance-maladie-digital/design-system-v3/pull/2815), [#2822](https://github.com/assurance-maladie-digital/design-system-v3/pull/2822), [#2843](https://github.com/assurance-maladie-digital/design-system-v3/pull/2843), [#2814](https://github.com/assurance-maladie-digital/design-system-v3/pull/2814))
> - Opacité « medium emphasis » portée à 75 % dans les thèmes `cnam`, `pa` et `ap` (texte secondaire plus foncé, y compris dans les composants Vuetify), fond de `FooterBar` en thème `ap`, image du `Captcha` adaptée aux conteneurs étroits, message de `FileList`. Seuls les tests de captures d'écran concernés sont à mettre à jour.

### 🚀 Features

<table>
  <thead>
    <tr style="vertical-align: top;">
      <th style="width: 100%">Synapse</th>
    </tr>
  </thead>
  <tbody>
    <tr style="vertical-align: top;">
      <td>- PageLayout: add component for Amelipro
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2894">#2894</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- SyNavList (Labs): navigation list with actions and sub-levels, published in the new Labs section
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2841">#2841</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- SySelect: declare the default option with the defaultOptionValue prop (filterDefaultOptionValue for table filters)
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2890">#2890</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- SySelect: open the list on the selected option
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2892">#2892</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- UserMenuBtn: allow multi-line display, add the menu-header and header-list-item slots
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2838">#2838</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- UploadWorkflow: add a read-only PDF preview
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2884">#2884</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- DialogBox: support the scrim prop
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2877">#2877</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- FooterBar: add the phone visual for Amelipro
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2822">#2822</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- Types: export StateEnum and the table and list types
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2833">#2833</a>
      </td>
    </tr>
  </tbody>
</table>

### 🔧 Bug Fixes

<table>
  <thead>
    <tr style="vertical-align: top;">
      <th style="width: 100%">Synapse</th>
    </tr>
  </thead>
  <tbody>
    <tr style="vertical-align: top;">
      <td>- DatePicker: reset the validation states
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2911">#2911</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- DatePicker: keep the native cursor when the field is not activated
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2915">#2915</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- SySelect: options whose label contains « choisir » or « sélectionner » stay selectable
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2890">#2890</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- SyAutocomplete: keep the visible label with multiple and chips
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2859">#2859</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- SyTextField: hide the clear button in read-only mode
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2864">#2864</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- SyTable/SyServerTable: fix column reordering in the column management dialog
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2862">#2862</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- SyTablePagination: align colors with the theme and strengthen the navigation buttons
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2910">#2910</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- DialogBox: fix props typing and lock retainFocus
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2877">#2877</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- Captcha: the image no longer overflows narrow containers
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2843">#2843</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- Core: declare vue-router as an optional peer dependency, remove its import from the bundle and type to props as RouteLocationRaw
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2836">#2836</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- Core: handle SSR by providing fallbacks for navigator and document
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2875">#2875</a>
      </td>
    </tr>
  </tbody>
</table>

### ♿ Accessibility

<table>
  <thead>
    <tr style="vertical-align: top;">
      <th style="width: 100%">Synapse</th>
    </tr>
  </thead>
  <tbody>
    <tr style="vertical-align: top;">
      <td>- SySelect: set the combobox semantics on mount
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2914">#2914</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- SySelect/SyBtnMenu: unique ids per instance for menus and their options
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2887">#2887</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- SyBtnMenu: remove aria-owns from the activator so the open menu is no longer part of the button name
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2868">#2868</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- StatusPage: only emit aria-labelledby when the title is rendered
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2879">#2879</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- Form fields and themes: medium emphasis opacity at 75% and theme tokens instead of hardcoded colors
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2815">#2815</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- FooterBar: improve the background contrast in the AmeliPro theme
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2822">#2822</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- SocialMediaLinks: make the icons readable in the light theme
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2858">#2858</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- FileList: make the « Document facultatif » message readable
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2814">#2814</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- NirField: improve the validation error messages
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2848">#2848</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- ChipList/filters: externalize hardcoded strings and remove quotes from the remove button name
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2847">#2847</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- rgaaSvgFix: add focusable="false" to aria-hidden SVGs for older browsers
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2823">#2823</a>
      </td>
    </tr>
  </tbody>
</table>

### 🔒 Security

<table>
  <thead>
    <tr style="vertical-align: top;">
      <th style="width: 100%">Synapse</th>
    </tr>
  </thead>
  <tbody>
    <tr style="vertical-align: top;">
      <td>- Dependencies: fix the Dependabot alerts on css-what and glob
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2913">#2913</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- Dependencies: fix the Dependabot alerts on cross-spawn, glob and minimatch, and the ws vulnerability
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2874">#2874</a>
      </td>
    </tr>
  </tbody>
</table>

### 🧹 Chore

<table>
  <thead>
    <tr style="vertical-align: top;">
      <th style="width: 100%">Synapse</th>
    </tr>
  </thead>
  <tbody>
    <tr style="vertical-align: top;">
      <td>- CI: run story snippet tests in a dedicated job with a generic test
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2817">#2817</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- Netlify: remove the inert NODE_OPTIONS variable
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2880">#2880</a>
      </td>
    </tr>
  </tbody>
</table>

### 📝 Documentation

<table>
  <thead>
    <tr style="vertical-align: top;">
      <th style="width: 100%">Synapse</th>
    </tr>
  </thead>
  <tbody>
    <tr style="vertical-align: top;">
      <td>- Docs: fix stories and MDX examples (Captcha, SyAutocomplete, NirField, PeriodField, PhoneField)
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2919">#2919</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- Form fields: fix story inconsistencies and copyable snippets
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2864">#2864</a>
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2857">#2857</a>
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2816">#2816</a>
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2812">#2812</a>
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2821">#2821</a>
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2818">#2818</a>
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2813">#2813</a>
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2819">#2819</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- Tables and filters: fix story inconsistencies
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2830">#2830</a>
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2800">#2800</a>
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2866">#2866</a>
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2844">#2844</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- Layout and navigation: fix story imports and snippets
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2860">#2860</a>
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2852">#2852</a>
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2837">#2837</a>
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2803">#2803</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- CopyBtn/FileUpload/FileList: bind args and make snippets copyable
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2806">#2806</a>
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2797">#2797</a>
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2814">#2814</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- Captcha: add a deprecation banner to the documentation
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2870">#2870</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- Storybook: add the Figma panel to stories
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2861">#2861</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- Storybook: add the MCP server to the documentation
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2755">#2755</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- Color mapping: reference version and token changes since v1.0.27
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2883">#2883</a>
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2882">#2882</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- Developer guide: align the theme configuration with the Starter Kit
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2840">#2840</a>
      </td>
    </tr>
  </tbody>
</table>

## v1.2.2 (17-11-2026)

> **⚠️ Changements de comportement**
>
> Ces changements sont des corrections ou des améliorations, mais un projet existant peut devoir adapter son code, ses tests ou ses baselines visuelles.
>
> **SyTextField** ([#2718](https://github.com/assurance-maladie-digital/design-system-v3/pull/2718))
> - **La prop `direction` est supprimée** : elle produisait un attribut HTML invalide sur l'`<input>`. Retirez-la de vos usages ; en TypeScript strict ou avec `strictTemplates`, elle est désormais signalée comme inconnue.
>
> **DatePicker** ([#2748](https://github.com/assurance-maladie-digital/design-system-v3/pull/2748), [#2750](https://github.com/assurance-maladie-digital/design-system-v3/pull/2750), [#2751](https://github.com/assurance-maladie-digital/design-system-v3/pull/2751), [#2787](https://github.com/assurance-maladie-digital/design-system-v3/pull/2787), [#2786](https://github.com/assurance-maladie-digital/design-system-v3/pull/2786))
> - **Plus d'infobulle `title` par défaut** sur le champ : passez `title` explicitement si vous en aviez besoin.
> - **Les règles `custom` reçoivent une `Date` ou une chaîne** selon le mode de saisie : adaptez-les pour gérer les deux types (par exemple avec `parseDate`). Un avertissement `[DatePicker]` en développement signale les règles concernées.
> - **La description du format est en langage naturel** (« jour en 2 chiffres… » au lieu de `DD/MM/YYYY`), et **`hideDetails` s'applique aussi en mode saisie** : mettez à jour les tests qui vérifiaient ces textes ou cette zone.
> - **Validité du `SyForm`** (non cassant) : en mode combiné et en saisie seule, le formulaire devient valide dès que la date saisie est validée, au lieu de rester à `null` jusqu'à la soumission.
>
> **PeriodField** ([#2730](https://github.com/assurance-maladie-digital/design-system-v3/pull/2730))
> - **Les règles par borne passent par des props dédiées** (`customFromRules`, `customToRules`, et leurs variantes `Warning`) : `fieldIdentifier` dans `customRules` s'appliquait en réalité aux deux bornes.
>
> **Captcha** ([#2790](https://github.com/assurance-maladie-digital/design-system-v3/pull/2790))
> - **La prop `required` est respectée, à `true` par défaut** : retirez `:required="false"` si vous comptiez sur un captcha toujours bloquant.
>
> **Validation Vuetify** ([#2723](https://github.com/assurance-maladie-digital/design-system-v3/pull/2723))
> - **Nouvelle prop `validateOn`**, qui remplace `isValidateOnBlur` si les deux sont fournies. Sur `SyTextArea`, les valeurs de `validate-on` déjà présentes sont désormais appliquées.
>
> **SyTable / SyServerTable** ([#2622](https://github.com/assurance-maladie-digital/design-system-v3/pull/2622), [#2739](https://github.com/assurance-maladie-digital/design-system-v3/pull/2739), [#2794](https://github.com/assurance-maladie-digital/design-system-v3/pull/2794))
> - **La pagination utilise des boutons** à la place des liens `<a href="#">` : adaptez les tests E2E et les surcharges CSS qui ciblent `.sy-pagination a`.
> - **La case « Sélectionner toutes les lignes » n'a plus d'`aria-label`** : ciblez-la par son nom accessible (`getByRole('checkbox', { name: 'Sélectionner toutes les lignes' })`).
> - **Le pied de tableau vide est retiré du DOM** avec `hideDefaultFooter`.
>
> **HeaderNavigationBar / HeaderBurgerMenu** ([#2740](https://github.com/assurance-maladie-digital/design-system-v3/pull/2740), [#2795](https://github.com/assurance-maladie-digital/design-system-v3/pull/2795))
> - **Le slot `navigation-menu-content` est rendu dans un `div`** et non plus dans un `ul` : fournissez vous-même la liste autour des `HeaderMenuItem`.
> - **`role="menu"` est retiré du menu burger**, et le menu ne force plus `overflow: auto` sur la page à sa fermeture.
>
> **SyTabs, SyInputSelect, NotificationBar** ([#2792](https://github.com/assurance-maladie-digital/design-system-v3/pull/2792), [#2790](https://github.com/assurance-maladie-digital/design-system-v3/pull/2790), [#2776](https://github.com/assurance-maladie-digital/design-system-v3/pull/2776))
> - **Les libellés de `SyTabs` gardent leur casse dans le DOM** (majuscules appliquées en CSS) : `getByText('TOUS LES VIREMENTS')` devient `getByText('Tous les virements')`.
> - **`SyInputSelect` expose les rôles `button` et `listbox`** au lieu de `menu` / `list`, et son bouton d'effacement est un vrai `<button>`.
> - **Le bouton de fermeture de `NotificationBar` a un nom accessible complet** : avec un `closeBtnText` personnalisé, adaptez les tests qui le ciblent par son nom.
>
> **Ajustements visuels, sans impact sur le code** ([#2729](https://github.com/assurance-maladie-digital/design-system-v3/pull/2729), [#2762](https://github.com/assurance-maladie-digital/design-system-v3/pull/2762), [#2798](https://github.com/assurance-maladie-digital/design-system-v3/pull/2798))
> - Contraste du texte d'aide de `SyTextField`, espacements des champs sur petit écran, alignement du texte d'aide sous un message (`SyTextField`, `SySelect`). Seuls les tests de captures d'écran concernés sont à mettre à jour.

### 🚀 Features

<table>
  <thead>
    <tr style="vertical-align: top;">
      <th style="width: 100%">Synapse</th>
    </tr>
  </thead>
  <tbody>
    <tr style="vertical-align: top;">
      <td>- DatePicker: add the helpText and clearable props
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2783">#2783</a>
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2779">#2779</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- DatePicker: allow disabling the title attribute with title false, and no title by default
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2750">#2750</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- Form fields: add the validateOn prop for Vuetify validation
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2723">#2723</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- PeriodField: add per-bound validation rules (customFromRules, customToRules)
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2730">#2730</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- SyTable/SyServerTable: add the hideCaption prop
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2622">#2622</a>
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2794">#2794</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- SyPagination: add the buttonMode prop
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2622">#2622</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- SyTabs: keep the label case and customize tab colors
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2792">#2792</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- Core: add the @cnamts/synapse/vuetifyOptions entry point for tree shaking
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2719">#2719</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- Types: export the SyValidationRule type
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2773">#2773</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- AmeliproUpload: export the component
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2737">#2737</a>
      </td>
    </tr>
  </tbody>
</table>

### 🔧 Bug Fixes

<table>
  <thead>
    <tr style="vertical-align: top;">
      <th style="width: 100%">Synapse</th>
    </tr>
  </thead>
  <tbody>
    <tr style="vertical-align: top;">
      <td>- SyAutocomplete: reset filtering after selection
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2766">#2766</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- SyAutocomplete: cancel the pending search after selection
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2796">#2796</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- DatePicker: keep the SyForm validity in sync after typing a date
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2786">#2786</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- DatePicker: fall back to a formatted string for custom rules and add dev warnings
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2751">#2751</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- PeriodField: apply custom rules to the targeted bound only
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2730">#2730</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- Captcha: respect the required prop
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2790">#2790</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- SyTextField: remove the invalid direction attribute
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2718">#2718</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- SyTextField/SySelect: align the help text under the field when a message is shown
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2798">#2798</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- SyTable/SyServerTable: remove the empty footer with hideDefaultFooter
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2739">#2739</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- HeaderBurgerMenu: preserve the page overflow
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2795">#2795</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- RatingPicker: align the emotion picker focus style with the design
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2731">#2731</a>
      </td>
    </tr>
  </tbody>
</table>

### ♿ Accessibility

<table>
  <thead>
    <tr style="vertical-align: top;">
      <th style="width: 100%">Synapse</th>
    </tr>
  </thead>
  <tbody>
    <tr style="vertical-align: top;">
      <td>- SyTable: accessibility (headers, pagination buttons, status announcements, column resizing)
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2622">#2622</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- SyServerTable: align accessibility with SyTable
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2794">#2794</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- SyTextField: improve the contrast of the help text, prefix, suffix and floating label
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2729">#2729</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- HeaderNavigationBar: remove the empty heading from the mobile menu
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2740">#2740</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- DatePicker: announce that activating the field opens a calendar
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2774">#2774</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- DatePicker: make keyboard focus reliable when changing months
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2784">#2784</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- DatePicker: add an accessible name to the years list region
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2775">#2775</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- DateTextInput: describe the date format in natural language
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2748">#2748</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- DateTextInput: clarify the accessible description of date range formats
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2787">#2787</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- SyInputSelect: ARIA roles, accessible name, clear button and keyboard support
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2790">#2790</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- NotificationBar: give the close button a complete accessible name
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2776">#2776</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- Form fields: reduce spacing on small screens to avoid truncated labels
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2762">#2762</a>
      </td>
    </tr>
  </tbody>
</table>

### 🔒 Security

<table>
  <thead>
    <tr style="vertical-align: top;">
      <th style="width: 100%">Synapse</th>
    </tr>
  </thead>
  <tbody>
    <tr style="vertical-align: top;">
      <td>- Security: update minimatch
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2732">#2732</a>
      </td>
    </tr>
  </tbody>
</table>

### 🧹 Chore

<table>
  <thead>
    <tr style="vertical-align: top;">
      <th style="width: 100%">Synapse</th>
    </tr>
  </thead>
  <tbody>
    <tr style="vertical-align: top;">
      <td>- Chore: integrate knip and remove dead code
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2624">#2624</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- Chore: upgrade @stylistic/eslint-plugin from 2.9.0 to 5.10.0
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2687">#2687</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- Chore: update cypress-image-snapshot to v11
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2741">#2741</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- Chore: run story snippet tests on demand, outside the CI
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2771">#2771</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- Chore: one release alert file per change
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2753">#2753</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- CopyBtn: use ariaLabel instead of label in tests
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2743">#2743</a>
      </td>
    </tr>
  </tbody>
</table>

### 📝 Documentation

<table>
  <thead>
    <tr style="vertical-align: top;">
      <th style="width: 100%">Synapse</th>
    </tr>
  </thead>
  <tbody>
    <tr style="vertical-align: top;">
      <td>- Docs: fix copyable code examples in stories (missing imports, typed refs)
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2789">#2789</a>
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2776">#2776</a>
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2793">#2793</a>
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2756">#2756</a>
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2725">#2725</a>
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2718">#2718</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- Form fields: fix the form field documentation and validation stories
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2790">#2790</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- SyCheckBoxGroup: improve documentation
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2773">#2773</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- SyAutocomplete: improve documentation
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2769">#2769</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- SySelect: fix documentation and type the value in the MobileAccessibilityGuideline story
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2758">#2758</a>
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2788">#2788</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- SyInputSelect: update imports and types in stories
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2761">#2761</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- PasswordField: fix story inconsistencies
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2749">#2749</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- NirField: align controls, snippets and messages, and add valid NIR examples
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2765">#2765</a>
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2746">#2746</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- DatePicker: add an accessibility notice on calendar use and fix NoCalendar descriptions encoding
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2764">#2764</a>
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2781">#2781</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- MonthPicker/LunarCalendar: improve validation stories
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2763">#2763</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- ErrorPage: fix story inconsistencies
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2684">#2684</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- Accessibility: recommend avoiding disabled form fields
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2780">#2780</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- Doc: improve the release page
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2721">#2721</a>
      </td>
    </tr>
  </tbody>
</table>

## v1.2.1 (27-10-2026)

> **⚠️ Changements de comportement**
>
> Ces changements sont des corrections, mais un projet existant peut les percevoir comme des régressions.
>
> **DatePicker** ([#2665](https://github.com/assurance-maladie-digital/design-system-v3/pull/2665), [#2685](https://github.com/assurance-maladie-digital/design-system-v3/pull/2685))
> - **`update:modelValue` émet `null` dès que la saisie est invalide ou incomplète** (format invalide, date non parsable, plage incomplète, saisie partiellement effacée). Avant, le modèle gardait la dernière valeur valide et se désynchronisait du texte affiché.
> - **`date-selected` n'est émis que pour une sélection complète** : il ne l'est plus quand seule la première borne d'une plage est saisie au clavier.
>
> **Sélecteurs : valeurs `0` et `false`** ([#2689](https://github.com/assurance-maladie-digital/design-system-v3/pull/2689))
> - **`0` et `false` sont des choix valides**, et non plus une absence de valeur, dans `SyAutocomplete`, `SySelect`, `SyRadioGroup`, `SelectBtnField` et `SyCheckBoxGroup`. Avec `required`, choisir une option de valeur `false` n'affiche plus le message « requis ». Une règle `required` passée dans `customRules` refuse toujours `false`, sauf avec la nouvelle option `allowFalse`.
>
> **SyTable / SyServerTable** ([#2630](https://github.com/assurance-maladie-digital/design-system-v3/pull/2630))
> - **Les colonnes épinglées et les cases à cocher n'imposent plus leur style** par des styles inline ou des `!important` : ils se personnalisent avec des variables CSS (`--sy-table-pinned-cell-bg`, `--sy-table-row-bg`, `--sy-table-checkbox-color`…). Remplacez vos surcharges en `!important` par ces variables.
> - **Le zébrage `striped` s'applique à toute la ligne**, cellules épinglées comprises, et une ombre signale le contenu masqué dès qu'un tableau est plus large que son conteneur.

### 🚀 Features

<table>
  <thead>
    <tr style="vertical-align: top;">
      <th style="width: 100%">Synapse</th>
    </tr>
  </thead>
  <tbody>
    <tr style="vertical-align: top;">
      <td>- DatePicker: add the validateWithReturnFormat prop to validate custom rules with the return format
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2685">#2685</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- SyTable/SyServerTable: customize pinned columns and checkboxes with CSS variables
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2630">#2630</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- SyTable/SyServerTable: show a horizontal scroll indicator when the table overflows
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2630">#2630</a>
      </td>
    </tr>
  </tbody>
</table>

### 🔧 Bug Fixes

<table>
  <thead>
    <tr style="vertical-align: top;">
      <th style="width: 100%">Synapse</th>
    </tr>
  </thead>
  <tbody>
    <tr style="vertical-align: top;">
      <td>- DatePicker: prevent duplicate model emissions and emit null on invalid or incomplete dates
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2665">#2665</a>
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2685">#2685</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- Form components: treat 0 and false as valid values
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2689">#2689</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- SyTable/SyServerTable: fix the multi-sort indicator in the header
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2694">#2694</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- VBtn: render the overlay behind the content using isolation
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2697">#2697</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- SyTabs: change the inactive tab base color
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2696">#2696</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- FileList: fix the SyIcon picto color
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2672">#2672</a>
      </td>
    </tr>
  </tbody>
</table>

### ♿ Accessibility

<table>
  <thead>
    <tr style="vertical-align: top;">
      <th style="width: 100%">Synapse</th>
    </tr>
  </thead>
  <tbody>
    <tr style="vertical-align: top;">
      <td>- SyServerTable: associate the rows per page selector with its visible label
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2686">#2686</a>
      </td>
    </tr>
  </tbody>
</table>

### 🔒 Security

<table>
  <thead>
    <tr style="vertical-align: top;">
      <th style="width: 100%">Synapse</th>
    </tr>
  </thead>
  <tbody>
    <tr style="vertical-align: top;">
      <td>- Security: update Node to 22.23.4
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2714">#2714</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- Security: update happy-dom, vite, undici and fast-uri
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2705">#2705</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- Security: update Storybook to 10.6.3 and plugins
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2702">#2702</a>
      </td>
    </tr>
  </tbody>
</table>

### 🧹 Chore

<table>
  <thead>
    <tr style="vertical-align: top;">
      <th style="width: 100%">Synapse</th>
    </tr>
  </thead>
  <tbody>
    <tr style="vertical-align: top;">
      <td>- Chore: remove the engines field, Node and pnpm versions are set by the consuming project
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- Chore: upgrade axe-core from 4.13.0 to 4.14.0
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2674">#2674</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- Chore: add the contract change documentation requirement to the PR template
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2673">#2673</a>
      </td>
    </tr>
  </tbody>
</table>

### 📝 Documentation

<table>
  <thead>
    <tr style="vertical-align: top;">
      <th style="width: 100%">Synapse</th>
    </tr>
  </thead>
  <tbody>
    <tr style="vertical-align: top;">
      <td>- PhoneField: make validation story controls effective and fix descriptions
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2707">#2707</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- SyTextArea: fix stories
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2680">#2680</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- SelectBtnField: standardize stories with the v-bind pattern and add action tracking
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2676">#2676</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- Doc: improve SyTextArea study
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2700">#2700</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- Doc: improve release banner
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2671">#2671</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- Doc: fix a11y components page
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2670">#2670</a>
      </td>
    </tr>
  </tbody>
</table>

## v1.2.0 (19-10-2026)

> **⚠️ Changements de comportement**
>
> Ces changements sont des corrections, mais un projet existant peut les percevoir comme des régressions. Vérifiez vos formulaires après la montée de version.
>
> Ils font suite à la finalisation de la validation des formulaires (`SyForm` et champs de formulaire), engagée depuis la v1.0.24. Nous avons testé tous les cas qui nous semblaient utiles aux projets, mais il est possible que certains nous aient échappé : n'hésitez pas à nous [signaler](https://github.com/assurance-maladie-digital/design-system-v3/issues) tout comportement inattendu.
>
> **SyForm** ([#2434](https://github.com/assurance-maladie-digital/design-system-v3/pull/2434), [#2616](https://github.com/assurance-maladie-digital/design-system-v3/pull/2616))
> - **Erreurs injectées (`error-messages`, `has-error`) :** elles bloquent maintenant la soumission. Retirez l'erreur quand l'utilisateur corrige la valeur (`@update:model-value="serverErrors = []"`), sinon le formulaire reste bloqué. Le `validateOnSubmit()` du champ renvoie aussi `false`, y compris avec `disable-error-handling`. Un `has-error` utilisé seulement pour la mise en forme bloque aussi la soumission.
> - **`v-model` du formulaire :** il vaut `null` tant qu'aucune erreur n'est affichée, au lieu de `false`. Si vous testez `valid === false` (bouton de soumission, garde), un formulaire invalide passe : comparez à `true` (`:disabled="valid !== true"`).
> - **Formulaire sans champ Synapse :** il ne vaut plus `true` d'office. Un `SyForm` qui ne contient que des composants Vuetify natifs suit maintenant leur validité.
> - **`SyInputSelect` requis vide :** il bloque désormais la soumission.
> - **Champs Vuetify `disabled` :** ils sont ignorés par la validation du `SyForm`.
> - **Uniquement si vous lisez `validate().errors` :** l'`id` des champs en `use-vuetify-validation` devient `<label>-<id>` au lieu de `<label>`.
>
> **Champs de formulaire**
> - **`PhoneField` ([#2616](https://github.com/assurance-maladie-digital/design-system-v3/pull/2616)) et `LunarCalendar` ([#2662](https://github.com/assurance-maladie-digital/design-system-v3/pull/2662)) appliquent `use-vuetify-validation`.** La prop était ignorée et la validation Synapse s'appliquait. Désormais, seules les `rules` sont évaluées : `required` n'ajoute que l'indication visuelle et ARIA, et les contrôles intégrés (format, `min-year` / `max-year`…) ne s'appliquent plus. Ajoutez les règles correspondantes dans `rules`. En développement, un avertissement console signale un champ `required` sans règle dans `rules`.
> - **`SySelect` affiche son message « requis » à la soumission** ([#2616](https://github.com/assurance-maladie-digital/design-system-v3/pull/2616)). Avant, seule la bordure passait en rouge.
> - **`SyTextArea` inclut le libellé du champ dans son message « requis »** ([#2655](https://github.com/assurance-maladie-digital/design-system-v3/pull/2655)).
> - **`DatePicker` : une date incomplète est refusée au blur et à la soumission** ([#2616](https://github.com/assurance-maladie-digital/design-system-v3/pull/2616)). Avant, effacer une partie d'une date valide laissait soumettre l'ancienne date. Le message « Format de date invalide (…) » s'affiche désormais, y compris en mode combiné, où « La date est requise. » s'affichait à la place.
> - **`NirField` : la clé n'est plus requise quand elle est masquée** (`display-key="false"`) ([#2616](https://github.com/assurance-maladie-digital/design-system-v3/pull/2616)).
> - **Mode Vuetify : une règle qui renvoie `false` affiche « La valeur est invalide. »** ([#2616](https://github.com/assurance-maladie-digital/design-system-v3/pull/2616)), au lieu de passer le champ en erreur sans message.

### 🚀 Features

<table>
  <thead>
    <tr style="vertical-align: top;">
      <th style="width: 100%">Synapse</th>
    </tr>
  </thead>
  <tbody>
    <tr style="vertical-align: top;">
      <td>- SyForm: preserve the tri-state validity and improve validation
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2434">#2434</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- SyForm: export the ValidationOptions type
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2653">#2653</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- NotificationBar: add interaction tokens (hover and pressed states)
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2602">#2602</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- SyCheckBoxGroup: add error, warning and success colors on the selection control
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2603">#2603</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- SyInputSelect: add disabled prop
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2616">#2616</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- Date rules: accept a Date as reference (notBeforeDate, notAfterDate, dateExact) and the noWeekend / noBeforeToday aliases
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2616">#2616</a>
      </td>
    </tr>
  </tbody>
</table>

### 🔧 Bug Fixes

<table>
  <thead>
    <tr style="vertical-align: top;">
      <th style="width: 100%">Synapse</th>
    </tr>
  </thead>
  <tbody>
    <tr style="vertical-align: top;">
      <td>- LunarCalendar: support Vuetify validation (use-vuetify-validation and rules)
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2662">#2662</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- DatePicker: fix weekend detection when the dayjs locale is not English
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2657">#2657</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- DatePicker: pass the disable-error-handling prop to the text field for DateTextInput
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2647">#2647</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- SyTextArea: include the field label in the required message
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2655">#2655</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- HeaderToolbar: clear the focus timeout on unmount and add a regression test
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2654">#2654</a>
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2656">#2656</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- SyForm: parent errors (error-messages, has-error) now invalidate the form, and other validation fixes
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2616">#2616</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- SyTable/SyServerTable: fix header shift when filtering
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2595">#2595</a>
      </td>
    </tr>
  </tbody>
</table>

### ♿ Accessibility

<table>
  <thead>
    <tr style="vertical-align: top;">
      <th style="width: 100%">Synapse</th>
    </tr>
  </thead>
  <tbody>
    <tr style="vertical-align: top;">
      <td>- SubHeader: fix RGAA issues
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2644">#2644</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- HeaderToolbar: fix accessibility issues and add RGAA tests
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2628">#2628</a>
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2611">#2611</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- CopyBtn: fix accessibility and update documentation
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2607">#2607</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- MonthPicker: fix axe accessibility issues
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2597">#2597</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- ExternalLinks: fix accessibility issues
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2596">#2596</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- LangBtn: implement ARIA listbox pattern and RGAA compliance
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2589">#2589</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- DataListItem: add RGAA tests
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2623">#2623</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- HeaderNavigationBar: add accessibility tests and documentation
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2552">#2552</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- SyBtnMenu: fix axe accessibility test
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2573">#2573</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- ToolbarContainer: add landmark tests
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2588">#2588</a>
      </td>
    </tr>
  </tbody>
</table>

### 🔒 Security

<table>
  <thead>
    <tr style="vertical-align: top;">
      <th style="width: 100%">Synapse</th>
    </tr>
  </thead>
  <tbody>
    <tr style="vertical-align: top;">
      <td>- Security: audit and fixes (SySelect: sanitize item HTML)
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2626">#2626</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- Security: update pdfjs-dist to v6
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2635">#2635</a>
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2615">#2615</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- Security: force handlebars &gt;=4.7.10
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2625">#2625</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- Security: update undici
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2613">#2613</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- Security: update fast-uri
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2600">#2600</a>
      </td>
    </tr>
  </tbody>
</table>

### 🧹 Chore

<table>
  <thead>
    <tr style="vertical-align: top;">
      <th style="width: 100%">Synapse</th>
    </tr>
  </thead>
  <tbody>
    <tr style="vertical-align: top;">
      <td>- Chore: update Node 22 and pnpm 10.33
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2617">#2617</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- Chore: update dev dependencies (happy-dom, sass-embedded, @vue/tsconfig, parse5, eslint-plugin-vuejs-accessibility, @vitejs/plugin-vue)
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2638">#2638</a>
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2375">#2375</a>
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1898">#1898</a>
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1899">#1899</a>
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2636">#2636</a>
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1278">#1278</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- HeaderToolbar: fix Vuetify instance conflicts in tests
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2659">#2659</a>
      </td>
    </tr>
  </tbody>
</table>

### 📝 Documentation

<table>
  <thead>
    <tr style="vertical-align: top;">
      <th style="width: 100%">Synapse</th>
    </tr>
  </thead>
  <tbody>
    <tr style="vertical-align: top;">
      <td>- SyForm: improve validation documentation
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2653">#2653</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- Doc: add roadmap page
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2598">#2598</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- Doc: improve roadmap page
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2645">#2645</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- Doc: update accessibility progress page
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2621">#2621</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- Doc: fix accessibility pre-audit documentation
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2606">#2606</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- Doc: add advanced eco-design practices for front-end development and UI/UX
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2618">#2618</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- Doc: add study template
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2629">#2629</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- SyRadioGroup/SyCheckBoxGroup: show validation messages on load in validation stories
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2660">#2660</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- SyCheckBoxGroup: update validation story labels to match validation requirements
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2651">#2651</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- MonthPicker: remove showSuccessMessages from the Vuetify validation story
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2658">#2658</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- PasswordField: add missing showSuccessMessages prop in WithSuccess story
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2652">#2652</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- DatePicker/NirField: improve reset buttons and initial values in validation stories
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2650">#2650</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- DatePicker: add modelValue to WithError story and custom render function
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2649">#2649</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- DatePicker: bind disable-error-handling as boolean prop in validation stories
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2648">#2648</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- SyTextField: enable the accessibility tab on all stories
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2599">#2599</a>
      </td>
    </tr>
  </tbody>
</table>

## v1.1.6 (28-09-2026)

<table>
  <thead>
    <tr style="vertical-align: top;">
      <th style="width: 100%">Synapse</th>
    </tr>
  </thead>
  <tbody>
    <tr style="vertical-align: top;">
      <td>- LogoBrandSection: improve routing
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2586">#2586</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- SubHeader: improve accessibility and add tests/documentation
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2584">#2584</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- HeaderBar/FooterBar: remove source dimensions for RGAA compliance
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2585">#2585</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- SyTabs: fix slots and improve stories
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2580">#2580</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- LunarCalendar: add custom rules + add stories/tests
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2583">#2583</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- DatePicker: fix date translations
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2576">#2576</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- DatePicker: fix date translations and caret color
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2576">#2576</a>
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2575">#2575</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- Chore: update eslint-plugin-vue from v9 to v10
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2516">#2516</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- Chore: clean package
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2549">#2549</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- SyTable/SyServerTable : filters fix 0 number value
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2560">#2560</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- DatePicker: add validation
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2499">#2499</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- SyTable/SyserverTable: fix table caption
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2559">#2559</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- Chore: add visual tests workflow triggers for design tokens and dependencies
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2553">#2553</a>
      </td>
    </tr>
  </tbody>
</table>

## v1.1.5 (08-09-2026)

<table>
  <thead>
    <tr style="vertical-align: top;">
      <th style="width: 100%">Synapse</th>
    </tr>
  </thead>
  <tbody>
    <tr style="vertical-align: top;">
      <td>- SyBtnMenu: fix button colors
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2536">#2536</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- SyTable/SyServerTable: fix items per page after table update
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2538">#2538</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- SyTable/SyServerTable: improve documentation
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2525">#2525</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- Doc: improve page Suivi des composants
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2534">#2534</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- Doc: improve page Bonnes pratiques d'écoconception
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2529">#2529</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- FilePreview: fix pdf display on android and improve documentation and accessibility
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2527">#2527</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- SyTable/SyServerTable: fix elements per page display
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2524">#2524</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- SyTable/SyServerTable: add individual configuration for filters
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2490">#2490</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- Security: update plugin postcss
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2520">#2520</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- SkipLink: add support for multiple skip links and enhance accessibility
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2515">#2515</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- SyIcon: improve documentation
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2483">#2483</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- DatePicker: standardize labels and placeholders with format hints across documentation
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2513">#2513</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- Forms: improve input borders for accessibility
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2471">#2471</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- PaginatedTable: add locales support for accessibility labels
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2505">#2505</a>
      </td>
    </tr>
  </tbody>
</table>

## v1.1.4 (25-08-2026)

<table>
  <thead>
    <tr style="vertical-align: top;">
      <th style="width: 100%">Synapse</th>
    </tr>
  </thead>
  <tbody>
    <tr style="vertical-align: top;">
      <td>- useTableAria: fix memory leak by clearing the elementsWithListeners registry on each updateHeaderAria
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2507">#2507</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- Table: add radio selection in single-selection mode
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2494">#2494</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- SyRadioGroup: inherit attributes
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2493">#2493</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- DatePicker: improve the Required story labels and use separate v-model refs
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2511">#2511</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- DatePicker: improve visual tests
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2495">#2495</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- VBtn: add documentation and a destructive version
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2492">#2492</a>
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2464">#2464</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- Accordion / SyAlert: add density prop
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2482">#2482</a>
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2478">#2478</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- VBtn: improve interactions
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2435">#2435</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- Tables: fix display
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2465">#2465</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- Security: fix fast-uri
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2463">#2463</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- Tooling: enforce no-console, improve tests warnings, and document dependency patches
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2501">#2501</a>
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2498">#2498</a>
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2500">#2500</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- CI / documentation: add contribution guidelines and fix Arial font installation
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2502">#2502</a>
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2488">#2488</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- UserMenuBtn: improve responsive behavior and accessibility
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2470">#2470</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- NotificationBar: adjust positioning styles
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2472">#2472</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- SocialMediaLinks / ExternalLinks / CookieBanner / FileUpload / FilePreview / DownloadBtn / DialogBox / LangBtn / BackToTopBtn / BackBtn / NotificationBar: add interactions
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2480">#2480</a>
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2479">#2479</a>
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2477">#2477</a>
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2474">#2474</a>
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2476">#2476</a>
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2475">#2475</a>
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2469">#2469</a>
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2473">#2473</a>
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2467">#2467</a>
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2466">#2466</a>
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2472">#2472</a>
      </td>
    </tr>
  </tbody>
</table>

## v1.1.3 (03-08-2026)

<table>
  <thead>
    <tr style="vertical-align: top;">
      <th style="width: 50%">Synapse</th>
      <th style="width: 50%">Amelipro</th>
    </tr>
  </thead>
  <tbody>
    <tr style="vertical-align: top;">
      <td>- DatePicker: improve accessibility and documentation
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2456">#2456</a>
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2460">#2460</a>
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2457">#2457</a>
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2452">#2452</a>
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2446">#2446</a>
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2437">#2437</a>
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2433">#2433</a>
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2429">#2429</a>
      </td>
      <td>- Migration: improve migration components list
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2453">#2453</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- Documentation: improve select components page and documentation
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2459">#2459</a>
      </td>
      <td></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- Tooltips: improve accessibility
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2448">#2448</a>
      </td>
      <td></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- LogoBrandSection / HeaderLogo: improve accessibility
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2443">#2443</a>
      </td>
      <td></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- Documentation: improve eco-conception pages
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2432">#2432</a>
      </td>
      <td></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- SySelect: fix selection display when items is a string array
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2425">#2425</a>
      </td>
      <td></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- Components: add all static texts on locales
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2404">#2404</a>
      </td>
      <td></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- Documentation: add a page to explain how to test prelease version
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2409">#2409</a>
      </td>
      <td></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- Security: fix fast-uri plugin
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2423">#2423</a>
      </td>
      <td></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- SyTextArea: fix success/warning color text
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2419">#2419</a>
      </td>
      <td></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- SyCheckbox: add multiple option
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2410">#2410</a>
      </td>
      <td></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- Vbtn : fix color override by theme
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2414">#2414</a>
      </td>
      <td></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- SyTextArea/DialogBox : expose some Vuetify props (rows & auto-grow)
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2415">#2415</a>
      </td>
      <td></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- Components : improve focus display
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2383">#2383</a>
      </td>
      <td></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- BackBtn : add option to set a custom color for text and icon
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2406">#2406</a>
      </td>
      <td></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- Plugins : fix pdfjs version for node 20
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2407">#2407</a>
      </td>
      <td></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- Optimisation : replace Math.random() to useId() in components
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2402">#2402</a>
      </td>
      <td></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- Accordion: add overflow auto to open content for better visibility
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2401">#2401</a>
      </td>
      <td></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- Tokens: add some missing exports
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2395">#2395</a>
      </td>
      <td></td>
    </tr>
  </tbody>
</table>

## v1.1.2 (15-07-2026)

<table>
  <thead>
    <tr style="vertical-align: top;">
      <th style="width: 50%">Synapse</th>
      <th style="width: 50%">Amelipro</th>
    </tr>
  </thead>
  <tbody>
    <tr style="vertical-align: top;">
      <td>- RatingPicker: improve aceessibility
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2389">#2389</a>
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2335">#2335</a>
      </td>
      <td>- Tokens: improve colors
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2371">#2371</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- Core: move mdijs to peerDependancies for optimisation with the SK
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2350">#2350</a>
      </td>
      <td>- Accordion: add options right icon and compact mode (in all themes)
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2356">#2356</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- Logo: optimize display
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2359">#2359</a>
      </td>
      <td>- RatingPicker: add AP theme
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2352">#2352</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- SyCheckBoxGroup: fix validation for an empty array on multiple
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2380">#2380</a>
      </td>
      <td>- ExternalLinks: add AP theme
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2339">#2339</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- SyCheckbox: improve accessibility
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2366">#2366</a>
      </td>
      <td>- SyBtnMenu: add AP theme
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2349">#2349</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- TableToolbar: improve documentation
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2326">#2326</a>
      </td>
      <td>- SyInputSelect: add AP theme
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2348">#2348</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- FilePreview: add readonly + mandatory options (pdf.js)
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2344">#2344</a>
      </td>
      <td>- DataList: add AP theme
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2343">#2343</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- SyTable/SyServerTable: add row editing + global editing actions
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2338">#2338</a>
      </td>
      <td>- DataListGroup: add AP theme
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2345">#2345</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- Documentation: update eco-conception pages
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2357">#2357</a>
      </td>
      <td>- PeriodField: add AP theme
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2340">#2340</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- Documentation: update storybook to v10
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2354">#2354</a>
      </td>
      <td>- CookieBanner: add AP theme
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2336">#2336</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- Documentation: update storybook to v10
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2354">#2354</a>
      </td>
      <td>- LangBtn: add AP theme
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2334">#2334</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- Documentation: update storybook to v10
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2354">#2354</a>
      </td>
      <td>- Backbtn: add AP theme
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2337">#2337</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- Documentation: add component versioning page (Suivi des composants)
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2330">#2330</a>
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2378">#2378</a>
      </td>
      <td>- ContextualMenu: add AP theme
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2324">#2324</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- Documentation: improve tokens pages
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2353">#2353</a>
      </td>
      <td>- SocialmediaLinks: add AP theme
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2351">#2351</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- Documentation: improve tokens pages
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2353">#2353</a>
      </td>
      <td>- SocialmediaLinks: add AP theme
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2351">#2351</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- Documentation: improve validation pages
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2333">#2333</a>
      </td>
      <td>- FileList: add AP theme
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2347">#2347</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- Documentation: improve accessibity advancement page
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2327">#2327</a>
      </td>
      <td>- CollapsibleList: add AP theme
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2342">#2342</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- Documentation: improve accessibity advancement page
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2327">#2327</a>
      </td>
      <td>- SubHeader: add AP theme
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2332">#2332</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- Documentation: improve Guide du dev section and migration pages
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2318">#2318</a>
      </td>
      <td>- FileUpload: add AP theme
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2322">#2322</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- NirField: improve autofocus accessibility
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2303">#2303</a>
      </td>
      <td>- RangeField: add AP theme
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2319">#2319</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- Documentation: display version badges in components pages
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2308">#2308</a>
      </td>
      <td></td>
    </tr>
  </tbody>
</table>

## v1.1.1 (23-06-2026)

<table>
  <thead>
    <tr style="vertical-align: top;">
      <th style="width: 50%">Synapse</th>
      <th style="width: 50%">Amelipro</th>
    </tr>
  </thead>
  <tbody>
    <tr style="vertical-align: top;">
      <td>- Documentation: improve tokens documentation
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2304">#2304</a>
      </td>
      <td>- AmeliproAccordionFrieze: decommissionate component for VSlideGroup
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2294">#2294</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- NirField: fix custom rules precedence + improve documentation
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2291">#2291</a>
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2302">#2302</a>
      </td>
      <td>- ServiceMenu: decommissionate component for VNavigationDrawer
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2288">#2288</a>
      </td>
    </tr>
     <tr style="vertical-align: top;">
      <td>- DialogBox: add scrollable prop
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2263">#2263</a>
      </td>
      <td>- AmeliproFirstLogin: decommissionate component for DialogBox
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2296">#2296</a>
      </td>
     </tr>
     <tr style="vertical-align: top;">
      <td>- FilterSideBar: add title prop
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2264">#2264</a>
      </td>
      <td>- AmeliproAccordionResult: decommissionate component for Accordion
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2298">#2298</a>
      </td>
     </tr>
     <tr style="vertical-align: top;">
      <td>- SelectBtnField: improve validation
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2269">#2269</a>
      </td>
      <td>- AmeliproPatientLogin: decommissionate component for VCard/VBtn/SyTextField/SyIcon/SySelect
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2297">#2297</a>
      </td>
     </tr>
     <tr style="vertical-align: top;">
      <td>- Captcha: improve validation
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2234">#2234</a>
      </td>
      <td>- AmeliproAccordionList: decommissionate component for SyTable
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2295">#2295</a>
      </td>
     </tr>
     <tr style="vertical-align: top;">
      <td>- MonthPicker: improve validation
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2180">#2180</a>
      </td>
      <td>- AmeliproPostalAdressField: decommissionate component for SyTextField/SySelect
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2293">#2293</a>
      </td>
     </tr>
     <tr style="vertical-align: top;">
      <td>- SyCheckBox: improve validation
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2265">#2265</a>
      </td>
      <td>- UserInformationSummary: decommissionate component for PageContainer
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2292">#2292</a>
      </td>
     </tr>
     <tr style="vertical-align: top;">
      <td>- PhoneField: improve validation
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2205">#2205</a>
      </td>
      <td>- AmeliproPatientBanner: decommissionate component for VCard/VBtn/VTooltip/CopyBtn/SySelect
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2285">#2285</a>
      </td>
     </tr>
     <tr style="vertical-align: top;">
      <td>- LunarCalendar: add validation
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2255">#2255</a>
      </td>
      <td>- Uploadworkflow: add AP theme
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2286">#2286</a>
      </td>
     </tr>
     <tr style="vertical-align: top;">
      <td>- SyCheckBoxGroup: improve validation
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2260">#2260</a>
      </td>
      <td>- AmeliproPatientBanner: decommissionate component for VCard
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2284">#2284</a>
      </td>
     </tr>
     <tr style="vertical-align: top;">
      <td>- Optimisation: delete unused imports on some components
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2267">#2267</a>
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2271">#2271</a>
      </td>
      <td>- AmeliproPageLayout: decommissionate component for PageContainer
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2259">#2259</a>
      </td>
     </tr>
     <tr style="vertical-align: top;">
      <td>- Core: CI optimisation
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2261">#2261</a>
      </td>
      <td>- UserMenuBtn: add AP theme
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2280">#2280</a>
      </td>
     </tr>
     <tr style="vertical-align: top;">
      <td></td>
      <td>- AmeliproCarousel: decommissionate component for VCarousel
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2250">#2250</a>
      </td>
     </tr>
     <tr style="vertical-align: top;">
      <td></td>
      <td>- AmeliproOnBoarding: decommissionate component for DialogBox
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2251">#2251</a>
      </td>
     </tr>
     <tr style="vertical-align: top;">
      <td></td>
      <td>- StructureMenu: decommissionate component for DialogBox/NotificationBar/VSwitch/VTooltip
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2268">#2268</a>
      </td>
     </tr>
     <tr style="vertical-align: top;">
      <td></td>
      <td>- AmeliproMultipleFoldingCard: decommissionate component for Accordion
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2273">#2273</a>
      </td>
     </tr>
     <tr style="vertical-align: top;">
      <td></td>
      <td>- AmeliproNumberedCard: decommissionate component for VCard
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2278">#2278</a>
      </td>
     </tr>
     <tr style="vertical-align: top;">
      <td></td>
      <td>- AmeliproStateTile: decommissionate component for VCard
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2279">#2279</a>
      </td>
     </tr>
     <tr style="vertical-align: top;">
      <td></td>
      <td>- AmeliproTileBtn: decommissionate component for VCard
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2281">#2281</a>
      </td>
     </tr>
  </tbody>
</table>

## v1.1.0 (10-06-2026)

<table>
  <thead>
    <tr style="vertical-align: top;">
      <th style="width: 50%">Synapse</th>
      <th style="width: 50%">Amelipro</th>
    </tr>
  </thead>
  <tbody>
    <tr style="vertical-align: top;">
      <td>- Documentation: improve eco-conception documentation
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2213">#2213</a>
      </td>
      <td>- AmeliproIllustratedDataTile: depreciate component to VCard
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2252">#2252</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- PasswordField: improve validation
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2175">#2175</a>
      </td>
      <td>- AmeliproFilePreview: depreciate component to FilePreview
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2246">#2246</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- FilterSideBar: fix emit issues
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2245">#2245</a>
      </td>
      <td>- AmeliproTransmission: depreciate component to VCard
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2242">#2242</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- Core: update Vitest to v4 + delete node 18 support
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2238">#2238</a>
      </td>
      <td>- AmeliproTransmission: depreciate component to VCard
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2242">#2242</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- SyTextField: fix number type issues + improve documentation (validation)
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2247">#2247</a>
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2181">#2181</a>
      </td>
      <td>- AmeliproCallBack: depreciate component to NotificationBar
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2240">#2240</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- SearchListField: move component from Formulaires to Filters on documentation
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2239">#2239</a>
      </td>
      <td>- Captcha: add AP theme
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2243">#2243</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- Validation: success message false by default on form components
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2231">#2231</a>
      </td>
      <td>- AmeliproStepper: depreciate component to VStepper
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2243">#2243</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- SySelect: improve accessibility (css)
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2232">#2232</a>
      </td>
      <td>- PasswordField: add AP theme
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2236">#2236</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- NirField: improve validation
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2228">#2228</a>
      </td>
      <td>- SearchListField: add AP theme
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2241">#2241</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- Core: add some Cypress tests
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2203">#2203</a>
      </td>
      <td>- SyTable / SyServerTable / PaginatedTable: add AP theme
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2225">#2225</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- Documentation: improve colors pages
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2224">#2224</a>
      </td>
      <td>- SyTable / SyServerTable / PaginatedTable: add AP theme
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2225">#2225</a>
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2186">#2186</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td></td>
      <td>- SyTextArea: add AP theme
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2206">#2206</a>
      </td>
    </tr>
  </tbody>
</table>

## v1.0.27 (26-05-2026)

<table>
  <thead>
    <tr style="vertical-align: top;">
      <th style="width: 50%">Synapse</th>
      <th style="width: 50%">Amelipro</th>
    </tr>
  </thead>
  <tbody>
    <tr style="vertical-align: top;">
      <td>- SyTextArea: improve validation
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2195">#2195</a>
      </td>
      <td>- PhoneField: add AP theme
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2197">#2197</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- FilterSideBar: remove redundant click handler on apply button
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2211">#2211</a>
      </td>
      <td>- TableToolbar: add AP theme
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2183">#2183</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- SyTextField: improve documentation (WithTooltip) 
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2193">#2193</a>
      </td>
      <td>- SelectBtnField: add AP theme
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2171">#2171</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- SySelect: improve validation 
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2174">#2174</a>
      </td>
      <td>- BackToTopBtn: add AP theme
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2182">#2182</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- Core: improve tokens 
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2164">#2164</a>
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2200">#2200</a>
      </td>
      <td></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- Filters: improve period filter
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2191">#2191</a>
      </td>
      <td></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- SyAutocomplete: improve validation and add prepend item slot
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2169">#2169</a>
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2176">#2176</a>
      </td>
      <td></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- DateTextInput: fix autoClamp default value and prevent double model emission on blur
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2189">#2189</a>
      </td>
      <td></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- SyTable/SyServerTable: add hideDefaultFooter prop
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2184">#2184</a>
      </td>
      <td></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- SyRadioGroup: improve validation
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2167">#2167</a>
      </td>
      <td></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- SyIconButton: add import
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2179">#2179</a>
      </td>
      <td></td>
    </tr>
  </tbody>
</table>

## v1.0.26 (11-05-2026)

<table>
  <thead>
    <tr style="vertical-align: top;">
      <th style="width: 50%">Synapse</th>
      <th style="width: 50%">Amelipro</th>
    </tr>
  </thead>
  <tbody>
    <tr style="vertical-align: top;">
      <td>- RatingPicker: improve accessibility and add documentation
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2092">#2092</a>
      </td>
      <td>- SyTabs: add AP theme
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2168">#2168</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- SySelect: improve validation and documentation
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2151">#2151</a>
      </td>
      <td>- ChipList: add AP theme
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2161">#2161</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- DatePicker: fix invalid date bug
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2149">#2149</a>
      </td>
      <td>- Accordion: add AP theme
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2160">#2160</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- DatePicker: fix showSuccessMessages prop
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2158">#2158</a>
      </td>
      <td>- NotificationBar: add AP theme
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2138">#2138</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- Documentation: improve accessibility section 
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2156">#2156</a>
      </td>
      <td>- DialogBox: add AP theme
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2148">#2148</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- Security: fix uuid plugin
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2154">#2154</a>
      </td>
      <td>- Tooltip: add AP theme
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2114">#2114</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- imrpove Cypress visual tests and CI
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2153">#2153</a>
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2150">#2150</a>
      </td>
      <td>- FilterSideBar: add AP theme
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2157">#2157</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- Optimise Build 
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2110">#2110</a>
      </td>
      <td>- VCard: add AP theme
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2135">#2135</a>
      </td>
    </tr>
  </tbody>
</table>

## v1.0.25 (27-04-2026)

<table>
  <thead>
    <tr style="vertical-align: top;">
      <th style="width: 50%">Synapse</th>
      <th style="width: 50%">Amelipro</th>
    </tr>
  </thead>
  <tbody>
    <tr style="vertical-align: top;">
      <td>- SyTextField: improve documentation
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2136">#2136</a>
      </td>
      <td>- NirField: add AP theme
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2132">#2132</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- Documentation: improve Kit de pré-audit page
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2121">#2121</a>
      </td>
      <td>- SyIconButton: add AP theme
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2128">#2128</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- SelectBtnField: fix multiple prop bug
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2130">#2130</a>
      </td>
      <td>- AmeliproClickableTile: fix border color 
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2103">#2103</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- NirField: fix validation without key
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2133">#2133</a>
      </td>
      <td>- OTP Input: add AP tokens
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2101">#2101</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- SyAutocomplete: add disabled prop
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2126">#2126</a>
      </td>
      <td>- Breadcrumbs: add AP tokens
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2099">#2099</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- Add visual tests on components (Cypress) and add it to CI
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2067">#2067</a>
      </td>
      <td>- SkeletonLoader: add AP tokens
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2093">#2093</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- SySelect / SyTabs: improve accessibility
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1959">#1959</a>
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2111">#2111</a>
      </td>
      <td>- Switch: add AP tokens
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2088">#2088</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- Tokens: refacto to simplify usage in DS
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2102">#2102</a>
      </td>
      <td></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- FileList: fix labels
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2115">#2115</a>
      </td>
      <td></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- SyTextField: improve documentation
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2087">#2087</a>
      </td>
      <td></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- SyTable / SyServerTable: add page input option
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2104">#2104</a>
      </td>
      <td></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- SyTable / SyServerTable: fix display on resize column
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2100">#2100</a>
      </td>
      <td></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- FilterSideBar: add custom z-index otion
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2097">#2097</a>
      </td>
      <td></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- Notifications module: improve export for StarterKit
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2096">#2096</a>
      </td>
      <td></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- Documentation: add createVuetifyInstance page
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2095">#2095</a>
      </td>
      <td></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- DatePicker: fix complexDatePicker range selection
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2090">#2090</a>
      </td>
      <td></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- Security: fix plugins folow-redirect and vite
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2089">#2089</a>
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2086">#2086</a>
      </td>
      <td></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- Documentation: improve NirField accessibility page
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2019">#2019</a>
      </td>
      <td></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- SySelect: fix error display timing on required field
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2083">#2083</a>
      </td>
      <td></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- NirField: fix custom-local and validation
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2131">#2131</a>
      </td>
      <td></td>
    </tr>
  </tbody>
</table>

## v1.0.24 (13-04-2026)

> Il est conseillé de faire une montée de version du Starter Kit en 2.0.32

<table>
  <thead>
    <tr style="vertical-align: top;">
      <th style="width: 50%">Synapse</th>
      <th style="width: 50%">Amelipro</th>
    </tr>
  </thead>
  <tbody>
    <tr style="vertical-align: top;">
      <td>- SyTextField: fix number and tel input on firefox
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2076">#2076</a>
      </td>
      <td>- HeaderBar: Ajout de la story appendSlot dans le theme AmeliPro
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2074">#2074</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- SyTable/SyServerTable: add clickable row option
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2075">#2075</a>
      </td>
      <td>- SyRadioGroup: add AP tokens
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2072">#2072</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- Security: update vite plugin
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2079">#2079</a>
      </td>
      <td>- SyCheckbox and SyCheckboxGroup: add AP tokens
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2070">#2070</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- SyTable/SyServerTable: add autocomplete filter
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2079">#2079</a>
      </td>
      <td>- SySelect: add AP tokens
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2071">#2071</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- RangeField: fix layout
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2066">#2066</a>
      </td>
      <td>- SyAutocomplete: add AP tokens
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2073">#2073</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- Forms: improve validation system
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1902">#1902</a>
      </td>
      <td>- VTooltip: add integration exemples in documentation <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2065">#2065</a></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- SyTable/SyServerTable: add pinned columns option
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2044">#2044</a>
      </td>
      <td>- CopyBtn: fix color in Amelipro theme <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2059">#2059</a></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- SyTextField: improve a11y tests
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2062">#2062</a>
      </td>
      <td>- VBtn: add integration exemples in documentation <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2054">#2054</a></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- Security: fix lodash and axios vulnerability
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2060">#2060</a>
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2048">#2048</a>
      </td>
      <td>- Documentation: improve display on Amelipro theme switch 
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2022">#2022</a>
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2057">#2057</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- Config: fix vuetifyConfig export error
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2050">#2050</a>
      </td>
      <td></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- DatePicker: fix validation to treat skeleton patterns
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2046">#2046</a>
      </td>
      <td></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- DatePicker: improve accessibiity
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1964">#1964</a>
      </td>
      <td></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- Documentation: enable alphabetical sorting of controls
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2052">#2052</a>
      </td>
      <td></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- ChipList: improve accessibility and style
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2043">#2043</a>
      </td>
      <td></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- SyTable/SyServerTable: fix sort display
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2042">#2042</a>
      </td>
      <td></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- SyCheckbox: improve accessibility
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2040">#2040</a>
      </td>
      <td></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- Documentation: add a11y information on DiacriticPicker, Captcha, Logo and LogoBrandSection components
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2037">#2037</a>
      </td>
      <td></td>
    </tr>
  </tbody>
</table>

## v1.0.23 (30-03-2026)

<table>
  <thead>
    <tr style="vertical-align: top;">
      <th style="width: 50%">Synapse</th>
      <th style="width: 50%">Amelipro</th>
    </tr>
  </thead>
  <tbody>
    <tr style="vertical-align: top;">
      <td>- Components: add accessibility documentation + tests
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2034">#2034</a>
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2035">#2035</a>
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2032">#2032</a>
      </td>
      <td>- SyIconButton: add AP tokens + improve accessibility documentation
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1969">#1969</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- SySelect: improve display on multiple mode
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2028">#2028</a>
      </td>
      <td>SyPagination: add AP tokens
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1843">#1843</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- Exports: fix types
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2027">#2027</a>
      </td>
      <td></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- FileList: improve accessibility (aria-label)
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1985">#1985</a>
      </td>
      <td></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- MonthPicker: add component
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1863">#1863</a>
      </td>
      <td></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- Accordion: prop `content` optional to allow custom content with slots + expose expanded state
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2021">#2021</a>
      </td>
      <td></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- ErrorPage / StatusPage: fix slots and add documentation
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2020">#2020</a>
      </td>
      <td></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- NirField: improve documentation (complexNirType)
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1981">#1981</a>
      </td>
      <td></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- NotificationBar: improve slots + add tests and documentation
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2011">#2011</a>
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2008">#2008</a>
      </td>
      <td></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- SyAutocomplete: add `hideDetails` prop + documentation
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2000">#2000</a>
      </td>
      <td></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- SyAutocomplete: ignore outside emissions
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/2001">#2001</a>
      </td>
      <td></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- SyAutocomplete: fix chips and multiple display
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1994">#1994</a>
      </td>
      <td></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- Tests: fix warning
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1998">#1998</a>
      </td>
      <td></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- FileUpload: fix `locales` and `allowed-extensions` props
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1989">#1989</a>
      </td>
      <td></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- SyAutocomplete: add loading state + documentation
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1987">#1987</a>
      </td>
      <td></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- SyAutocomplete: add custom value on multiple mode + documentation
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1984">#1984</a>
      </td>
      <td></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- SyAutocomplete: fix clear button on chips mode
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1982">#1982</a>
      </td>
      <td></td>
    </tr>
  </tbody>
</table>

## v1.0.22 (16-03-2026)

<table>
  <thead>
    <tr style="vertical-align: top;">
      <th style="width: 50%">Synapse</th>
      <th style="width: 50%">Amelipro</th>
    </tr>
  </thead>
  <tbody>
    <tr style="vertical-align: top;">
      <td>- Vuetify: update to v3.12.2
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1951">#1951</a>
        <br/><b>NB: Vous devez mettre à jour votre StarterKit pour profiter de cette mise à jour de Vuetify</b>
      </td>
      <td>- FooterBar: add AP props + stories
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1845">#1845</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- SyIcon: fix decorative prop default value and improve accessibility handling
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1965">#1965</a>
      </td>
      <td>- NotFoundPage / MaintenancePage / ErrorPage: add AP props + stories
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1939">#1939</a>
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1929">#1929</a>
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1896">#1896</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- Accessibility: add `headingLevel` prop for customize level titles on components (H1, H2...)
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1874">#1874</a>
      </td>
      <td>- CopyBtn: add AP props + stories
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1845">#1845</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- DatePicker: adjust month view width for better layout
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1948">#1948</a>
      </td>
      <td>- DownloadBtn: add AP props + stories
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1931">#1931</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- SyTextField: add title prop to allow custom or disabled title attribute
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1947">#1947</a>
      </td>
      <td>- SkipLink: add AP tokens
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1931">#1931</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- UploadWorkflow: fix accessibility + add documentation/tests
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1923">#1923</a>
      </td>
      <td></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- PhoneField: fix errors display and add accessibility documentation/tests
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1928">#1928</a>
      </td>
      <td></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- SySelect: improve accessibility (keyboard navigation)
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1920">#1920</a>
      </td>
      <td></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- FilterSideBar: preserve camel case in filters + add accessibility pages
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1943">#1943</a>
      </td>
      <td></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- Documentation: improve accessibility pages (pré-audit)
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1782">#1782</a>
      </td>
      <td></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- SearchListField: fix display on FilterInline
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1926">#1926</a>
      </td>
      <td></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- Documentation: improve colors pages
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1888">#1888</a>
      </td>
      <td></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- DatePicker: Fix UTC date display
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1924">#1924</a>
      </td>
      <td></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- UserMenuBtn: add possibility to add icons on menus
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1869">#1869</a>
      </td>
      <td></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- UploadWorkflow: fix button display
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1919">#1919</a>
      </td>
      <td></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- SyPagination: add accessibility documentation
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1915">#1915</a>
      </td>
      <td></td>
    </tr>
  </tbody>
</table>

## v1.0.21 (02-03-2026)

<table>
  <thead>
    <tr style="vertical-align: top;">
      <th style="width: 50%">Synapse</th>
      <th style="width: 50%">Amelipro</th>
    </tr>
  </thead>
  <tbody>
    <tr style="vertical-align: top;">
      <td>- FooterBar: Fix X icon display
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1893">#1893</a>
      </td>
      <td>- NotFoundPage / MaintenancePage / ErrorPage / statusPage: add AP tokens + improve components flexibility
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1861">#1861</a>
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1854">#1854</a>
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1823">#1823</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- NotFoundPage / MaintenancePage / ErrorPage / statusPage / SocialMediaLinks / ContextualMenu / NotificationBar: improve accessibility documentation
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1880">#1880</a>
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1887">#1887</a>
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1875">#1875</a>
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1873">#1873</a>
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1876">#1876</a>
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1866">#1866</a>
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1850">#1850</a>
      </td>
      <td></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- DeclarationAccessibilityPage: add template
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/812">#812</a>
      </td>
      <td></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- CI: add a11y tests
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1881">#1881</a>
      </td>
      <td></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- PhoneField: improve documentation
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1877">#1877</a>
      </td>
      <td></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- SyCheckBoxGroup: add component
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1783">#1783</a>
      </td>
      <td></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- CookiesBanner: fix events
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1849">#1849</a>
      </td>
      <td></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- DatePicker: fix form submission on readonly mode
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1860">#1860</a>
      </td>
      <td></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- DatePicker: fix custom warning rules on mounted
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1853">#1853</a>
      </td>
      <td></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- DatePicker: fix custom rule empty refs
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1847">#1847</a>
      </td>
      <td></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- DatePicker: improve combinedMode documentation
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1834">#1834</a>
      </td>
      <td></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- TableToolbar: fix documentation of SlotFilter
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1857">#1857</a>
      </td>
      <td></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- UploadWorkflow: add preview event + info-text prop + improve documentation
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1846">#1846</a>
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1858">#1858</a>
      </td>
      <td></td>
    </tr>
     <tr style="vertical-align: top;">
      <td>- DiacriticPicker: improve accessibility and documentation
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1832">#1832</a>
      </td>
      <td></td>
    </tr>
  </tbody>
</table>

## v1.0.20 (16-02-2026)

<table>
  <thead>
    <tr style="vertical-align: top;">
      <th style="width: 50%">Synapse</th>
      <th style="width: 50%">Amelipro</th>
    </tr>
  </thead>
  <tbody>
    <tr style="vertical-align: top;">
      <td>- PaginatedTable : Fix leak CSS + linter warning
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1802">#1802</a>
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1810">#1810</a>
      </td>
      <td>- AmeliproClickableTile: add clickable icon tile 
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1772">#1772</a>
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1809">#1809</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- ToolbarContainer : Fixes after RGAA audit <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1680">#1680</a></td>
      <td>- Icons: add Cookie icon + refacto 
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1787">#1787</a>
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1818">#1818</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- Security: fix npm/undici package <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1799">#1799</a></td>
      <td>- AmeliproIcons: add parameters icon <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1808">#1808</a></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- DatePicker: fix rules in combined mode <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1805">#1805</a></td>
      <td></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- IconSlot: pass empty object to default slot to prevent errors <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1813">#1813</a></td>
      <td></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- SyAutoComplete: add component <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1764">#1764</a></td>
      <td></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- Documentation: improve accessibility pages <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1792">#1792</a></td>
      <td></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- Optimisation: improve dependencies organisation <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1817">#1817</a></td>
      <td></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- SySelect: fix display <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1815">#1815</a></td>
      <td></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- DatePicker: fix range clear <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1824">#1824</a></td>
      <td></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- SyIcon: replace VIcon to SyIcon on components to improve accessibility <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1793">#1793</a></td>
      <td></td>
    </tr>
  </tbody>
</table>

## v1.0.19 (05-02-2026)

<table>
  <thead>
    <tr style="vertical-align: top;">
      <th style="width: 50%">Synapse</th>
      <th style="width: 50%">Amelipro</th>
    </tr>
  </thead>
  <tbody>
    <tr style="vertical-align: top;">
      <td>- Fix security plugin (semantic-release) <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1794">#1794</a></td>
      <td>- Add AmeliproFilters component <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1778">#1778</a></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- DatePicker: fix utc in firefox <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1788">#1788</a></td>
      <td></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- SyBtnSelect: rename component in SyBtnMenu + fix rgaa after audit <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1759">#1759</a></td>
      <td></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- UserMenuBtn: update font size for subtitle <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1789">#1789</a></td>
      <td></td>
    </tr>
  </tbody>
</table>

## v1.0.18 (02-02-2026)

<table>
  <thead>
    <tr style="vertical-align: top;">
      <th style="width: 50%">Synapse</th>
      <th style="width: 50%">Amelipro</th>
    </tr>
  </thead>
  <tbody>
    <tr style="vertical-align: top;">
      <td>- SyRadiogroup/SyCheckbox: add animation on messages <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1740">#1740</a></td>
      <td>- Amelipro: refactoring tokens + add colors 
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1758">#1758</a>
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1770">#1770</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- PageContainer: add uniqueId prop <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/#1746">#1746</a></td>
      <td>- AmeliproContentLayout: deprecate component for PageContainer <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1746">#1746</a></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- Update Typescript + @vue/tsconfig <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1739">#1739</a></td>
      <td></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- SubHeader: fix VThemeProvider display <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1755">#1755</a></td>
      <td></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- Btn: fix global display on components <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1760">#1760</a></td>
      <td></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- DatePicker: add story for UTC use <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1762">#1762</a></td>
      <td></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- HeaderBar: fix display <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1705">#1705</a></td>
      <td></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- SySelect: add slots <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1767">#1767</a></td>
      <td></td>
    </tr>
     <tr style="vertical-align: top;">
      <td>- Documentation: improve accessibility pages <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1763">#1763</a></td>
      <td></td>
    </tr>
  </tbody>
</table>

## v1.0.17 (19-01-2026)

<table>
  <thead>
    <tr style="vertical-align: top;">
      <th style="width: 50%">Synapse</th>
      <th style="width: 50%">Amelipro</th>
    </tr>
  </thead>
  <tbody>
    <tr style="vertical-align: top;">
      <td>- SyTextArea: add required prop <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1733">#1733</a></td>
      <td>- StructureMenu: add PS name + hasStructureAccess prop <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1703">#1703</a></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- DatePicker: improve display <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1670">#1670</a></td>
      <td>- AmeliproPatientLogged: add some tracking <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1678">#1678</a></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- HeaderMenuItem: improve display <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1688">#1688</a></td>
      <td>- AmeliproTextField: add validation list for type email/password <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1687">#1687</a></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- FilterSideBar: enhance accessibility and usability <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1704">#1704</a></td>
      <td>- AmeliproPatientLoginForm: fix color btn secondary <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1683">#1683</a></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- UserMenuBtn: add vue-router navigation option <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1717">#1717</a></td>
      <td>- AmeliproTabs: fix tabs alignment <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1692">#1692</a></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- SyCheckbox: improve display <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1708">#1708</a></td>
      <td>- AmeliproTooltips: add action on btn tooltip</td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- Accordion: add content slots <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1707">#1707</a></td>
      <td>- AmeliproTextField: fix display on Chrome/Edge</td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- FilterInline: improve display <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1710">#1710</a></td>
      <td>- Fix documentation for domBrowserUtilities <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1673">#1673</a></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- PaginatedTable: fix colors + hover/focus states <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1711">#1711</a></td>
      <td>- AmeliproPatientLogged: add btn prevention + improve wording
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1667">#1667</a>
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1665">#1665</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- ErrorPage / MaintenancePage / NotFoundPage: add custom illustration option <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1706">#1706</a></td>
      <td>- AmeliProSelect: improve contrast <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1662">#1662</a></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- Accordion: improve accessibility <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1677">#1677</a></td>
      <td></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- NotificationBar: add stack display option + improve documentation
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1686">#1686</a>
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1671">#1671</a>
      </td>
      <td></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- DialogBox: improve display <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1698">#1698</a></td>
      <td></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- FooterBar: improve display <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1697">#1697</a></td>
      <td></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- CollapsibleList: add doc accessibility page <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1699">#1699</a></td>
      <td></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- SyTextField: add counter prop <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1700">#1700</a></td>
      <td></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- SubHeader: improve display <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1608">#1608</a></td>
      <td></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- SkipLink: add doc accessibility page + improve doc 
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1693">#1693</a>
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1695">#1695</a>
      </td>
      <td></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- Add accessibility linter in CI and Storybook 
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1663">#1663</a>
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1658">#1658</a>
      </td>
      <td></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- HeaderBar: add width prop <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1653">#1653</a></td>
      <td></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- SyAlert: fix display on mobile <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1672">#1672</a></td>
      <td></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- HeaderToolbar: fix text color on right menu <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1669">#1669</a></td>
      <td></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- Chiplist: improve display <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1668">#1668</a></td>
      <td></td>
    </tr>
  </tbody>
</table>

## v1.0.16 (22-12-2025)

<table>
  <thead>
    <tr style="vertical-align: top;">
      <th style="width: 50%">Synapse</th>
      <th style="width: 50%">Amelipro</th>
    </tr>
  </thead>
  <tbody>
    <tr style="vertical-align: top;">
      <td>- Optimise global lib size <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1656">#1656</a></td>
      <td>- AmeliProTileBtn: add tooltip on label <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1650">#1650</a></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- SyTabs: improve key binding with item label <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1655">#1655</a></td>
      <td>- AmeliproPostalField: fix errors display <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1569">#1569</a></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- SyRadioGroup: add component <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1577">#1577</a></td>
      <td>- AmeliproIcon: fix v-html security issue <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1583">#1583</a></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- Documentation: add derogations information for accessibility <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1562">#1562</a></td>
      <td>- AmeliproStepper: fix tabs display <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1564">#1564</a></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- Utils: improve date rules <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1644">#1644</a></td>
      <td>- Rename aria-required prop in required on some components <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1535">#1535</a></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- SySelect: fix keyboard navigation <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1641">#1641</a></td>
      <td>- UserMenu: improve display <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1567">#1567</a></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- SySelect: fix display with chips and multiple props <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1634">#1634</a></td>
      <td>- AmeliproCaptcha / AmeliproUpload / AmeliproTable: add TU <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1570">#1570</a></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- SySelect: fix clear with chips prop <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1624">#1624</a></td>
      <td>- AmeliproBreadcrumb / AmeliproMultipleFoldingCard / AmeliproCustomSelector / AmeliproAccordion: add TU <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1460">#1460</a></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- DatePicker: fix clear on calendar mode + months/years sync in combined mode <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1642">#1642</a></td>
      <td>- AmeliproBadge / AmeliproContentLayout / AmeliproErrorTemplate / AmeliproFilePreview: add TU <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1452">#1452</a></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- DatePicker: improve isNotBeforeToday rule  <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1639">#1639</a></td>
      <td>- StructureBtn / StructureItem / StructureList / StructureMenu / StructureTabs: add TU <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1429">#1429</a></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- ErrorPage: fix btnLink prop  <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1635">#1635</a></td>
      <td>- ServiceBtn / ServiceList / ServiceMenu / ServiceMenuContent / UserInformationSummary / UserMenu / UserMenuDetails: add TU <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1430">#1430</a></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- SyTextField: prevent duplicate modelValue emission on blur  <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1630">#1630</a></td>
      <td>- PatientLogged: Add isRestrictedData prop <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1647">#1647</a></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- SyTextField: fix validate-on handling  <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1610">#1610</a></td>
      <td></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- DatePicker: allow to not show the placeholder <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1609">#1609</a></td>
      <td></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- Tokens: allow colors in template class (not css only) <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1597">#1597</a></td>
      <td></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- SySelect/SyTextField: fix dropdown + helpText display <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1604">#1604</a></td>
      <td></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- SyTable/SyServerTable: manage objet instance  <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1600">#1600</a></td>
      <td></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- SyForm: fix reset event  <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1602">#1602</a></td>
      <td></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- DataListItem: fix renderHtmlValue prop (security)  <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1573">#1573</a></td>
      <td></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- SyTable / SyServerTable: add header.xxx slot <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1578">#1578</a></td>
      <td></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- Utils: add formatNir function <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1576">#1576</a></td>
      <td></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- Add LunarCalendar component <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1550">#1550</a></td>
      <td></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- SyForm: add props on default slot <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1575">#1575</a></td>
      <td></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- DataPicker: fix range input on complexe mode / improve keyboard navigation <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1540">#1540</a></td>
      <td></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- Captcha / SySelect: remove v-html 
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1565">#1565</a>
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1557">#1557</a>
       </td>
      <td></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- SyAlert: improve display <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1546">#1546</a></td>
      <td></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- PaginatedTable / SelectBtnField: improve accessibility 
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1560">#1560</a>
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1543">#1543</a>
      </td>
      <td></td>
    </tr>
  </tbody>
</table>

## v1.0.15 (04-12-2025)

Fix readme <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1559">#1559</a>

## v1.0.14 (04-12-2025)

<table>
  <thead>
    <tr style="vertical-align: top;">
      <th style="width: 50%">Synapse</th>
      <th style="width: 50%">Amelipro</th>
    </tr>
  </thead>
  <tbody>
    <tr style="vertical-align: top;">
      <td>- ErrorPage: renforce security (delete potential v-html injection) <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1556">#1556</a></td>
      <td>- AmeliproRadioGroup: improve stories <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1549">#1549</a></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- RatingPicker: add center prop <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1551">#1551</a></td>
      <td>- AmeliproTabs: fix display when a lot of tabs <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1553">#1553</a></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- Captcha: add component 
            <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1230">#1230</a>
            <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1544">#1544</a>
       </td>
      <td>- Add TU for components: AmeliproTabBtn / AmeliproTabs / AmeliproTextArea / AmeliproTextField / AmeliproTileBtn / AmeliproTooltips / AmeliproTransmission <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1431">#1431</a></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- SyCheckbox: improve accessibility <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1545">#1545</a></td>
      <td>- AmeliproFilePreview: fix download bug on Firefox <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1547">#1547</a></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- ExternalLink: improve display <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1542">#1542</a></td>
      <td>- Add TU for components:  AmeliproRadioGroup / AmeliproSelect / AmeliproStateTile / AmeliproStatus / AmeliproStepBtn / AmeliproStepper <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1432">#1432</a></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- RangeField: improve display <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1534">#1534</a></td>
      <td>- AmeliproAutoCompleteField: improve component with ariaRequired prop <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1533">#1533</a></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- DatePicker: fix reset on disabled <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1516">#1516</a></td>
      <td>- Improve display on components AmeliproCustomSelector / AmeliproSelect / AmeliproCallback <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1519">#1519</a></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- RatingPicker: add missing keyboard navigation events <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1510">#1510</a></td>
      <td>- Add TU for components: AmeliproNumberedCard / AmeliproOnboarding / AmeliproPageLayout / AmeliproPagination / AmeliproPaginationBtn / AmeliproPatientBanner <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1433">#1433</a></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- DatePicker: fix validation rules with empty date <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1521">#1521</a></td>
      <td>- AmeliproAccordionFreeze: improve stories <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1514">#1514</a></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- SearchListField: improve accessibility after audit <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1499">#1499</a></td>
      <td>- Icons: add attele icon <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1524">#1524</a></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- PasswordField: improve display <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1520">#1520</a></td>
      <td>- Improve display (long content) for components : AmeliproStructureMenu / AmeliproHeader / AmeliproButton / UserMenu / AmeliproStateTile <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1513">#1513</a></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- DatePicker: fix custom rules in combinated mode <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1515">#1515</a></td>
      <td>- AmeliproAccordionGroup: add TU <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1463">#1463</a></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- RatingPicker: fix texts color <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1517">#1517</a></td>
      <td>- AmeliproMessagingLayout: add TU <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1409">#1409</a></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- DatePicker: improve validation messages <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1483">#1483</a></td>
      <td>- AmeliproMessage: add TU <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1408">#1408</a></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- SyAlert: fix duplicated alert role <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1501">#1501</a></td>
      <td>- AmeliproIconBtn: add TU <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1391">#1391</a></td>
    </tr>
     <tr style="vertical-align: top;">
      <td>- SyTabs : add tab-prepend and tab-append slots <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1511">#1511</a></td>
      <td>- AmeliproMailTile: add TU <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1407">#1407</a></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- SyTable / SyServerTable : add show-select-single prop <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1484">#1484</a></td>
      <td>- AmeliproLogoAM: add TU <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1406">#1406</a></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- Security: update some packages 
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1508">#1508</a>
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1507">#1507</a>
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1506">#1506</a>
      </td>
      <td>- AmeliproIllustratedRadioGroup: add TU <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1393">#1393</a></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- SySelect: fix error icon <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1491">#1491</a></td>
      <td>- AmeliproIllustratedDataTile: add TU <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1392">#1392</a></td>
    </tr>
    <tr style="vertical-align: top;">
      <td></td>
      <td>- AmeliproIcon: add TU <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1390">#1390</a></td>
    </tr>
    <tr style="vertical-align: top;">
      <td></td>
      <td>- Fix sorting on some components <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1497">#1497</a></td>
    </tr>
    <tr style="vertical-align: top;">
      <td></td>
      <td>- AmeliproAccordionResult: fix first item opening<a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1502">#1502</a></td>
    </tr>
    <tr style="vertical-align: top;">
      <td></td>
      <td>- Documentation: fix images display for some stories<a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1492">#1492</a></td>
    </tr>
  </tbody>
</table>

## v1.0.13 (24-11-2025)

<table>
  <thead>
    <tr style="vertical-align: top;">
      <th style="width: 50%">Synapse</th>
      <th style="width: 50%">Amelipro</th>
    </tr>
  </thead>
  <tbody>
    <tr style="vertical-align: top;">
      <td>- NirField: add custom locale <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1451">#1451</a></td>
      <td>- AmeliproHeader: add TU <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1214">#1214</a></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- PhoneField: fix display <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1455">#1455</a></td>
      <td>- AmeliproFooter: add TU <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1213">#1213</a></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- SyForm: fix reset for NirField, DatePicker & SyTextField <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1456">#1456</a></td>
      <td>- AmeliproMessagingMenuBtn: add TU <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1384">#1384</a></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- SyForm: fix reset for PhoneField & PasswordField <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1464">#1464</a></td>
      <td>- AmeliproMenu: add TU <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1383">#1383</a></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- SyCheckbox : fix margin <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1467">#1467</a></td>
      <td>- AmeliproDropdownMenu: add TU <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1385">#1385</a></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- DatePicker : date handling improvement on complexe mode <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1473">#1473</a></td>
      <td>- AmeliproDropdownMenuBtn: add TU <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1387">#1387</a></td>
    </tr>
    <tr style="vertical-align: top;">
      <td></td>
      <td>- AmeliproHeaderBar: add TU <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1388">#1388</a></td>
    </tr>
    <tr style="vertical-align: top;">
      <td></td>
      <td>- AmeliproHeaderBrandSection: add TU <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1389">#1389</a></td>
    </tr>
  </tbody>
</table>

## v1.0.12 (12-11-2025)

<table>
  <thead>
    <tr style="vertical-align: top;">
      <th style="width: 50%">Synapse</th>
      <th style="width: 50%">Amelipro</th>
    </tr>
  </thead>
  <tbody>
    <tr style="vertical-align: top;">
      <td>- NirField: improve display <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1442">#1442</a></td>
      <td>- AmeliproDisclosure: add TU <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1212">#1212</a></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- NirField: fix hint and persistent-hint props <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1443">#1443</a>, <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1440">#1440</a></td>
      <td>- AmeliproTable: fix style <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1445">#1445</a></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- Documentation: improve issues and features pages <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1368">#1368</a></td>
      <td>- AmeliproTable: add sorting option + fix bug <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1375">#1375</a>, <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1394">#1394</a></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- NirField: add padding when hideDetails props is true <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1423">#1423</a></td>
      <td>- AmeliproDialog: add TU <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1211">#1211</a></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- DatePicker: fix month name on navigation <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1415">#1415</a></td>
      <td>- AmeliproChips: add TU <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1210">#1210</a></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- DatePicker: improve accessibility <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1399">#1399</a></td>
      <td>- AmeliproCheckboxGroup: add TU <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1209">#1209</a></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- DatePicker: add hint + persistent-hint props <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1320">#1320</a></td>
      <td>- AmeliproCheckbox: add TU <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1208">#1208</a></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- DatePicker: improve birth date mode <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1372">#1372</a></td>
      <td>- AmeliproAccordion / AmeliproAccordionResult / AmeliproAccordionList / AmeliproAccordionResultList : add open-close event <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1337">#1337</a></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- SyTable / SyServerTable : improve id selection for checkbox <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1374">#1374</a></td>
      <td></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- SyTable / SyServerTable : fix items per page option on page change <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1371">#1371</a></td>
      <td></td>
    </tr>
  </tbody>
</table>

## v1.0.11 (27-10-2025)

<table>
  <thead>
    <tr style="vertical-align: top;">
      <th style="width: 50%">Synapse</th>
      <th style="width: 50%">Amelipro</th>
    </tr>
  </thead>
  <tbody>
    <tr style="vertical-align: top;">
      <td>- BackBtn: fix color and letter-spacing <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1327">#1327</a></td>
      <td>- AmeliproUpload <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1250">#1250</a></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- SyTable/SyServerTable: fix select options size <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1324">#1324</a></td>
      <td>- Add TU (config) for Amelipro components <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1021">#1021</a></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>-  SyTable/SyServerTable : add header custom styles<a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1318">#1318</a></td>
      <td>- Optimise Vuetify config for TU <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1288">#1288</a></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- HeaderNavigationBar: fix active state on nav <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1306">#1306</a></td>
      <td>- AmeliproFooter: add ConfigurationLabel prop <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1304">#1304</a></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- SyCheckBox: fix display with several checkboxes <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1302">#1302</a></td>
      <td>- AmeliproCarousel: add defaultSlide and hideDisabledBtn props <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1305">#1305</a></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- HeaderBar: fix stories in documentation <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1300">#1300</a></td>
      <td>- AmeliproAutocompleteField: add TU <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/993">#993</a></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- NotificationBar: fix api documentation <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1292">#1292</a></td>
      <td>- AmeliproHeader: add events on logo + fix homeLink prop default value <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1307">#1307</a></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- NirField: fix input edition + add TU <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1291">#1291</a></td>
      <td>- AmeliproHeader: add events on logo + fix homeLink prop default value <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1307">#1307</a></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- NirField: fix documentation exemples <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1287">#1287</a></td>
      <td>- AmeliproBtn: add TU <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1065">#1065</a></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- Fix required utils rule <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1265">#1265</a></td>
      <td>- AmeliproCallback: add TU <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1066">#1066</a></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- Improve SyForm documentation <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1276">#1276</a></td>
      <td>- AmeliproCard: add TU <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1067">#1067</a></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- FilterSideBar: show selected values instead of keys <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1269">#1269</a></td>
      <td>- AmeliproAccordionList / AmeliproAccordionResultList / AmeliproResultList / AmeliproTable: add sortSelectDefaultValue prop  <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1319">#1319</a></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- SySelect: fix autocomplete attribute <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1269">#1269</a></td>
      <td></td>
    </tr>
  </tbody>
</table>

## v1.0.10 (13-10-2025)

<table>
  <thead>
    <tr style="vertical-align: top;">
      <th style="width: 50%">Synapse</th>
      <th style="width: 50%">Amelipro</th>
    </tr>
  </thead>
  <tbody>
    <tr style="vertical-align: top;">
      <td>- DatePicker: fix custom rules empty fields <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1261">#1261</a></td>
      <td>- AmeliproFirstLogin <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1142">#1142</a></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- Update dependency happy-dom to v20 (security) <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1259">#1259</a></td>
     <td>- AmeliproDentalChart <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1151">#1151</a></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- Fix RangeField / NirField / PasswordField / HeaderToolbar / RatingPicker after audit 
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1255">#1255</a>
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1131">#1131</a>
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1132">#1132</a>
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1112">#1112</a>
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1159">#1159</a>
    </td>
     <td>- AmeliproAccordionFrieze <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1189">#1189</a></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- DialogBox: fix title display <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1254">#1254</a></td>
     <td>- AmeliproPatientLogin <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1241">#1241</a></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- HeaderNavigationBar: add disabled on tabs <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1238">#1238</a></td>
     <td>- AmeliproPatientLogged <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1251">#1251</a></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- DatePicker: fix validation on CombinedMode <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1253">#1253</a></td>
     <td>- AmeliproPostalAddressField <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1258">#1258</a></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- SyTable / SyServertable : fix object returned on row selection 
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1248">#1248</a>
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1246">#1246</a>
     </td>
     <td>- Documentation : mise à jour des exemples 
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1143">#1143</a>
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1137">#1137</a>
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1178">#1178</a>
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1155">#1155</a>
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1174">#1174</a>
    </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- DatePicker: fix min/max date on CombinedMode <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1245">#1245</a></td>
     <td></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- DatePicker: improve documentation 
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1240">#1240</a>
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1149">#1149</a>
    </td>
     <td></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- DatePicker: fix notafterDate issue <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1239">#1239</a></td>
     <td></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- DialogBox: fix drag and keyboard navigation 
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1236">#1236</a>
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1229">#1229</a>
      </td>
     <td></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- DataListItem: fix action slot <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1237">#1237</a></td>
     <td></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- SyTabs: fix disabled <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1232">#1232</a></td>
     <td></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- DatePicker: add density prop <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1231">#1231</a></td>
     <td></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- SyServerTable : fix undefined fetch <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1216">#1216</a></td>
     <td></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- SyServerTable : fix double emit <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1186">#1186</a></td>
     <td></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- SyForm : add component <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1176">#1176</a></td>
     <td></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- HeaderNavigationBar : fix transitions <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1134">#1134</a></td>
     <td></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- SySelect : improve accessibility <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1141">#1141</a></td>
     <td></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- DatePicker : fix readonly style on dateInput <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1140">#1140</a></td>
     <td></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- DatePicker: add title prop to improve accessibility <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1262">#1262</a></td>
     <td></td>
    </tr>
  </tbody>
</table>

## v1.0.9 (22-09-2025)

<table>
  <thead>
    <tr style="vertical-align: top;">
      <th style="width: 50%">Synapse</th>
      <th style="width: 50%">Amelipro</th>
    </tr>
  </thead>
  <tbody>
    <tr style="vertical-align: top;">
      <td>- Documentation : improve eco-conception section <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1121">#1121</a>
      </td>
      <td>- AmeliproFilePreview <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1130">#1130</a></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- Documentation : improve pages display <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1074">#1074</a></td>
     <td>- Mise à jour de la documentation des composants 
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1117">#1117</a>
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1126">#1126</a>
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1123">#1123</a>
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1116">#1116</a>
    </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- DialogBox: add draggable option <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1109">#1109</a>
    </td>
     <td>- AmeliproErrorTemplate <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1115">#1115</a></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- Security: update dependency vite to v5.4.20 <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1103">#1103</a>
    </td>
     <td>- AmeliproCopyBtn <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1110">#1110</a></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- DatePicker: fix validation message <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1105">#1105</a></td>
      <td>- AmeliproContentLayout <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1102">#1102</a></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- DatePicker : fix regression edition on dateTextInput <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1104">#1104</a></td>
     <td></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- DatePicker: fix month name on combinedMode <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1097">#1097</a></td>
      <td></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- NirField: refacto + improve key with tooltip display <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1096">#1096</a>
     </td>
     <td></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- DownloadBtn: fix btn color <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1093">#1093</a>
     </td>
     <td></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- SySelect: fix some regressions <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1091">#1091</a></td>
     <td></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- SyTable / SyServerTable:  add option to set optional localStorage management <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1084">#1084</a></td>
     <td></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- SySelect: fix conflict with DatePicker use <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1090">#1090</a></td>
     <td></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- DatePicker: fix colors on disabled <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1083">#1083</a></td>
     <td></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- NirField:  fix focus on edition <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1085">#1085</a></td>
     <td></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- SyTable: fix no-data slot <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1076">#1076</a></td>
     <td></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- PhoneField: add withoutFieldSet prop <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1081">#1081</a></td>
     <td></td>
    </tr>
  </tbody>
</table>

## v1.0.8 (08-09-2025)

<table>
  <thead>
    <tr style="vertical-align: top;">
      <th style="width: 50%">Synapse</th>
    </tr>
  </thead>
  <tbody>
    <tr style="vertical-align: top;">
      <td>- SySelect: improve dropdown position <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1068">#1068</a></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- NotificationBar: improve ClearQueue management  <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1072">#1072</a></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- NavigationBar: fix router nav  <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1064">#1064</a></td>
    </tr>
  </tbody>
</table>

## v1.0.7 (04-09-2025)

<table>
  <thead>
    <tr style="vertical-align: top;">
      <th style="width: 50%">Synapse</th>
      <th style="width: 50%">Amelipro</th>
    </tr>
  </thead>
  <tbody>
    <tr style="vertical-align: top;">
      <td> - SubHeader / ChipList / PhoneField / HeaderNavigationBar / HeaderLoading: fix accessibility after audit
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/942">#942</a>
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/948">#948</a>
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/954">#954</a>
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/994">#994</a>
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/974">#974</a>
      </td>
      <td>- AmeliproAccordionGroup <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/943">#943</a></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- SyCheckbox: handle undefined label <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1059">#1059</a></td>
     <td>- AmeliproAccordionResult <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/949">#949</a></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- Documentation: fix display bugs 
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1061">#1061</a>
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1054">#1054</a>
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1060">#1060</a>
    </td>
     <td>- AmeliproAccordionResultList <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/955">#955</a></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- DatePicker: fix DateTextInput issue on edition
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1029">#1029</a>
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1056">#1056</a>
    </td>
     <td>- AmeliproResultList <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/968">#968</a></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- SySelect: fix focus issue <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1044">#1044</a></td>
      <td>- AmeliproAccordionList <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1022">#1022</a></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- SySelect : fix width prop <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/953">#953</a></td>
     <td>- AmeliproClickableTile <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1004">#1004</a></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- SySelect: fix color when an option is selected <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/995">#995</a></td>
      <td>- AmeliproBadge <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1031">#1031</a></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- NirField: fix display 
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1033">#1033</a>
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1050">#1050</a>
     </td>
     <td>- AmeliproCarousel <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1057">#1057</a></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- SyTabs: add component + improves 
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/994">#994</a>
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1046">#1046</a>
     </td>
     <td>- Add 3 Amelipro icons <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/976">#976</a></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- SkipLink: fix focus issue on page change <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/999">#999</a></td>
     <td>- Fix path issue <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/958">#958</a></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- SyServerTable:  fix display when no data <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/998">#998</a></td>
     <td></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- DialogBox: add prop autofocusValidateBtn <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1035">#1035</a></td>
     <td></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- SyAlert: fix icons display<a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1045">#1045</a></td>
     <td></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- SySelect: fix text overflow<a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1040">#1040</a></td>
     <td></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- HeaderBar: add a check on tab change <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1023">#1023</a></td>
     <td></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- DatePicker: fix month and year display <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1025">#1025</a></td>
     <td></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- DatePicker: fix header date <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/1024">#1024</a></td>
     <td></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- DatePicker: improve keyboard navigation<a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/975">#975</a></td>
     <td></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- DatePicker: improve CombinedMode handling error<a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/973">#973</a></td>
     <td></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- Documentation: add form validation guide <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/977">#977</a></td>
     <td></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- FilterSideBar: fix delete chip with VSelect <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/961">#961</a></td>
     <td></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- SyTable/SyServerTable: add items per page options <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/959">#959</a></td>
     <td></td>
    </tr>
  </tbody>
</table>

## v1.0.6 (08-08-2025)

<table>
  <thead>
    <tr style="vertical-align: top;">
      <th style="width: 50%">Synapse</th>
      <th style="width: 50%">Amelipro</th>
    </tr>
  </thead>
  <tbody>
    <tr style="vertical-align: top;">
      <td> - LogoBrandSection / SyTextField / SySelect / DialogBox / DataList & DataListGroup / HeaderBar & HeaderBurgerMenu: fix accessibility after audit
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/816">#816</a> 
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/935">#935</a>
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/931">#931</a>
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/853">#853</a>
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/858">#858</a>
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/828">#828</a>
      </td>
      <td>- AmeliproCaptcha <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/936">#936</a></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- Documentation: improve audit page <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/938">#938</a></td>
     <td>- AmeliproTable <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/933">#933</a></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- Documentation: add page on Tanaguru false positives <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/934">#934</a></td>
     <td>- AmeliproCustomSelector <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/888">#888</a></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- DatePicker: fix scroll issue on focus <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/937">#937</a></td>
     <td>- AmeliproAccordion <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/873">#873</a></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- Use of Vuetify Layers and refactoring of tokens to fix accessibility issues (!important) <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/867">#867</a></td>
     <td></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- Documentation : add ex colors integration <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/894">#894</a></td>
     <td></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- DatePicker: fix custom errors on combinedMode / Fix range on dateInput <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/896">#896</a> <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/860">#860</a></td>
     <td></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- HeaderBar: improve prepend and append slots documentation <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/890">#890</a></td>
     <td></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- FilterSideBar: fix chips display with v-select without multiple option <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/886">#886</a></td>
     <td></td>
    </tr>
  </tbody>
</table>

## v1.0.5 (29-07-2025)

Fix style issue export for Starter Kit due to Vite update.

## v1.0.4 (29-07-2025)

<table>
  <thead>
    <tr>
      <th style="width: 33.33%">Synapse</th>
      <th style="width: 33.33%">Portail Agent</th>
      <th style="width: 33.33%">Amelipro</th>
    </tr>
  </thead>
  <tbody>
    <tr style="vertical-align: top;">
      <td>
        - Update packages versions to fix security issues and improve performances 
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/865">#865</a>
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/856">#856</a>
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/852">#852</a>
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/847">#847</a>
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/844">#844</a>
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/837">#837</a>
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/843">#843</a>
      </td>
      <td>
        - SyTable / SyServerTable : fix RGAA issues and fix keyboard navigation
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/829">#829</a>
      </td>
      <td>
       - Ajout du type de tuile doneToCorrect et de la property linkStyleText à AmeliproStateTile
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/861">#861</a> <br />
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>
        - CollapsibleList / FooterBar / CookieBanner / SyTable / SyServerTable / ExternalLinks: fix accessibility after audit
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/838">#838</a>
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/815">#815</a>
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/806">#806</a>
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/829">#829</a>
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/808">#808</a>
      </td>
     <td></td>
      <td></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>
        - Documentation: update avancement page
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/848">#848</a>
      </td>
      <td></td>
      <td></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>
        - Improve DatePicker documentation
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/855">#855</a>
      </td>
      <td></td>
      <td></td>
    </tr><tr style="vertical-align: top;">
      <td>
        - NirField: fix focus issue on key
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/840">#840</a>
      </td>
      <td></td>
      <td></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>
        - SySelect: remove useless div 
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/826">#826</a>
      </td>
      <td></td>
      <td></td>
    </tr>
  </tbody>
</table>   

Nb : attention des montées de versions de dépendances peuvent engendrer des changements de comportement, Il est donc recommandé de vérifier le bon fonctionnement des composants dans vos applications.<br/>
Les principaux packages mis à jour sont listés ci-dessous :
- "vue": "^3.5.18",
- "vuetify": "^3.9.2"
- "vitest": "^3.2.4",
- "vite-plugin-vuetify": "^2.1.1",
- "@vitest/coverage-v8": "^3.2.4",

## v1.0.3 (21-07-2025)

<table>
  <thead>
    <tr>
      <th style="width: 33.33%">Synapse</th>
      <th style="width: 33.33%">Portail Agent</th>
      <th style="width: 33.33%">Amelipro</th>
    </tr>
  </thead>
  <tbody>
    <tr style="vertical-align: top;">
      <td>
        - SySelect / ContextualMenu / SocialMediaLinks / CollapsibleList / SearchListField / DatePicker / MaintenancePage: <br />
        fix after RGAA audit
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/787">#787</a>,
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/796">#796</a>,
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/790">#790</a>,
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/792">#792</a>,
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/780">#780</a>,
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/772">#772</a>,
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/770">#770</a>
      </td>
      <td>
        - SyTable / SyServerTable : add multi-sort option
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/789">#789</a>
      </td>
      <td>
        - Ajout du lot 1
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/803">#803</a> <br />
        AmeliproAutoCompleteField, AmeliproBreadcrumb, AmeliproBtn, AmeliproCard, AmeliproCallback, AmeliproCheckbox, AmeliproCheckboxGroup,
        AmeliproChips, AmeliproDialog, AmeliproDisclosure, AmeliproFooter, AmeliproHeader, AmeliproIcon, AmeliproIconBtn,
        AmeliproIllustratedDataTile, AmeliproIllustratedRadioGroup, AmeliproMailTile, AmeliproMenu, AmeliproMessage,
        AmeliproMultipleFoldingCard, AmeliproNumberedCard, AmeliproOnboarding, AmeliproPageLayout, AmeliproPagination,
        AmeliproPatientBanner, AmeliproRadioGroup, AmeliproSelect, AmeliproStateTile, AmeliproStatus, AmeliproStepper,
        AmeliproTabs, AmeliproTextArea, AmeliproTextField, AmeliproTileBtn, AmeliproTooltips, AmeliproTransmission,
        StructureMenu, ServiceMenu, UserInformationSummary, UserMenu
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>
        - Logo: fix after RGAA audit
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/809">#809</a>
      </td>
      <td>
        - SyTable / SyServerTable : add missing slots
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/785">#785</a>
      </td>
      <td></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>
        - DatePicker: fix validation issue / fix placeholder / update documentation
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/801">#801</a>,
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/746">#746</a>,
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/747">#747</a>
      </td>
      <td>
        - Add SyPagination component
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/771">#771</a>
      </td>
      <td></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>
        - Documentation: improve home
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/800">#800</a>,
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/795">#795</a>
      </td>
      <td></td>
      <td></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>
        - PaginatedTable : add multi-sort option
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/789">#789</a>
      </td>
      <td></td>
      <td></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>
        - Add utilities classes export + documentation
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/786">#786</a>
      </td>
      <td></td>
      <td></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>
        - Add SyIcon component
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/768">#768</a>
      </td>
      <td></td>
      <td></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>
        - FilterSideBar : fix btn display with TableToolbar
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/777">#777</a>
      </td>
      <td></td>
      <td></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>
        - SearchListField : improve component
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/780">#780</a>
      </td>
      <td></td>
      <td></td>
    </tr>
  </tbody>
</table>                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |                                                                                                                                    |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |

## v1.0.2 (07-07-2025)

<table>
  <thead>
    <tr style="vertical-align: top;">
      <th style="width: 50%">Synapse</th>
      <th style="width: 50%">Portail Agent</th>
    </tr>
  </thead>
  <tbody>
    <tr style="vertical-align: top;">
      <td>- DatePicker: improve placeholder documentation <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/767">#767</a></td>
      <td>- Documentation: add Portail Agent components mapping <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/734">#734</a></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- Inputs components: harmonize bg color <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/765">#765</a></td>
      <td>- SyTable / SyServerTable: add organisation colums option <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/730">#730</a></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- SyTextField: improve states management <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/764">#764</a></td>
      <td>- Documentation: fix typographic styles page <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/744">#744</a></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- SySelect: fix display on documentation <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/762">#762</a></td>
      <td>- DatePicker: add holidays <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/731">#731</a></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- Documentation: improve issue templates <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/758">#758</a></td>
      <td>- SyTable / SyServerTable : add selection option <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/726">#726</a></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- DatePicker: fix box displaying <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/759">#759</a></td>
      <td>- SyTable / SyServerTable : add pagination <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/714">#714</a></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- DatePicker: fix label and placeholder <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/746">#746</a></td>
      <td>- Accordion: improve w3c pattern <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/704">#704</a></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- Documentation: fix some broken links in rgaa page <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/756">#756</a></td>
      <td>- SyTable / SyServerTable: add filtering rules
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/719">#719</a>,
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/715">#715</a>,
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/708">#708</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- DatePicker : improve styling <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/754">#754</a></td>
      <td>- SyTable / SyServerTable : date and period filter <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/711">#711</a></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- Documentation : fix SK links <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/752">#752</a></td>
      <td>- SyTable / SyServerTable: improve headers <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/705">#705</a></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- UserMenuBtn: add slot support <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/748">#748</a></td>
      <td>- Add ToolbarContainer comopnent <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/694">#694</a></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- DatePicker: fix handleBlur in DateTextInput <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/749">#749</a></td>
      <td>- SyTable / SyServerTable : add alignment management <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/702">#702</a></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- DatePicker: fix breaking changes documentation <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/747">#747</a></td>
      <td>- DatePicker: add autoClamp <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/723">#723</a></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- Add SyCheckbox componant <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/725">#725</a></td>
      <td></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- NirField: improve component <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/720">#720</a></td>
      <td></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- Documentation: improve accessibility pages <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/706">#706</a></td>
      <td></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- NotFoundPage: fix accessibility issues <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/713">#713</a></td>
      <td></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- ErrorPage: fix accessibility issues <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/712">#712</a></td>
      <td></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- SySelect: add Multiple and Chips props <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/710">#710</a></td>
      <td></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- DatePicker: improve input management <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/696">#696</a></td>
      <td></td>
    </tr>
  </tbody>
</table>

## v1.0.1 (16-06-2025)

<table>
  <thead>
    <tr style="vertical-align: top;">
      <th style="width: 50%">Synapse</th>
      <th style="width: 50%">Portail Agent</th>
    </tr>
  </thead>
  <tbody>
    <tr style="vertical-align: top;">
      <td>- TableToolbar: fix headers <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/693">#693</a></td>
      <td>- DatePicker: improve header and buttons display <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/681">#681</a></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- DatePicker: improve DateTextInput range <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/684">#684</a></td>
      <td>- Add tokens (fonts) <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/692">#692</a></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- Documentation: add Figma link on home <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/691">#691</a></td>
      <td>- SyTable / SyServerTable: add resizing columns management <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/666">#666</a></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- PaginatedTable: caption display + fix accessibility <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/690">#690</a></td>
      <td>- SyTable / SyServerTable: improve props and styles
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/689">#689</a>,
        <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/688">#688</a>
      </td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- Logo: add audit link on documentation <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/687">#687</a></td>
      <td>- SyTable / SyServerTable: add number filter + documentation <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/685">#685</a></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- FilterSideBar: fix element overlapping <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/679">#679</a></td>
      <td>- SyTable / SyServerTable: add text filter + documentation <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/680">#680</a></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- FooterBar: fix version color <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/668">#668</a></td>
      <td>- SyTable / SyServerTable: add filters global management <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/665">#665</a></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- SySelect: hide caret color in input field (Firefox) <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/667">#667</a></td>
      <td>- DatePicker: add custom period <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/669">#669</a></td>
    </tr>
    <tr style="vertical-align: top;">
      <td></td>
      <td>- DatePicker: improve wording management <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/673">#673</a></td>
    </tr>
    <tr style="vertical-align: top;">
      <td></td>
      <td>- DatePicker: improve documentation <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/671">#671</a></td>
    </tr>
    <tr style="vertical-align: top;">
      <td></td>
      <td>- DatePicker: add combined mode (complexe DatePicker) <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/582">#582</a></td>
    </tr>
    <tr style="vertical-align: top;">
      <td></td>
      <td>- Add SyTable / SyServerTable (complexe Tables) components <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/615">#615</a></td>
    </tr>
  </tbody>
</table>

## v1.0.0 (26-05-2025)

### Composants

<table>
  <thead>
    <tr style="vertical-align: top;">
      <th style="width: 50%">Synapse</th>
      <th style="width: 50%">Portail Agent</th>
    </tr>
  </thead>
  <tbody>
    <tr style="vertical-align: top;">
      <td>- TableToolbar: add filters slot and add missing props on SySelect <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/614">#614</a></td>
      <td>- Add SyTextArea component <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/612">#612</a></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- Fix PaginatedTable + TableToolbar components and stories <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/609">#609</a></td>
      <td>- Add Accordion componant <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/608">#608</a></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- Improve success messages management <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/610">#610</a></td>
      <td>- Fix tokens colors <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/607">#607</a></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- NotificationBar: fix accessibility <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/572">#572</a></td>
      <td>- Add DiacriticPicker <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/595">#595</a>, <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/588">#588</a></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- Fix readonly prop on some components <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/579">#579</a></td>
      <td>- NirField: add custom rules priority <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/586">#586</a></td>
    </tr>
    <tr style="vertical-align: top;">
      <td>- DatePicker: fix display range selection <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/585">#585</a></td>
      <td>- Rules: add holidays management <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/583">#583</a></td>
    </tr>
    <tr style="vertical-align: top;">
      <td></td>
      <td>- CopyBtn: add PA functionnalities <a href="https://github.com/assurance-maladie-digital/design-system-v3/pull/587">#587</a></td>
    </tr>
  </tbody>
</table>

### Documentation
- Fix accessibility introduction page [`#617`](https://github.com/assurance-maladie-digital/design-system-v3/pull/617)

## v0.0.16-alpha (12-05-2025)

### Composants

- SyAlert: fix accessibility issues [`#544`](https://github.com/assurance-maladie-digital/design-system-v3/pull/544)
- SyTextField: fix accessibility issues [`#574`](https://github.com/assurance-maladie-digital/design-system-v3/pull/574)
- DatePicker: fix open calendar when input is already focused [`#573`](https://github.com/assurance-maladie-digital/design-system-v3/pull/573)
- DatePicker: fix text input format [`#577`](https://github.com/assurance-maladie-digital/design-system-v3/pull/577)
- DatePicker: improve date format management [`#576`](https://github.com/assurance-maladie-digital/design-system-v3/pull/576)

### Documentation

- Add page on audits progress [`#575`](https://github.com/assurance-maladie-digital/design-system-v3/pull/575)

## v0.0.15-alpha (28-04-2025)

### Composants

- BackToTopBtn: fix accessibility issues [`#560`](https://github.com/assurance-maladie-digital/design-system-v3/pull/560)
- SkipLink: fix accessibility issues [`#555`](https://github.com/assurance-maladie-digital/design-system-v3/pull/555)
- LangBtn: fix accessibility issues [`#553`](https://github.com/assurance-maladie-digital/design-system-v3/pull/553)
- PageContainer: fix accessibility issues [`#557`](https://github.com/assurance-maladie-digital/design-system-v3/pull/557)
- UserMenuBtn: fix button logout text [`#559`](https://github.com/assurance-maladie-digital/design-system-v3/pull/559)
- HeaderBar: fix focus menus [`#547`](https://github.com/assurance-maladie-digital/design-system-v3/pull/547)
- DatePicker: fix focus accessibility [`#542`](https://github.com/assurance-maladie-digital/design-system-v3/pull/542)
- PhoneField: display default country code [`#545`](https://github.com/assurance-maladie-digital/design-system-v3/pull/545)
- BackBtn / DownloadBtn: fix dark exemples [`#541`](https://github.com/assurance-maladie-digital/design-system-v3/pull/541)
- SySelect: add clearable functionality [`#548`](https://github.com/assurance-maladie-digital/design-system-v3/pull/548)
- SySelect: add state active on selected menu [`#549`](https://github.com/assurance-maladie-digital/design-system-v3/pull/549)
- SySelect: fix editable input [`#552`](https://github.com/assurance-maladie-digital/design-system-v3/pull/552)
- SySelect: fix list position [`#551`](https://github.com/assurance-maladie-digital/design-system-v3/pull/551)
- Pass read-only prop to readonly to be conformed to Vuetify [`#543`](https://github.com/assurance-maladie-digital/design-system-v3/pull/543)
- Add types on issues templates [`#563`](https://github.com/assurance-maladie-digital/design-system-v3/pull/563)

### Documentation

- Improve RGAA pre-audit checklist [`#562`](https://github.com/assurance-maladie-digital/design-system-v3/pull/562)
- DatePicker: improve documentation [`#540`](https://github.com/assurance-maladie-digital/design-system-v3/pull/540)
- PaginatedTable: improve documentation  [`#554`](https://github.com/assurance-maladie-digital/design-system-v3/pull/554)
- Add accessibility issues fixes  [`#546`](https://github.com/assurance-maladie-digital/design-system-v3/pull/546)
- Add breaking changes components details [`#564`](https://github.com/assurance-maladie-digital/design-system-v3/pull/564)

## v0.0.14-alpha (14-04-2025)

### Composants

- DownloadBtn: fix accessibility [`#522`](https://github.com/assurance-maladie-digital/design-system-v3/pull/522)
- HeaderToolbar: improve display [`#519`](https://github.com/assurance-maladie-digital/design-system-v3/pull/519)
- Remove old `vd` classes prefix and replace with `sy` [`#532`](https://github.com/assurance-maladie-digital/design-system-v3/pull/532)
- DatePicker: fix accessibility [`#529`](https://github.com/assurance-maladie-digital/design-system-v3/pull/529)
- CopyBtn: fix accessibility [`#527`](https://github.com/assurance-maladie-digital/design-system-v3/pull/527)
- BackBtn: fix accessibility [`#521`](https://github.com/assurance-maladie-digital/design-system-v3/pull/521)
- FranceConnectBtn: fix accessibility [`#520`](https://github.com/assurance-maladie-digital/design-system-v3/pull/520)
- ChipList: fix clear icon color [`#517`](https://github.com/assurance-maladie-digital/design-system-v3/pull/517)
- SySelect: fix transparent background color [`#482`](https://github.com/assurance-maladie-digital/design-system-v3/pull/482)
- SelectBtnField: fix margins [`#490`](https://github.com/assurance-maladie-digital/design-system-v3/pull/490)
- NirField: add null support [`#501`](https://github.com/assurance-maladie-digital/design-system-v3/pull/501)
- NirField: fix width issue [`#489`](https://github.com/assurance-maladie-digital/design-system-v3/pull/489)
- Improve vitest tests [`#525`](https://github.com/assurance-maladie-digital/design-system-v3/pull/525)
- Update dependencies for `marked` and `semantic-release` [`#531`](https://github.com/assurance-maladie-digital/design-system-v3/pull/531)
- Fix scroll bug with `VMenu` [`#513`](https://github.com/assurance-maladie-digital/design-system-v3/pull/513)
- Fix types and interaction with internal `VMenu` [`#512`](https://github.com/assurance-maladie-digital/design-system-v3/pull/512)
- Fix types export [`#499`](https://github.com/assurance-maladie-digital/design-system-v3/pull/499)
- Fix readOnly attribute on some components [`#496`](https://github.com/assurance-maladie-digital/design-system-v3/pull/496)
- Fix bgColor attribute on some components [`#497`](https://github.com/assurance-maladie-digital/design-system-v3/pull/497)
- Fix linter issue on windows [`#488`](https://github.com/assurance-maladie-digital/design-system-v3/pull/488)
- Add forgotten hyphenations [`#485`](https://github.com/assurance-maladie-digital/design-system-v3/pull/485)

### Documentation

- Add Portail Agent colors + refacto color page [`#516`](https://github.com/assurance-maladie-digital/design-system-v3/pull/516)
- FilterInline: improve stories [`#518`](https://github.com/assurance-maladie-digital/design-system-v3/pull/518)
- SearchListField: fix modelValue [`#514`](https://github.com/assurance-maladie-digital/design-system-v3/pull/514)
- PasswordField: fix title [`#500`](https://github.com/assurance-maladie-digital/design-system-v3/pull/500)
- improve useValidation documentation [`#486`](https://github.com/assurance-maladie-digital/design-system-v3/pull/486)
- UserMenuBtn: fix documentation [`#483`](https://github.com/assurance-maladie-digital/design-system-v3/pull/483)
- NirField: fix import statement [`commit 7228851`](https://github.com/assurance-maladie-digital/design-system-v3/commit/7228851ecd89bebf7804f7a385ec474b7987cf22)

## v0.0.13-alpha (31-03-2025)

### Composants

- Fix some bugs display on Chiplist and DatePicker [`#476`](https://github.com/assurance-maladie-digital/design-system-v3/pull/476)
- Fix messages display on inputs [`#472`](https://github.com/assurance-maladie-digital/design-system-v3/pull/472)
- ChipList: improve variable naming and enhance chip label handling [`#470`](https://github.com/assurance-maladie-digital/design-system-v3/pull/470)
- DatePicker: add forgotten props [`#468`](https://github.com/assurance-maladie-digital/design-system-v3/pull/468)
- DatePicker: improve date inputs [`#460`](https://github.com/assurance-maladie-digital/design-system-v3/pull/460)
- DatePicker: Reduce duplicate watches to improve performance + improve display [`#457`](https://github.com/assurance-maladie-digital/design-system-v3/pull/457)
- Add global validation rules [`#461`](https://github.com/assurance-maladie-digital/design-system-v3/pull/461)
- SearchListField: add missing export [`#464`](https://github.com/assurance-maladie-digital/design-system-v3/pull/464)
- TableToolBar: add missing export [`#452`](https://github.com/assurance-maladie-digital/design-system-v3/pull/452)
- NirField / PhoneField: improve tests coverage [`#456`](https://github.com/assurance-maladie-digital/design-system-v3/pull/456)
- useFieldValidation: Improve tests coverage [`#455`](https://github.com/assurance-maladie-digital/design-system-v3/pull/455)
- SyTextField / SySelect / PasswordField / NirField / PhoneField: make error handling optional  [`#448`](https://github.com/assurance-maladie-digital/design-system-v3/pull/448)
- PaginatedTable: fix style [`#453`](https://github.com/assurance-maladie-digital/design-system-v3/pull/453)
- NotificationBar: fix accessibility [`#445`](https://github.com/assurance-maladie-digital/design-system-v3/pull/445)

### Documentation

- Enhance accessibility pages [`#473`](https://github.com/assurance-maladie-digital/design-system-v3/pull/473), [`#450`](https://github.com/assurance-maladie-digital/design-system-v3/pull/450)
- FileUpload fix type [`#475`](https://github.com/assurance-maladie-digital/design-system-v3/pull/475)
- ChipList: fix documentation and type [`#474`](https://github.com/assurance-maladie-digital/design-system-v3/pull/474), [`#449`](https://github.com/assurance-maladie-digital/design-system-v3/pull/449)
- Add releases page [`#469`](https://github.com/assurance-maladie-digital/design-system-v3/pull/469)
- Add breaking changes page [`#462`](https://github.com/assurance-maladie-digital/design-system-v3/pull/462)
- Fix some imports components exemples [`#471`](https://github.com/assurance-maladie-digital/design-system-v3/pull/471)
- Improve rules documentation [`#467`](https://github.com/assurance-maladie-digital/design-system-v3/pull/467)
- Add tests to usages component [`#454`](https://github.com/assurance-maladie-digital/design-system-v3/pull/454)

## v0.0.12-alpha (19-03-2025)

### Composants

- UploadWorkflow [`#403`](https://github.com/assurance-maladie-digital/design-system-v3/pull/403)
- FilterSideBar [`#425`](https://github.com/assurance-maladie-digital/design-system-v3/pull/425)
- Global improve of states on inputs [`#401`](https://github.com/assurance-maladie-digital/design-system-v3/pull/401)
- DatePicker: fix display of the calendar  [`#439`](https://github.com/assurance-maladie-digital/design-system-v3/pull/439)
- DatePicker: fix on date return [`#429`](https://github.com/assurance-maladie-digital/design-system-v3/pull/429)
- NirField: add customisation options [`#444`](https://github.com/assurance-maladie-digital/design-system-v3/pull/444)
- PeriodField: improve responsiveness and styling [`#432`](https://github.com/assurance-maladie-digital/design-system-v3/pull/432)
- SySelect: improve select value [`#438`](https://github.com/assurance-maladie-digital/design-system-v3/pull/438)

### Documentation

- Add theming options [`#417`](https://github.com/assurance-maladie-digital/design-system-v3/pull/417)
- Add NotificationBar accessibility file [`#446`](https://github.com/assurance-maladie-digital/design-system-v3/pull/446)
- NotificationBar: fix rounded prop in exemples [`#443`](https://github.com/assurance-maladie-digital/design-system-v3/pull/443)
- NotificationBar: improve documentation [`#437`](https://github.com/assurance-maladie-digital/design-system-v3/pull/437)

## v0.0.11-alpha (10-03-2025)

### Composants

- FilterInline [`#416`](https://github.com/assurance-maladie-digital/design-system-v3/pull/416)
- PeriodField: fix display [`#422`](https://github.com/assurance-maladie-digital/design-system-v3/pull/422)
- Fix build [`#414`](https://github.com/assurance-maladie-digital/design-system-v3/pull/414),  [`#415`](https://github.com/assurance-maladie-digital/design-system-v3/pull/415)
- Fix btn global display [`#413`](https://github.com/assurance-maladie-digital/design-system-v3/pull/413)
- Rules: add email [`#381`](https://github.com/assurance-maladie-digital/design-system-v3/pull/381)
- NirField: add width props [`#409`](https://github.com/assurance-maladie-digital/design-system-v3/pull/409)
- DatePicker: fix v-model [`#407`](https://github.com/assurance-maladie-digital/design-system-v3/pull/407)
- ChipList [`#394`](https://github.com/assurance-maladie-digital/design-system-v3/pull/394)
- SyTextField:  error handling [`#395`](https://github.com/assurance-maladie-digital/design-system-v3/pull/395)
- DatePicker: add text input [`#386`](https://github.com/assurance-maladie-digital/design-system-v3/pull/386)
- PaginatedTable [`#383`](https://github.com/assurance-maladie-digital/design-system-v3/pull/383)

### Documentation

- Add accessibility on components pages (package 6) [`#423`](https://github.com/assurance-maladie-digital/design-system-v3/pull/423)
- Homepage + components page + templates page + fix nav [`#402`](https://github.com/assurance-maladie-digital/design-system-v3/pull/402)
- Add migration page [`#393`](https://github.com/assurance-maladie-digital/design-system-v3/pull/393)
- Add usages components pages [`#387`](https://github.com/assurance-maladie-digital/design-system-v3/pull/387)
- Fix page Pré-audit [`#418`](https://github.com/assurance-maladie-digital/design-system-v3/pull/418)
- Add content for accessibility [`#398`](https://github.com/assurance-maladie-digital/design-system-v3/pull/398)
- Add content for kit de pré-audit [`#397`](https://github.com/assurance-maladie-digital/design-system-v3/pull/397)
- Fix colors page [`#412`](https://github.com/assurance-maladie-digital/design-system-v3/pull/412)
- Fix pages content [`#411`](https://github.com/assurance-maladie-digital/design-system-v3/pull/411)
- Add content on typo page [`#396`](https://github.com/assurance-maladie-digital/design-system-v3/pull/396)

## v0.0.10-alpha (17-02-2025)

### Composants

- TableToolbar [`#388`](https://github.com/assurance-maladie-digital/design-system-v3/pull/388)
- FileList [`#377`](https://github.com/assurance-maladie-digital/design-system-v3/pull/377)
- FilePreview [`#382`](https://github.com/assurance-maladie-digital/design-system-v3/pull/382)
- PeriodField [`#368`](https://github.com/assurance-maladie-digital/design-system-v3/pull/368)
- SyAlert: add click:close event [`#379`](https://github.com/assurance-maladie-digital/design-system-v3/pull/379)

### Documentation

-  Add accessibility on components pages (package 5) [`#380`](https://github.com/assurance-maladie-digital/design-system-v3/pull/380)

## v0.0.9-alpha (06-02-2025)

### Composants

- FileUpload [`#371`](https://github.com/assurance-maladie-digital/design-system-v3/pull/371)
- SelectBtnField [`#356`](https://github.com/assurance-maladie-digital/design-system-v3/pull/356)
- SearchListField [`#351`](https://github.com/assurance-maladie-digital/design-system-v3/pull/351)
- RatingPicker [`#353`](https://github.com/assurance-maladie-digital/design-system-v3/pull/353)
- RangeField [`#355`](https://github.com/assurance-maladie-digital/design-system-v3/pull/355)
- DatePicker v1 [`#365`](https://github.com/assurance-maladie-digital/design-system-v3/pull/365)
- Fix PhoneField bug [`#360`](https://github.com/assurance-maladie-digital/design-system-v3/pull/360)
- Fix CI [`#374`](https://github.com/assurance-maladie-digital/design-system-v3/pull/374)
- Fix Tokens import [`#370`](https://github.com/assurance-maladie-digital/design-system-v3/pull/370)
- Fix TS errors on build [`#357`](https://github.com/assurance-maladie-digital/design-system-v3/pull/357)

### Documentation

- Add accessibility on components pages (package 4) [`#366`](https://github.com/assurance-maladie-digital/design-system-v3/pull/366)
- Add theme customisation page [`#363`](https://github.com/assurance-maladie-digital/design-system-v3/pull/363)

## v0.0.8-alpha (24-01-2025)

### Composants

- ContextualMenu [`#328`](https://github.com/assurance-maladie-digital/design-system-v3/pull/328)
- PasswordField [`#327`](https://github.com/assurance-maladie-digital/design-system-v3/pull/327)
- ExternalLinks [`#326`](https://github.com/assurance-maladie-digital/design-system-v3/pull/326)
- Fix CookieBanner accessibility [`#301`](https://github.com/assurance-maladie-digital/design-system-v3/pull/301)
- Fix HeaderNavigationBar [`#322`](https://github.com/assurance-maladie-digital/design-system-v3/pull/322)
- Add StyleLint [`#323`](https://github.com/assurance-maladie-digital/design-system-v3/pull/323)
- Add PA theme [`#345`](https://github.com/assurance-maladie-digital/design-system-v3/pull/345), [`#346`](https://github.com/assurance-maladie-digital/design-system-v3/pull/346), [`#347`](https://github.com/assurance-maladie-digital/design-system-v3/pull/347), [`#348`](https://github.com/assurance-maladie-digital/design-system-v3/pull/348), [`#349`](https://github.com/assurance-maladie-digital/design-system-v3/pull/349)

### Documentation

- Improve Vuetify page [`#350`](https://github.com/assurance-maladie-digital/design-system-v3/pull/350)
- Add issues page and templates [`#343`](https://github.com/assurance-maladie-digital/design-system-v3/pull/343)
- Fix doc DialogBox [`#334`](https://github.com/assurance-maladie-digital/design-system-v3/pull/334)
- Fix doc NotFoundPage [`#339`](https://github.com/assurance-maladie-digital/design-system-v3/pull/339)
- Fix doc PasswordField [`#342`](https://github.com/assurance-maladie-digital/design-system-v3/pull/342)
- Fix doc NotificationBar [`#338`](https://github.com/assurance-maladie-digital/design-system-v3/pull/338)
- Fix doc CookieBanner [`#344`](https://github.com/assurance-maladie-digital/design-system-v3/pull/344)

## v0.0.7-alpha (27-12-2024)

### Composants

- Improve components/doc and fix bugs [`#317`](https://github.com/assurance-maladie-digital/design-system-v3/pull/317), [`#316`](https://github.com/assurance-maladie-digital/design-system-v3/pull/316), [`#314`](https://github.com/assurance-maladie-digital/design-system-v3/pull/314), [`#313`](https://github.com/assurance-maladie-digital/design-system-v3/pull/313), [`#311`](https://github.com/assurance-maladie-digital/design-system-v3/pull/311), [`#310`](https://github.com/assurance-maladie-digital/design-system-v3/pull/310), [`#309`](https://github.com/assurance-maladie-digital/design-system-v3/pull/309), [`#308`](https://github.com/assurance-maladie-digital/design-system-v3/pull/308), [`#307`](https://github.com/assurance-maladie-digital/design-system-v3/pull/307), [`#306`](https://github.com/assurance-maladie-digital/design-system-v3/pull/306), [`#305`](https://github.com/assurance-maladie-digital/design-system-v3/pull/305), [`#304`](https://github.com/assurance-maladie-digital/design-system-v3/pull/304), [`#303`](https://github.com/assurance-maladie-digital/design-system-v3/pull/303), [`#302`](https://github.com/assurance-maladie-digital/design-system-v3/pull/302), [`#300`](https://github.com/assurance-maladie-digital/design-system-v3/pull/300), [`#299`](https://github.com/assurance-maladie-digital/design-system-v3/pull/299), [`#298`](https://github.com/assurance-maladie-digital/design-system-v3/pull/298), [`#296`](https://github.com/assurance-maladie-digital/design-system-v3/pull/296)

## v0.0.6-alpha (23-12-2024)

### Composants

- NirField/Rules [`#264`](https://github.com/assurance-maladie-digital/design-system-v3/pull/264)
- CookieBanner/CookiesSelection [`#256`](https://github.com/assurance-maladie-digital/design-system-v3/pull/256)
- Fix UserMenuBtn [`#277`](https://github.com/assurance-maladie-digital/design-system-v3/pull/277)
- Set Arial default font [`#266`](https://github.com/assurance-maladie-digital/design-system-v3/pull/266)
- Fix SyForms components [`#263`](https://github.com/assurance-maladie-digital/design-system-v3/pull/263)
- Change Alert to SyAlert [`#270`](https://github.com/assurance-maladie-digital/design-system-v3/pull/270)

### Documentation

- Add accessibility on components pages (package 2-3) [`#271`](https://github.com/assurance-maladie-digital/design-system-v3/pull/271), [`#293`](https://github.com/assurance-maladie-digital/design-system-v3/pull/293), [`#294`](https://github.com/assurance-maladie-digital/design-system-v3/pull/294)

## v0.0.5-alpha (11-12-2024)

### Composants

- Change CustomComponents to SyComponents [`#261`](https://github.com/assurance-maladie-digital/design-system-v3/pull/261)
- Errors pages [`#245`](https://github.com/assurance-maladie-digital/design-system-v3/pull/245)
- UserMenuBtn + CustomBtnSelect [`#235`](https://github.com/assurance-maladie-digital/design-system-v3/pull/235)
- DialogBox [`#238`](https://github.com/assurance-maladie-digital/design-system-v3/pull/238)
- Add rules management [`#252`](https://github.com/assurance-maladie-digital/design-system-v3/pull/252)
- Add dark theme and fix theming management [`#234`](https://github.com/assurance-maladie-digital/design-system-v3/pull/234)

### Documentation

- Add accessibility on components pages (package 1) [`#246`](https://github.com/assurance-maladie-digital/design-system-v3/pull/246)
- Add fondamentaux/guidelines content [`#244`](https://github.com/assurance-maladie-digital/design-system-v3/pull/244)

## v0.0.4-alpha (26-11-2024)

### Composants

- Header [`#202`](https://github.com/assurance-maladie-digital/design-system-v3/pull/202)
- Header usages [`#215`](https://github.com/assurance-maladie-digital/design-system-v3/pull/215)
- HeaderToolbar [`#201`](https://github.com/assurance-maladie-digital/design-system-v3/pull/201)
- SubHeader [`#188`](https://github.com/assurance-maladie-digital/design-system-v3/pull/188)
- CustomTextField [`#209`](https://github.com/assurance-maladie-digital/design-system-v3/pull/209)
- CustomSelect [`#189`](https://github.com/assurance-maladie-digital/design-system-v3/pull/189)
- CustomInputSelect [`#200`](https://github.com/assurance-maladie-digital/design-system-v3/pull/200)
- PhoneField [`#185`](https://github.com/assurance-maladie-digital/design-system-v3/pull/185)
- DataList/DataListGroup: add components + composable [`#165`](https://github.com/assurance-maladie-digital/design-system-v3/pull/165)
- Export notification service [`#192`](https://github.com/assurance-maladie-digital/design-system-v3/pull/192)
- Resolve the sass deprecation warning: The legacy JS API is deprecated [`#186`](https://github.com/assurance-maladie-digital/design-system-v3/pull/186)

### Documentation

- Add accessibility exemple page [`#230`](https://github.com/assurance-maladie-digital/design-system-v3/pull/230)
- Remove debug log from addCustomIcon function [`#226`](https://github.com/assurance-maladie-digital/design-system-v3/pull/226) 
- Add favicon to storybook [`#225`](https://github.com/assurance-maladie-digital/design-system-v3/pull/225)
- Fix main menu [`#222`](https://github.com/assurance-maladie-digital/design-system-v3/pull/222)
- Fix doc structure [`#219`](https://github.com/assurance-maladie-digital/design-system-v3/pull/219)
- Fix services url [`#218`](https://github.com/assurance-maladie-digital/design-system-v3/pull/218)
- Improve services pages [`#217`](https://github.com/assurance-maladie-digital/design-system-v3/pull/217)

## v0.0.3-alpha (04-11-2024)

### Composants

- Fix vuetify import [`#181`](https://github.com/assurance-maladie-digital/design-system-v3/pull/181)
- Ajout de la version beta du complexMenu [`#180`](https://github.com/assurance-maladie-digital/design-system-v3/pull/180)
- Fix components export [`#179`](https://github.com/assurance-maladie-digital/design-system-v3/pull/179)
- Fix the Sass deprecated warning on build [`#177`](https://github.com/assurance-maladie-digital/design-system-v3/pull/177)
- Fix changelog link [`#175`](https://github.com/assurance-maladie-digital/design-system-v3/pull/175)

## v0.0.2-alpha (30-10-2024)

### Composants

- Add FooterBar [`#164`](https://github.com/assurance-maladie-digital/design-system-v3/pull/164)
- Add SocialMediaLinks [`#146`](https://github.com/assurance-maladie-digital/design-system-v3/pull/146)
- Add CollapsibleList [`#144`](https://github.com/assurance-maladie-digital/design-system-v3/pull/144)
- Add Logo [`#158`](https://github.com/assurance-maladie-digital/design-system-v3/pull/158)
- Add CustomInputSelect [`#150`](https://github.com/assurance-maladie-digital/design-system-v3/pull/150)
- Add CustomSelect [`#143`](https://github.com/assurance-maladie-digital/design-system-v3/pull/143)

## v0.0.0-alpha.0 (09-10-2024)

### Composants

- Add FranceConnectBtn component [`#95`](https://github.com/assurance-maladie-digital/design-system-v3/pull/95)
- Add NotificationBar component [`#51`](https://github.com/assurance-maladie-digital/design-system-v3/pull/51)
- Add BackBtn component [`#92`](https://github.com/assurance-maladie-digital/design-system-v3/pull/92)
- Add DownloadBtn component [`#120`](https://github.com/assurance-maladie-digital/design-system-v3/pull/120)
- Add BackToTop component  [`#91`](https://github.com/assurance-maladie-digital/design-system-v3/pull/91)
- Add SkipLink component [`#84`](https://github.com/assurance-maladie-digital/design-system-v3/pull/84)
- Add LangBtn component [`#86`](https://github.com/assurance-maladie-digital/design-system-v3/pull/86)
- Add CopyBtn component [`#81`](https://github.com/assurance-maladie-digital/design-system-v3/pull/81)
- Add Alert component [`#58`](https://github.com/assurance-maladie-digital/design-system-v3/pull/58)
- Add PageContainer component [`#78`](https://github.com/assurance-maladie-digital/design-system-v3/pull/78)

### Documentation

- Improve doc architecture [`#119`](https://github.com/assurance-maladie-digital/design-system-v3/pull/119)