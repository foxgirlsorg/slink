# HeroUI styles guide (slink client)

Source of truth for restyling the SvelteKit client with HeroUI v3's framework-agnostic styles (`@heroui/styles` 3.2.8). HeroUI itself is React-only; we use its CSS and its tailwind-variants recipes from Svelte.

Everything below was checked against `node_modules/@heroui/styles/dist` and the wiring in `src/app.css` and `src/theme/heroui.css`. The recipe tables at the end were generated from the package source.

## 1. What is wired

| File                                       | Role                                                                                                                                                                                                    |
| ------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `src/app.css`                              | Imports `@heroui/styles/themes/shared/theme.css` (HeroUI's Tailwind names) **before** `./theme/index.css`, so the app's own tokens win name conflicts. Then imports `./theme/heroui.css`.               |
| `src/theme/heroui.css`                     | The bridge. Imports HeroUI's base, component, utility and variant CSS (in HeroUI's layers), sets HeroUI's plain CSS variables from the app contract, and holds the scoped remaps for conflicting names. |
| `src/theme/index.css`, `core/`, `presets/` | Unchanged. The app contract (`--color-background`, `--color-primary`, `--radius`, ...) is still the only thing themes set.                                                                              |

Rules for the wiring:

- **Do not import `@heroui/styles/css` or `@heroui/styles/themes/default`.** They declare `--radius: 0.5rem` and hard-coded light/dark palettes in a layer that overrides the app's radius and colors.
- **Do not import `@heroui/styles/themes/shared/theme.css` after the app theme.** It would re-register `--color-accent`, `--color-muted`, and the other app names with HeroUI's meaning.
- Keep HeroUI's CSS in the `components` layer. Tailwind utilities in app markup then override HeroUI component rules, which is what you want when you tweak a single property.

## 2. Dark mode and presets

HeroUI's own dark mode (`.dark`, `[data-theme=dark]` blocks) is not imported. Instead every HeroUI color is `var(--color-*)` of the app contract, and the app contract already uses `light-dark()`. The app sets `color-scheme` on `<html>` for `.light` (light), `.dark` (dark) and `.system` (`light dark`, which follows `prefers-color-scheme`). So:

- `.dark` on `<html>` gives dark HeroUI components.
- `.system` with `prefers-color-scheme: dark` gives dark HeroUI components.
- `.light` gives light HeroUI components.

No `dark:` variant is needed on HeroUI components. Presets (`[data-theme='<id>']`) change `--color-*` values, and the HeroUI variables follow them because they reference those tokens with `var()`.

## 3. Using recipes from Svelte

The recipes return BEM class strings. You apply them with `class=`. The CSS is already loaded globally by `app.css`, so no other import is needed.

```svelte
<script lang="ts">
  import { buttonVariants } from '@heroui/styles/components/button';
  import { modalVariants } from '@heroui/styles/components/modal';

  let { variant = 'primary', size = 'md' } = $props();

  // Slot recipes return one function per slot
  const m = modalVariants({ size: 'lg' });
</script>

<button class={buttonVariants({ variant, size })}>Save</button>

<div class={m.backdrop()}>
  <div class={m.container()}>
    <div class={m.dialog()}>
      <header class={m.header()}><h2 class={m.heading()}>Title</h2></header>
      <div class={m.body()}>Body</div>
      <footer class={m.footer()}></footer>
    </div>
  </div>
</div>
```

Verified: `buttonVariants({ variant: 'primary', size: 'sm' })` returns `button button--sm button--primary`, and `alertVariants({ status: 'danger' }).title()` returns `alert__title`. Both the per-component path and the root import work:

```ts
import { buttonVariants } from '@heroui/styles/components/button'; // per component (recommended)
import { buttonVariants, focusRingClasses } from '@heroui/styles';   // root (pulls every recipe, tree-shaken)
```

Notes:

- Recipe calls return plain strings. To add app utilities, use an array: `class={[buttonVariants({ variant: 'danger' }), 'mt-2']}`. `tailwind-merge` does not dedupe HeroUI's BEM classes.
- Slot recipes (`modalVariants`, `cardVariants`, `tabsVariants`, ...) are functions per slot: `m.dialog()`. The slot function accepts the same variant props as the recipe.
- Some recipes return the base class only (for example `textFieldVariants`, `descriptionVariants`). Those are plain strings with the variant classes appended.
- Helper strings exported from `@heroui/styles`: `focusRingClasses`, `disabledClasses`, `ariaDisabledClasses`. They are Tailwind utility strings for the `focus-visible:`, `disabled:` and `aria-disabled:` states.
- HeroUI's CSS keys its interaction states on React Aria attributes (`data-hovered`, `data-pressed`, `data-focus-visible`, `data-selected`, `data-invalid`, `data-disabled`, and so on). If a bits-ui component sets different attributes, the matching state will not be styled. Check hover, pressed, focus and disabled states per component.

## 4. Color and token mapping (HeroUI plain variable to app contract)

HeroUI component CSS reads these plain variables with `var()`. `heroui.css` defines them. "Source" is the app token they follow.

| HeroUI variable                                                                               | Source                                                             | Meaning in HeroUI                                           |
| --------------------------------------------------------------------------------------------- | ------------------------------------------------------------------ | ----------------------------------------------------------- |
| `--background`, `--foreground`                                                                | `--color-background`, `--color-foreground`                         | page base                                                   |
| `--surface`, `--surface-foreground`                                                           | `--color-card`                                                     | cards, non-floating containers                              |
| `--surface-secondary`, `--surface-tertiary`                                                   | `--color-muted-soft`, `--color-muted`                              | nested surfaces                                             |
| `--overlay`, `--overlay-foreground`                                                           | `--color-popover`, `--color-on-popover`                            | menus, popovers, modals                                     |
| `--muted`                                                                                     | `--color-foreground-muted`                                         | secondary text                                              |
| `--accent`, `--accent-foreground`                                                             | `--color-primary`, `--color-on-primary`                            | **brand / primary**. HeroUI's "accent" is its primary color |
| `--accent-soft`, `--accent-soft-foreground`, `--accent-hover`                                 | derived from `--accent`                                            | soft brand fills                                            |
| `--default`, `--default-foreground`                                                           | `--color-muted`, `--color-foreground`                              | neutral control fill (secondary buttons, ghost hover)       |
| `--success`, `--warning`, `--danger` (+ `-foreground`, `-soft`, `-soft-foreground`, `-hover`) | `--color-success` etc., foregrounds from `--color-on-success` etc. | status                                                      |
| `--border`, `--separator`                                                                     | `--color-border`                                                   | borders and dividers                                        |
| `--focus`                                                                                     | `--color-ring`                                                     | focus ring                                                  |
| `--link`                                                                                      | `--color-primary-text`                                             | link text                                                   |
| `--field-background`                                                                          | `--color-input`                                                    | filled form fields (input, textarea, select)                |
| `--field-foreground`, `--field-placeholder`                                                   | `--color-foreground`, `--color-foreground-muted`                   | field text                                                  |
| `--field-border`                                                                              | `--border` (1px, `--field-border-width`)                           | field border                                                |
| `--surface-shadow`, `--overlay-shadow`                                                        | `--shadow-raised`, `--shadow-overlay`                              | elevation (fallback `none`)                                 |
| `--backdrop`                                                                                  | `--color-scrim` at 50%                                             | modal and drawer backdrop                                   |
| `--radius`                                                                                    | **not redefined**, the app's `--radius` is used                    | corner radius                                               |
| `--border-width`, `--ring-offset-width`, `--disabled-opacity`, cursors                        | fixed values                                                       | sizing and states                                           |

Corner radius: HeroUI's `rounded-*` names (`rounded-xs` to `rounded-4xl`, `rounded-field`) resolve against the app's `--radius`, so `--radius` in a theme changes HeroUI corners too.

## 5. Tailwind utilities: name conflicts and rules

Tailwind v4 keeps one value per theme name. The app registers its tokens after HeroUI's, so on a shared name the **app's meaning wins** for every utility and for HeroUI CSS that `@apply`s it. HeroUI's `text-muted` and `bg-accent` would otherwise resolve to surface tones, so `heroui.css` contains scoped remaps for the 52 HeroUI selectors that use them. Those remaps restore the HeroUI meaning on the same element only.

Shared names and the rule for app code:

| Utility                                                                                    | App meaning (use this in app code)                                                                              | HeroUI meaning                         | Rule                                                                                                                      |
| ------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------- | -------------------------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| `text-foreground`                                                                          | body text                                                                                                       | foreground                             | use                                                                                                                       |
| `text-foreground-muted`, `text-foreground-soft`, `text-foreground-subtle`                  | secondary text                                                                                                  | `text-muted`                           | **use these for muted text**                                                                                              |
| `text-muted`                                                                               | (not defined as text) it is a **surface tone**                                                                  | muted text                             | **never use in app code** (it would be near-invisible text). HeroUI CSS already handles its own usage through the remaps  |
| `bg-muted`, `bg-muted-soft`, `bg-muted-hover`                                              | surface tone (145 uses in app)                                                                                  | `bg-muted` (separators, indicators)    | use the app meaning in app code                                                                                           |
| `bg-card`, `bg-popover`, `bg-overlay`                                                      | surfaces                                                                                                        | `bg-surface`, `bg-overlay` (same tone) | use `bg-card`                                                                                                             |
| `bg-surface`                                                                               | (not used by app) HeroUI card tone, equal to `bg-card`                                                          |                                        | allowed, prefer `bg-card`                                                                                                 |
| `bg-accent`, `text-accent`, `border-accent`                                                | the app's **accent** (indigo in default preset, about 90 uses across `bg-`, `text-` and `border-accent` in app) | HeroUI's accent (brand)                | in app code, `accent` means the app accent. For the HeroUI brand color use `bg-primary`, `text-primary`, `border-primary` |
| `bg-primary`, `text-primary`                                                               | the app **primary** color                                                                                       | HeroUI's `accent`                      | use for brand fills, the same color HeroUI `variant="primary"` buttons use                                                |
| `bg-accent-soft`, `bg-accent-hover`, `text-accent-foreground`, `bg-accent-soft-foreground` | not defined by the app                                                                                          | HeroUI brand variants                  | HeroUI-only names, safe to use. They follow `--color-primary`                                                             |
| `border-border`                                                                            | border color                                                                                                    | border                                 | use                                                                                                                       |
| `bg-background`, `text-background`                                                         | page base                                                                                                       | page base                              | use                                                                                                                       |
| `bg-success`, `bg-warning`, `bg-danger` (and `-foreground`/`-soft` variants)               | status colors                                                                                                   | same                                   | use. For HeroUI status foregrounds use `text-success-foreground` etc.                                                     |
| `ring-focus`, `outline-focus`                                                              | (not defined by the app)                                                                                        | focus ring color                       | use for focus rings. Equals the app `--color-ring`                                                                        |
| `rounded-*` (`xs` to `3xl`)                                                                | app radius scale (`--radius-lg` = `--radius`)                                                                   | same names, same scale                 | use                                                                                                                       |
| `rounded-field`, `rounded-4xl`                                                             | not defined by the app                                                                                          | HeroUI field and extra-large radius    | HeroUI-only, safe                                                                                                         |
| `shadow-overlay`                                                                           | app overlay shadow                                                                                              | HeroUI overlay shadow                  | app value wins, which is what app code expects                                                                            |
| `shadow-surface`, `shadow-field`                                                           | not defined by the app                                                                                          | HeroUI elevation                       | HeroUI-only, safe                                                                                                         |
| `bg-backdrop`                                                                              | not defined by the app                                                                                          | modal backdrop                         | HeroUI-only, safe                                                                                                         |

If you need a HeroUI variable that has no utility, use `var(--accent)`, `var(--muted)` and the other names from section 4 in a `style` attribute or a CSS rule.

### Surfaces inside HeroUI components

A HeroUI `Card` or `Modal` gives you HeroUI's surface. App content placed inside uses the app's own utilities (`bg-muted`, `bg-accent`) and keeps the app meaning. The scoped remaps change only the color properties of HeroUI's own selectors, so app utilities inside a HeroUI container are not affected.

## 6. Known limits and environment notes

- **Node version**: `@sveltejs/kit` 3.1.1 and several dev dependencies require Node 22.17 or newer. On Node 20 (the machine used for this setup), `pnpm install` needs `--config.engine-strict=false`, and `vite build` compiles the CSS and bundles but then fails in SvelteKit's prerender step with `Promise.withResolvers is not a function`. This also happens without the HeroUI changes. Use Node 22+ for a full build.
- **Build side effects**: `vite build` (through the wuchale and iconify plugins) rewrites tracked files `src/locales/*.po`, `src/theme.icons.ts` and `src/lib/server/hooks/manifest.gen.ts`. Revert them if they are not part of your change.
- **CSS size**: HeroUI adds about 440 KB of uncompressed CSS (the app CSS is about 650 KB without it). To import less, change the import list in `heroui.css`.
- **Duplicate tailwind-variants**: `@heroui/styles` depends on `tailwind-variants@4.0.2`, the app pins `4.0.1`. pnpm installs both. The recipes run on the nested copy. Align the versions when you can.
- **Peer dependencies**: `tailwindcss >= 4.0.0` (the app has 4.3.4). No other peers.
- **`motion-reduce:` and `motion-safe:`** are redefined by HeroUI's variants to also honor `data-reduce-motion="true|false"`. Existing app uses still work, and the explicit attribute now overrides the OS setting.
- **HeroUI `components/*.css` has no rule for some class names**, such as `kbd--default`, `toast--default`, `list-box--danger`, `switch__icon` and the `drawer__dialog--left|right|bottom` placements. Those values are valid but add no styling. They are marked in the tables below.
- **Scoped remaps are generated**: the 52 rules at the end of `heroui.css` mirror `@apply` lines in `node_modules/@heroui/styles/dist/components`. Regenerate them when `@heroui/styles` is upgraded, and re-check the conflict table.
- **Not verified in a browser**: the wiring was verified by a production CSS build, by inspecting the generated CSS, and by `pnpm check`. Visual results per theme and per dark mode have not been checked in a running app.

## 7. Components and recipes

85 recipes map to HeroUI component CSS files (`@heroui/styles/components/<name>`). Each row in the generated tables below shows the import, base class, slot classes and variant values. Values marked "no CSS rule" are valid but unstyled.

| Component            | Import path                       | Recipe                       |
| -------------------- | --------------------------------- | ---------------------------- |
| Accordion            | `components/accordion`            | `accordionVariants`          |
| Alert                | `components/alert`                | `alertVariants`              |
| Alert dialog         | `components/alert-dialog`         | `alertDialogVariants`        |
| Autocomplete         | `components/autocomplete`         | `autocompleteVariants`       |
| Avatar               | `components/avatar`               | `avatarVariants`             |
| Avatar group         | `components/avatar-group`         | `avatarGroupVariants`        |
| Badge                | `components/badge`                | `badgeVariants`              |
| Breadcrumbs          | `components/breadcrumbs`          | `breadcrumbsVariants`        |
| Button               | `components/button`               | `buttonVariants`             |
| Button group         | `components/button-group`         | `buttonGroupVariants`        |
| Calendar             | `components/calendar`             | `calendarVariants`           |
| Calendar year picker | `components/calendar-year-picker` | `calendarYearPickerVariants` |
| Card                 | `components/card`                 | `cardVariants`               |
| Checkbox             | `components/checkbox`             | `checkboxVariants`           |
| Checkbox group       | `components/checkbox-group`       | `checkboxGroupVariants`      |
| Chip                 | `components/chip`                 | `chipVariants`               |
| Close button         | `components/close-button`         | `closeButtonVariants`        |
| Color area           | `components/color-area`           | `colorAreaVariants`          |
| Color field          | `components/color-field`          | `colorFieldVariants`         |
| Color input group    | `components/color-input-group`    | `colorInputGroupVariants`    |
| Color picker         | `components/color-picker`         | `colorPickerVariants`        |
| Color slider         | `components/color-slider`         | `colorSliderVariants`        |
| Color swatch         | `components/color-swatch`         | `colorSwatchVariants`        |
| Color swatch picker  | `components/color-swatch-picker`  | `colorSwatchPickerVariants`  |
| Combo box            | `components/combo-box`            | `comboBoxVariants`           |
| Date field           | `components/date-field`           | `dateFieldVariants`          |
| Date input group     | `components/date-input-group`     | `dateInputGroupVariants`     |
| Date picker          | `components/date-picker`          | `datePickerVariants`         |
| Date range picker    | `components/date-range-picker`    | `dateRangePickerVariants`    |
| Description          | `components/description`          | `descriptionVariants`        |
| Disclosure           | `components/disclosure`           | `disclosureVariants`         |
| Disclosure group     | `components/disclosure-group`     | `disclosureGroupVariants`    |
| Drawer               | `components/drawer`               | `drawerVariants`             |
| Dropdown             | `components/dropdown`             | `dropdownVariants`           |
| Empty state          | `components/empty-state`          | `emptyStateVariants`         |
| Error message        | `components/error-message`        | `errorMessageVariants`       |
| Field error          | `components/field-error`          | `fieldErrorVariants`         |
| Fieldset             | `components/fieldset`             | `fieldsetVariants`           |
| Header               | `components/header`               | `headerVariants`             |
| Input                | `components/input`                | `inputVariants`              |
| Input group          | `components/input-group`          | `inputGroupVariants`         |
| Input OTP            | `components/input-otp`            | `inputOTPVariants`           |
| Kbd                  | `components/kbd`                  | `kbdVariants`                |
| Label                | `components/label`                | `labelVariants`              |
| Link                 | `components/link`                 | `linkVariants`               |
| List box             | `components/list-box`             | `listboxVariants`            |
| List box item        | `components/list-box-item`        | `listboxItemVariants`        |
| List box section     | `components/list-box-section`     | `listboxSectionVariants`     |
| Menu                 | `components/menu`                 | `menuVariants`               |
| Menu item            | `components/menu-item`            | `menuItemVariants`           |
| Menu section         | `components/menu-section`         | `menuSectionVariants`        |
| Meter                | `components/meter`                | `meterVariants`              |
| Modal                | `components/modal`                | `modalVariants`              |
| Number field         | `components/number-field`         | `numberFieldVariants`        |
| Pagination           | `components/pagination`           | `paginationVariants`         |
| Popover              | `components/popover`              | `popoverVariants`            |
| Progress bar         | `components/progress-bar`         | `progressBarVariants`        |
| Progress circle      | `components/progress-circle`      | `progressCircleVariants`     |
| Radio                | `components/radio`                | `radioVariants`              |
| Radio group          | `components/radio-group`          | `radioGroupVariants`         |
| Range calendar       | `components/range-calendar`       | `rangeCalendarVariants`      |
| Scroll shadow        | `components/scroll-shadow`        | `scrollShadowVariants`       |
| Search field         | `components/search-field`         | `searchFieldVariants`        |
| Select               | `components/select`               | `selectVariants`             |
| Separator            | `components/separator`            | `separatorVariants`          |
| Sheet                | `components/sheet`                | `sheetVariants`              |
| Skeleton             | `components/skeleton`             | `skeletonVariants`           |
| Slider               | `components/slider`               | `sliderVariants`             |
| Spinner              | `components/spinner`              | `spinnerVariants`            |
| Surface              | `components/surface`              | `surfaceVariants`            |
| Switch               | `components/switch`               | `switchVariants`             |
| Switch group         | `components/switch-group`         | `switchGroupVariants`        |
| Table                | `components/table`                | `tableVariants`              |
| Tabs                 | `components/tabs`                 | `tabsVariants`               |
| Tag                  | `components/tag`                  | `tagVariants`                |
| Tag group            | `components/tag-group`            | `tagGroupVariants`           |
| Textarea             | `components/textarea`             | `textAreaVariants`           |
| Text field           | `components/textfield`            | `textFieldVariants`          |
| Time field           | `components/time-field`           | `timeFieldVariants`          |
| Toast                | `components/toast`                | `toastVariants`              |
| Toggle button        | `components/toggle-button`        | `toggleButtonVariants`       |
| Toggle button group  | `components/toggle-button-group`  | `toggleButtonGroupVariants`  |
| Toolbar              | `components/toolbar`              | `toolbarVariants`            |
| Tooltip              | `components/tooltip`              | `tooltipVariants`            |
| Typography           | `components/typography`           | `typographyVariants`         |

Every component CSS file in the package has a recipe with the same name. The only other CSS file is `components/index.css`, which is the aggregator.

## 8. Generated recipe reference

Generated by reading each `*.styles.js` in `node_modules/@heroui/styles/dist/components`. Every class name in the tables exists in the package CSS except the ones marked "no CSS rule". Regenerate this section when the package version changes.

#### `accordionVariants`

Import: `import { accordionVariants } from "@heroui/styles/components/accordion";`

| Slot        | Class                   |
| ----------- | ----------------------- |
| `base`      | `accordion`             |
| `body`      | `accordion__body`       |
| `bodyInner` | `accordion__body-inner` |
| `heading`   | `accordion__heading`    |
| `indicator` | `accordion__indicator`  |
| `item`      | `accordion__item`       |
| `panel`     | `accordion__panel`      |
| `trigger`   | `accordion__trigger`    |

| Variant   | Values (class applied)                                 | Default |
| --------- | ------------------------------------------------------ | ------- |
| `variant` | `default` → ``, `surface` → `base: accordion--surface` | -       |

#### `alertVariants`

Import: `import { alertVariants } from "@heroui/styles/components/alert";`

| Slot          | Class                |
| ------------- | -------------------- |
| `base`        | `alert`              |
| `content`     | `alert__content`     |
| `description` | `alert__description` |
| `indicator`   | `alert__indicator`   |
| `title`       | `alert__title`       |

| Variant  | Values (class applied)                                                                                                                                                         | Default   |
| -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------- |
| `status` | `accent` → `base: alert--accent`, `danger` → `base: alert--danger`, `default` → `base: alert--default`, `success` → `base: alert--success`, `warning` → `base: alert--warning` | `default` |

#### `alertDialogVariants`

Import: `import { alertDialogVariants } from "@heroui/styles/components/alert-dialog";`

| Slot           | Class                         |
| -------------- | ----------------------------- |
| `backdrop`     | `alert-dialog__backdrop`      |
| `body`         | `alert-dialog__body`          |
| `closeTrigger` | `alert-dialog__close-trigger` |
| `container`    | `alert-dialog__container`     |
| `dialog`       | `alert-dialog__dialog`        |
| `footer`       | `alert-dialog__footer`        |
| `header`       | `alert-dialog__header`        |
| `heading`      | `alert-dialog__heading`       |
| `icon`         | `alert-dialog__icon`          |
| `trigger`      | `alert-dialog__trigger`       |

| Variant   | Values (class applied)                                                                                                                                                                                                                          | Default  |
| --------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| `size`    | `cover` → `dialog: alert-dialog__dialog--cover`, `lg` → `dialog: alert-dialog__dialog--lg`, `md` → `dialog: alert-dialog__dialog--md`, `sm` → `dialog: alert-dialog__dialog--sm`, `xs` → `dialog: alert-dialog__dialog--xs`                     | `md`     |
| `status`  | `accent` → `icon: alert-dialog__icon--accent`, `danger` → `icon: alert-dialog__icon--danger`, `default` → `icon: alert-dialog__icon--default`, `success` → `icon: alert-dialog__icon--success`, `warning` → `icon: alert-dialog__icon--warning` | `danger` |
| `variant` | `blur` → `backdrop: alert-dialog__backdrop--blur`, `opaque` → `backdrop: alert-dialog__backdrop--opaque`, `transparent` → `backdrop: alert-dialog__backdrop--transparent`                                                                       | `opaque` |

#### `autocompleteVariants`

Import: `import { autocompleteVariants } from "@heroui/styles/components/autocomplete";`

| Slot          | Class                                |
| ------------- | ------------------------------------ |
| `base`        | `autocomplete`                       |
| `clearButton` | `autocomplete__clear-button`         |
| `filter`      | `autocomplete__filter (no CSS rule)` |
| `indicator`   | `autocomplete__indicator`            |
| `popover`     | `autocomplete__popover`              |
| `trigger`     | `autocomplete__trigger`              |
| `value`       | `autocomplete__value`                |

| Variant     | Values (class applied)                                                                              | Default   |
| ----------- | --------------------------------------------------------------------------------------------------- | --------- |
| `fullWidth` | `false` → ``, `true` → `base: autocomplete--full-width; trigger: autocomplete__trigger--full-width` | `false`   |
| `variant`   | `primary` → `base: autocomplete--primary`, `secondary` → `base: autocomplete--secondary`            | `primary` |

#### `avatarVariants`

Import: `import { avatarVariants } from "@heroui/styles/components/avatar";`

| Slot       | Class              |
| ---------- | ------------------ |
| `base`     | `avatar`           |
| `fallback` | `avatar__fallback` |
| `image`    | `avatar__image`    |

| Variant   | Values (class applied)                                                                                                                                                                                                                                    | Default   |
| --------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------- |
| `color`   | `accent` → `fallback: avatar__fallback--accent`, `danger` → `fallback: avatar__fallback--danger`, `default` → `fallback: avatar__fallback--default`, `success` → `fallback: avatar__fallback--success`, `warning` → `fallback: avatar__fallback--warning` | `default` |
| `size`    | `lg` → `base: avatar--lg`, `md` → `base: avatar--md`, `sm` → `base: avatar--sm`                                                                                                                                                                           | `md`      |
| `variant` | `default` → ``, `soft` → `base: avatar--soft`                                                                                                                                                                                                             | -         |

#### `avatarGroupVariants`

Import: `import { avatarGroupVariants } from "@heroui/styles/components/avatar-group";`

| Slot    | Class                 |
| ------- | --------------------- |
| `base`  | `avatar-group`        |
| `count` | `avatar-group__count` |

| Variant   | Values (class applied)                                                   | Default |
| --------- | ------------------------------------------------------------------------ | ------- |
| `isGrid`  | `false` → ``, `true` → `base: avatar-group--grid`                        | `false` |
| `overlap` | `clip` → `base: avatar-group--clip`, `ring` → `base: avatar-group--ring` | `clip`  |

#### `badgeVariants`

Import: `import { badgeVariants } from "@heroui/styles/components/badge";`

| Slot     | Class          |
| -------- | -------------- |
| `anchor` | `badge-anchor` |
| `base`   | `badge`        |
| `label`  | `badge__label` |

| Variant     | Values (class applied)                                                                                                                                                         | Default     |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------- |
| `color`     | `accent` → `base: badge--accent`, `danger` → `base: badge--danger`, `default` → `base: badge--default`, `success` → `base: badge--success`, `warning` → `base: badge--warning` | `default`   |
| `placement` | `bottom-left` → `base: badge--bottom-left`, `bottom-right` → `base: badge--bottom-right`, `top-left` → `base: badge--top-left`, `top-right` → `base: badge--top-right`         | `top-right` |
| `size`      | `lg` → `base: badge--lg`, `md` → `base: badge--md`, `sm` → `base: badge--sm`                                                                                                   | `md`        |
| `variant`   | `primary` → `base: badge--primary`, `secondary` → `base: badge--secondary`, `soft` → `base: badge--soft`                                                                       | `primary`   |

#### `breadcrumbsVariants`

Import: `import { breadcrumbsVariants } from "@heroui/styles/components/breadcrumbs";`

| Slot        | Class                    |
| ----------- | ------------------------ |
| `base`      | `breadcrumbs`            |
| `item`      | `breadcrumbs__item`      |
| `link`      | `breadcrumbs__link`      |
| `separator` | `breadcrumbs__separator` |

#### `buttonVariants`

Import: `import { buttonVariants } from "@heroui/styles/components/button";`

Base class: `button`

| Variant      | Values (class applied)                                                                                                                                                                                                          | Default   |
| ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------- |
| `fullWidth`  | `false` → (none), `true` → `button--full-width`                                                                                                                                                                                 | `false`   |
| `isIconOnly` | `true` → `button--icon-only`                                                                                                                                                                                                    | `false`   |
| `size`       | `lg` → `button--lg`, `md` → `button--md`, `sm` → `button--sm`                                                                                                                                                                   | `md`      |
| `variant`    | `danger` → `button--danger`, `danger-soft` → `button--danger-soft`, `ghost` → `button--ghost`, `outline` → `button--outline`, `primary` → `button--primary`, `secondary` → `button--secondary`, `tertiary` → `button--tertiary` | `primary` |

#### `buttonGroupVariants`

Import: `import { buttonGroupVariants } from "@heroui/styles/components/button-group";`

| Slot        | Class                     |
| ----------- | ------------------------- |
| `base`      | `button-group`            |
| `separator` | `button-group__separator` |

| Variant       | Values (class applied)                                                                       | Default      |
| ------------- | -------------------------------------------------------------------------------------------- | ------------ |
| `fullWidth`   | `false` → ``, `true` → `base: button-group--full-width`                                      | `false`      |
| `orientation` | `horizontal` → `base: button-group--horizontal`, `vertical` → `base: button-group--vertical` | `horizontal` |

#### `calendarVariants`

Import: `import { calendarVariants } from "@heroui/styles/components/calendar";`

| Slot            | Class                       |
| --------------- | --------------------------- |
| `base`          | `calendar`                  |
| `cell`          | `calendar__cell`            |
| `cellIndicator` | `calendar__cell-indicator`  |
| `grid`          | `calendar__grid`            |
| `gridBody`      | `calendar__grid-body`       |
| `gridHeader`    | `calendar__grid-header`     |
| `gridRow`       | `calendar__grid-row`        |
| `header`        | `calendar__header`          |
| `headerCell`    | `calendar__header-cell`     |
| `heading`       | `calendar__heading`         |
| `navButton`     | `calendar__nav-button`      |
| `navButtonIcon` | `calendar__nav-button-icon` |

#### `calendarYearPickerVariants`

Import: `import { calendarYearPickerVariants } from "@heroui/styles/components/calendar-year-picker";`

| Slot               | Class                                     |
| ------------------ | ----------------------------------------- |
| `trigger`          | `calendar-year-picker__trigger`           |
| `triggerHeading`   | `calendar-year-picker__trigger-heading`   |
| `triggerIndicator` | `calendar-year-picker__trigger-indicator` |
| `yearCell`         | `calendar-year-picker__year-cell`         |
| `yearGrid`         | `calendar-year-picker__year-grid`         |

#### `cardVariants`

Import: `import { cardVariants } from "@heroui/styles/components/card";`

| Slot          | Class               |
| ------------- | ------------------- |
| `base`        | `card`              |
| `content`     | `card__content`     |
| `description` | `card__description` |
| `footer`      | `card__footer`      |
| `header`      | `card__header`      |
| `title`       | `card__title`       |

| Variant   | Values (class applied)                                                                                                                                   | Default   |
| --------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- | --------- |
| `variant` | `default` → `base: card--default`, `secondary` → `base: card--secondary`, `tertiary` → `base: card--tertiary`, `transparent` → `base: card--transparent` | `default` |

#### `checkboxVariants`

Import: `import { checkboxVariants } from "@heroui/styles/components/checkbox";`

| Slot        | Class                 |
| ----------- | --------------------- |
| `base`      | `checkbox`            |
| `content`   | `checkbox__content`   |
| `control`   | `checkbox__control`   |
| `indicator` | `checkbox__indicator` |

| Variant   | Values (class applied)                                                           | Default   |
| --------- | -------------------------------------------------------------------------------- | --------- |
| `variant` | `primary` → `base: checkbox--primary`, `secondary` → `base: checkbox--secondary` | `primary` |

#### `checkboxGroupVariants`

Import: `import { checkboxGroupVariants } from "@heroui/styles/components/checkbox-group";`

Base class: `checkbox-group`

| Variant   | Values (class applied)                                                                                       | Default   |
| --------- | ------------------------------------------------------------------------------------------------------------ | --------- |
| `variant` | `primary` → `checkbox-group--primary (no CSS rule)`, `secondary` → `checkbox-group--secondary (no CSS rule)` | `primary` |

#### `chipVariants`

Import: `import { chipVariants } from "@heroui/styles/components/chip";`

| Slot    | Class         |
| ------- | ------------- |
| `base`  | `chip`        |
| `label` | `chip__label` |

| Variant   | Values (class applied)                                                                                                                                                    | Default     |
| --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
| `color`   | `accent` → `base: chip--accent`, `danger` → `base: chip--danger`, `default` → `base: chip--default`, `success` → `base: chip--success`, `warning` → `base: chip--warning` | `default`   |
| `size`    | `lg` → `base: chip--lg`, `md` → `base: chip--md`, `sm` → `base: chip--sm`                                                                                                 | -           |
| `variant` | `primary` → `base: chip--primary`, `secondary` → `base: chip--secondary`, `soft` → `base: chip--soft`, `tertiary` → `base: chip--tertiary`                                | `secondary` |

#### `closeButtonVariants`

Import: `import { closeButtonVariants } from "@heroui/styles/components/close-button";`

Base class: `close-button`

| Variant   | Values (class applied)              | Default   |
| --------- | ----------------------------------- | --------- |
| `variant` | `default` → `close-button--default` | `default` |

#### `colorAreaVariants`

Import: `import { colorAreaVariants } from "@heroui/styles/components/color-area";`

| Slot    | Class               |
| ------- | ------------------- |
| `base`  | `color-area`        |
| `thumb` | `color-area__thumb` |

| Variant    | Values (class applied)                               | Default |
| ---------- | ---------------------------------------------------- | ------- |
| `showDots` | `false` → ``, `true` → `base: color-area--show-dots` | `false` |

#### `colorFieldVariants`

Import: `import { colorFieldVariants } from "@heroui/styles/components/color-field";`

Base class: `color-field`

| Variant     | Values (class applied)                               | Default |
| ----------- | ---------------------------------------------------- | ------- |
| `fullWidth` | `false` → (none), `true` → `color-field--full-width` | `false` |

#### `colorInputGroupVariants`

Import: `import { colorInputGroupVariants } from "@heroui/styles/components/color-input-group";`

| Slot     | Class                       |
| -------- | --------------------------- |
| `base`   | `color-input-group`         |
| `input`  | `color-input-group__input`  |
| `prefix` | `color-input-group__prefix` |
| `suffix` | `color-input-group__suffix` |

| Variant     | Values (class applied)                                                                             | Default   |
| ----------- | -------------------------------------------------------------------------------------------------- | --------- |
| `fullWidth` | `false` → ``, `true` → `base: color-input-group--full-width`                                       | `false`   |
| `variant`   | `primary` → `base: color-input-group--primary`, `secondary` → `base: color-input-group--secondary` | `primary` |

#### `colorPickerVariants`

Import: `import { colorPickerVariants } from "@heroui/styles/components/color-picker";`

| Slot      | Class                   |
| --------- | ----------------------- |
| `base`    | `color-picker`          |
| `popover` | `color-picker__popover` |
| `trigger` | `color-picker__trigger` |

#### `colorSliderVariants`

Import: `import { colorSliderVariants } from "@heroui/styles/components/color-slider";`

| Slot     | Class                  |
| -------- | ---------------------- |
| `base`   | `color-slider`         |
| `output` | `color-slider__output` |
| `thumb`  | `color-slider__thumb`  |
| `track`  | `color-slider__track`  |

#### `colorSwatchVariants`

Import: `import { colorSwatchVariants } from "@heroui/styles/components/color-swatch";`

Base class: `color-swatch`

| Variant | Values (class applied)                                                                                                                | Default  |
| ------- | ------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| `shape` | `circle` → `color-swatch--circle`, `square` → `color-swatch--square`                                                                  | `circle` |
| `size`  | `lg` → `color-swatch--lg`, `md` → `color-swatch--md`, `sm` → `color-swatch--sm`, `xl` → `color-swatch--xl`, `xs` → `color-swatch--xs` | `md`     |

#### `colorSwatchPickerVariants`

Import: `import { colorSwatchPickerVariants } from "@heroui/styles/components/color-swatch-picker";`

| Slot        | Class                            |
| ----------- | -------------------------------- |
| `base`      | `color-swatch-picker`            |
| `indicator` | `color-swatch-picker__indicator` |
| `item`      | `color-swatch-picker__item`      |
| `swatch`    | `color-swatch-picker__swatch`    |

| Variant   | Values (class applied)                                                                                                                                                                                 | Default  |
| --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------- |
| `layout`  | `grid` → `base: color-swatch-picker--grid`, `stack` → `base: color-swatch-picker--stack`                                                                                                               | `grid`   |
| `size`    | `lg` → `base: color-swatch-picker--lg`, `md` → `base: color-swatch-picker--md`, `sm` → `base: color-swatch-picker--sm`, `xl` → `base: color-swatch-picker--xl`, `xs` → `base: color-swatch-picker--xs` | `md`     |
| `variant` | `circle` → `base: color-swatch-picker--circle`, `square` → `base: color-swatch-picker--square`                                                                                                         | `circle` |

#### `comboBoxVariants`

Import: `import { comboBoxVariants } from "@heroui/styles/components/combo-box";`

| Slot         | Class                    |
| ------------ | ------------------------ |
| `base`       | `combo-box`              |
| `inputGroup` | `combo-box__input-group` |
| `popover`    | `combo-box__popover`     |
| `trigger`    | `combo-box__trigger`     |
| `value`      | `combo-box__value`       |

| Variant     | Values (class applied)                                                                               | Default |
| ----------- | ---------------------------------------------------------------------------------------------------- | ------- |
| `fullWidth` | `false` → ``, `true` → `base: combo-box--full-width; inputGroup: combo-box__input-group--full-width` | `false` |

#### `dateFieldVariants`

Import: `import { dateFieldVariants } from "@heroui/styles/components/date-field";`

Base class: `date-field`

| Variant     | Values (class applied)                              | Default |
| ----------- | --------------------------------------------------- | ------- |
| `fullWidth` | `false` → (none), `true` → `date-field--full-width` | `false` |

#### `dateInputGroupVariants`

Import: `import { dateInputGroupVariants } from "@heroui/styles/components/date-input-group";`

| Slot             | Class                               |
| ---------------- | ----------------------------------- |
| `base`           | `date-input-group`                  |
| `input`          | `date-input-group__input`           |
| `inputContainer` | `date-input-group__input-container` |
| `prefix`         | `date-input-group__prefix`          |
| `segment`        | `date-input-group__segment`         |
| `suffix`         | `date-input-group__suffix`          |

| Variant     | Values (class applied)                                                                           | Default   |
| ----------- | ------------------------------------------------------------------------------------------------ | --------- |
| `fullWidth` | `false` → ``, `true` → `base: date-input-group--full-width`                                      | `false`   |
| `variant`   | `primary` → `base: date-input-group--primary`, `secondary` → `base: date-input-group--secondary` | `primary` |

#### `datePickerVariants`

Import: `import { datePickerVariants } from "@heroui/styles/components/date-picker";`

| Slot               | Class                            |
| ------------------ | -------------------------------- |
| `base`             | `date-picker`                    |
| `popover`          | `date-picker__popover`           |
| `trigger`          | `date-picker__trigger`           |
| `triggerIndicator` | `date-picker__trigger-indicator` |

#### `dateRangePickerVariants`

Import: `import { dateRangePickerVariants } from "@heroui/styles/components/date-range-picker";`

| Slot               | Class                                  |
| ------------------ | -------------------------------------- |
| `base`             | `date-range-picker`                    |
| `popover`          | `date-range-picker__popover`           |
| `rangeSeparator`   | `date-range-picker__range-separator`   |
| `trigger`          | `date-range-picker__trigger`           |
| `triggerIndicator` | `date-range-picker__trigger-indicator` |

#### `descriptionVariants`

Import: `import { descriptionVariants } from "@heroui/styles/components/description";`

Base class: `description`

#### `disclosureVariants`

Import: `import { disclosureVariants } from "@heroui/styles/components/disclosure";`

| Slot        | Class                                  |
| ----------- | -------------------------------------- |
| `base`      | `disclosure`                           |
| `body`      | `disclosure__body`                     |
| `bodyInner` | `disclosure__body-inner (no CSS rule)` |
| `content`   | `disclosure__content`                  |
| `heading`   | `disclosure__heading (no CSS rule)`    |
| `indicator` | `disclosure__indicator`                |
| `trigger`   | `disclosure__trigger`                  |

#### `disclosureGroupVariants`

Import: `import { disclosureGroupVariants } from "@heroui/styles/components/disclosure-group";`

| Slot   | Class              |
| ------ | ------------------ |
| `base` | `disclosure-group` |

#### `drawerVariants`

Import: `import { drawerVariants } from "@heroui/styles/components/drawer";`

| Slot           | Class                   |
| -------------- | ----------------------- |
| `backdrop`     | `drawer__backdrop`      |
| `body`         | `drawer__body`          |
| `closeTrigger` | `drawer__close-trigger` |
| `content`      | `drawer__content`       |
| `dialog`       | `drawer__dialog`        |
| `footer`       | `drawer__footer`        |
| `handle`       | `drawer__handle`        |
| `header`       | `drawer__header`        |
| `heading`      | `drawer__heading`       |
| `trigger`      | `drawer__trigger`       |

| Variant     | Values (class applied)                                                                                                                                                                                                                                                                                   | Default  |
| ----------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| `placement` | `bottom` → `content: drawer__content--bottom; dialog: drawer__dialog--bottom`, `left` → `content: drawer__content--left; dialog: drawer__dialog--left`, `right` → `content: drawer__content--right; dialog: drawer__dialog--right`, `top` → `content: drawer__content--top; dialog: drawer__dialog--top` | `bottom` |
| `variant`   | `blur` → `backdrop: drawer__backdrop--blur`, `opaque` → `backdrop: drawer__backdrop--opaque`, `transparent` → `backdrop: drawer__backdrop--transparent`                                                                                                                                                  | `opaque` |

#### `dropdownVariants`

Import: `import { dropdownVariants } from "@heroui/styles/components/dropdown";`

| Slot      | Class               |
| --------- | ------------------- |
| `menu`    | `dropdown__menu`    |
| `popover` | `dropdown__popover` |
| `root`    | `dropdown`          |
| `trigger` | `dropdown__trigger` |

#### `emptyStateVariants`

Import: `import { emptyStateVariants } from "@heroui/styles/components/empty-state";`

Base class: `empty-state`

#### `errorMessageVariants`

Import: `import { errorMessageVariants } from "@heroui/styles/components/error-message";`

Base class: `error-message`

#### `fieldErrorVariants`

Import: `import { fieldErrorVariants } from "@heroui/styles/components/field-error";`

Base class: `field-error`

#### `fieldsetVariants`

Import: `import { fieldsetVariants } from "@heroui/styles/components/fieldset";`

| Slot          | Class                                 |
| ------------- | ------------------------------------- |
| `actions`     | `fieldset__actions`                   |
| `base`        | `fieldset`                            |
| `description` | `fieldset__description (no CSS rule)` |
| `fieldGroup`  | `fieldset__field-group`               |
| `legend`      | `fieldset__legend`                    |

#### `headerVariants`

Import: `import { headerVariants } from "@heroui/styles/components/header";`

Base class: `header`

#### `inputVariants`

Import: `import { inputVariants } from "@heroui/styles/components/input";`

Base class: `input`

| Variant     | Values (class applied)                                         | Default   |
| ----------- | -------------------------------------------------------------- | --------- |
| `fullWidth` | `false` → (none), `true` → `input--full-width`                 | `false`   |
| `variant`   | `primary` → `input--primary`, `secondary` → `input--secondary` | `primary` |

#### `inputGroupVariants`

Import: `import { inputGroupVariants } from "@heroui/styles/components/input-group";`

| Slot     | Class                 |
| -------- | --------------------- |
| `base`   | `input-group`         |
| `input`  | `input-group__input`  |
| `prefix` | `input-group__prefix` |
| `suffix` | `input-group__suffix` |

| Variant     | Values (class applied)                                                                 | Default   |
| ----------- | -------------------------------------------------------------------------------------- | --------- |
| `fullWidth` | `false` → ``, `true` → `base: input-group--full-width`                                 | `false`   |
| `variant`   | `primary` → `base: input-group--primary`, `secondary` → `base: input-group--secondary` | `primary` |

#### `inputOTPVariants`

Import: `import { inputOTPVariants } from "@heroui/styles/components/input-otp";`

| Slot        | Class                            |
| ----------- | -------------------------------- |
| `base`      | `input-otp`                      |
| `caret`     | `input-otp__caret`               |
| `group`     | `input-otp__group`               |
| `input`     | `input-otp__input (no CSS rule)` |
| `separator` | `input-otp__separator`           |
| `slot`      | `input-otp__slot`                |
| `slotValue` | `input-otp__slot-value`          |

| Variant   | Values (class applied)                                                             | Default   |
| --------- | ---------------------------------------------------------------------------------- | --------- |
| `variant` | `primary` → `base: input-otp--primary`, `secondary` → `base: input-otp--secondary` | `primary` |

#### `kbdVariants`

Import: `import { kbdVariants } from "@heroui/styles/components/kbd";`

| Slot      | Class          |
| --------- | -------------- |
| `abbr`    | `kbd__abbr`    |
| `base`    | `kbd`          |
| `content` | `kbd__content` |

| Variant   | Values (class applied)                                           | Default |
| --------- | ---------------------------------------------------------------- | ------- |
| `variant` | `default` → `kbd--default (no CSS rule)`, `light` → `kbd--light` | -       |

#### `labelVariants`

Import: `import { labelVariants } from "@heroui/styles/components/label";`

Base class: `label`

| Variant      | Values (class applied)     | Default |
| ------------ | -------------------------- | ------- |
| `isDisabled` | `true` → `label--disabled` | `false` |
| `isInvalid`  | `true` → `label--invalid`  | `false` |
| `isRequired` | `true` → `label--required` | `false` |

#### `linkVariants`

Import: `import { linkVariants } from "@heroui/styles/components/link";`

| Slot   | Class        |
| ------ | ------------ |
| `base` | `link`       |
| `icon` | `link__icon` |

#### `listboxVariants`

Import: `import { listboxVariants } from "@heroui/styles/components/list-box";`

Base class: `list-box`

| Variant   | Values (class applied)                                                                     | Default   |
| --------- | ------------------------------------------------------------------------------------------ | --------- |
| `variant` | `danger` → `list-box--danger (no CSS rule)`, `default` → `list-box--default (no CSS rule)` | `default` |

#### `listboxItemVariants`

Import: `import { listboxItemVariants } from "@heroui/styles/components/list-box-item";`

| Slot        | Class                      |
| ----------- | -------------------------- |
| `indicator` | `list-box-item__indicator` |
| `item`      | `list-box-item`            |

| Variant   | Values (class applied)                                                               | Default   |
| --------- | ------------------------------------------------------------------------------------ | --------- |
| `variant` | `danger` → `item: list-box-item--danger`, `default` → `item: list-box-item--default` | `default` |

#### `listboxSectionVariants`

Import: `import { listboxSectionVariants } from "@heroui/styles/components/list-box-section";`

Base class: `list-box-section`

#### `menuVariants`

Import: `import { menuVariants } from "@heroui/styles/components/menu";`

Base class: `menu`

#### `menuItemVariants`

Import: `import { menuItemVariants } from "@heroui/styles/components/menu-item";`

| Slot               | Class                                                |
| ------------------ | ---------------------------------------------------- |
| `indicator`        | `menu-item__indicator`                               |
| `item`             | `menu-item`                                          |
| `submenuIndicator` | `menu-item__indicator menu-item__indicator--submenu` |

| Variant   | Values (class applied)                                                       | Default   |
| --------- | ---------------------------------------------------------------------------- | --------- |
| `variant` | `danger` → `item: menu-item--danger`, `default` → `item: menu-item--default` | `default` |

#### `menuSectionVariants`

Import: `import { menuSectionVariants } from "@heroui/styles/components/menu-section";`

Base class: `menu-section`

#### `meterVariants`

Import: `import { meterVariants } from "@heroui/styles/components/meter";`

| Slot     | Class           |
| -------- | --------------- |
| `base`   | `meter`         |
| `fill`   | `meter__fill`   |
| `output` | `meter__output` |
| `track`  | `meter__track`  |

| Variant | Values (class applied)                                                                                                                                                         | Default  |
| ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------- |
| `color` | `accent` → `base: meter--accent`, `danger` → `base: meter--danger`, `default` → `base: meter--default`, `success` → `base: meter--success`, `warning` → `base: meter--warning` | `accent` |
| `size`  | `lg` → `base: meter--lg`, `md` → `base: meter--md`, `sm` → `base: meter--sm`                                                                                                   | `md`     |

#### `modalVariants`

Import: `import { modalVariants } from "@heroui/styles/components/modal";`

| Slot           | Class                  |
| -------------- | ---------------------- |
| `backdrop`     | `modal__backdrop`      |
| `body`         | `modal__body`          |
| `closeTrigger` | `modal__close-trigger` |
| `container`    | `modal__container`     |
| `dialog`       | `modal__dialog`        |
| `footer`       | `modal__footer`        |
| `header`       | `modal__header`        |
| `heading`      | `modal__heading`       |
| `icon`         | `modal__icon`          |
| `trigger`      | `modal__trigger`       |

| Variant   | Values (class applied)                                                                                                                                                                                                                                              | Default  |
| --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| `scroll`  | `inside` → `body: modal__body--scroll-inside; dialog: modal__dialog--scroll-inside`, `outside` → `body: modal__body--scroll-outside; container: modal__container--scroll-outside; dialog: modal__dialog--scroll-outside`                                            | `inside` |
| `size`    | `cover` → `dialog: modal__dialog--cover`, `full` → `container: modal__container--full; dialog: modal__dialog--full`, `lg` → `dialog: modal__dialog--lg`, `md` → `dialog: modal__dialog--md`, `sm` → `dialog: modal__dialog--sm`, `xs` → `dialog: modal__dialog--xs` | `md`     |
| `variant` | `blur` → `backdrop: modal__backdrop--blur`, `opaque` → `backdrop: modal__backdrop--opaque`, `transparent` → `backdrop: modal__backdrop--transparent`                                                                                                                | `opaque` |

#### `numberFieldVariants`

Import: `import { numberFieldVariants } from "@heroui/styles/components/number-field";`

| Slot              | Class                            |
| ----------------- | -------------------------------- |
| `base`            | `number-field`                   |
| `decrementButton` | `number-field__decrement-button` |
| `group`           | `number-field__group`            |
| `incrementButton` | `number-field__increment-button` |
| `input`           | `number-field__input`            |

| Variant     | Values (class applied)                                                                          | Default   |
| ----------- | ----------------------------------------------------------------------------------------------- | --------- |
| `fullWidth` | `false` → ``, `true` → `base: number-field--full-width; group: number-field__group--full-width` | `false`   |
| `variant`   | `primary` → `base: number-field--primary`, `secondary` → `base: number-field--secondary`        | `primary` |

#### `paginationVariants`

Import: `import { paginationVariants } from "@heroui/styles/components/pagination";`

| Slot       | Class                  |
| ---------- | ---------------------- |
| `base`     | `pagination`           |
| `content`  | `pagination__content`  |
| `ellipsis` | `pagination__ellipsis` |
| `item`     | `pagination__item`     |
| `link`     | `pagination__link`     |
| `summary`  | `pagination__summary`  |

| Variant | Values (class applied)                                                                      | Default |
| ------- | ------------------------------------------------------------------------------------------- | ------- |
| `size`  | `lg` → `base: pagination--lg`, `md` → `base: pagination--md`, `sm` → `base: pagination--sm` | `md`    |

#### `popoverVariants`

Import: `import { popoverVariants } from "@heroui/styles/components/popover";`

| Slot      | Class              |
| --------- | ------------------ |
| `base`    | `popover`          |
| `dialog`  | `popover__dialog`  |
| `heading` | `popover__heading` |
| `trigger` | `popover__trigger` |

#### `progressBarVariants`

Import: `import { progressBarVariants } from "@heroui/styles/components/progress-bar";`

| Slot     | Class                  |
| -------- | ---------------------- |
| `base`   | `progress-bar`         |
| `fill`   | `progress-bar__fill`   |
| `output` | `progress-bar__output` |
| `track`  | `progress-bar__track`  |

| Variant | Values (class applied)                                                                                                                                                                                            | Default  |
| ------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| `color` | `accent` → `base: progress-bar--accent`, `danger` → `base: progress-bar--danger`, `default` → `base: progress-bar--default`, `success` → `base: progress-bar--success`, `warning` → `base: progress-bar--warning` | `accent` |
| `size`  | `lg` → `base: progress-bar--lg`, `md` → `base: progress-bar--md`, `sm` → `base: progress-bar--sm`                                                                                                                 | `md`     |

#### `progressCircleVariants`

Import: `import { progressCircleVariants } from "@heroui/styles/components/progress-circle";`

| Slot          | Class                           |
| ------------- | ------------------------------- |
| `base`        | `progress-circle`               |
| `fillCircle`  | `progress-circle__fill-circle`  |
| `track`       | `progress-circle__track`        |
| `trackCircle` | `progress-circle__track-circle` |

| Variant | Values (class applied)                                                                                                                                                                                                           | Default  |
| ------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| `color` | `accent` → `base: progress-circle--accent`, `danger` → `base: progress-circle--danger`, `default` → `base: progress-circle--default`, `success` → `base: progress-circle--success`, `warning` → `base: progress-circle--warning` | `accent` |
| `size`  | `lg` → `base: progress-circle--lg`, `md` → `base: progress-circle--md`, `sm` → `base: progress-circle--sm`                                                                                                                       | `md`     |

#### `radioVariants`

Import: `import { radioVariants } from "@heroui/styles/components/radio";`

| Slot        | Class              |
| ----------- | ------------------ |
| `base`      | `radio`            |
| `content`   | `radio__content`   |
| `control`   | `radio__control`   |
| `indicator` | `radio__indicator` |

#### `radioGroupVariants`

Import: `import { radioGroupVariants } from "@heroui/styles/components/radio-group";`

Base class: `radio-group`

| Variant   | Values (class applied)                                                     | Default   |
| --------- | -------------------------------------------------------------------------- | --------- |
| `variant` | `primary` → `radio-group--primary`, `secondary` → `radio-group--secondary` | `primary` |

#### `rangeCalendarVariants`

Import: `import { rangeCalendarVariants } from "@heroui/styles/components/range-calendar";`

| Slot            | Class                             |
| --------------- | --------------------------------- |
| `base`          | `range-calendar`                  |
| `cell`          | `range-calendar__cell`            |
| `cellIndicator` | `range-calendar__cell-indicator`  |
| `grid`          | `range-calendar__grid`            |
| `gridBody`      | `range-calendar__grid-body`       |
| `gridHeader`    | `range-calendar__grid-header`     |
| `gridRow`       | `range-calendar__grid-row`        |
| `header`        | `range-calendar__header`          |
| `headerCell`    | `range-calendar__header-cell`     |
| `heading`       | `range-calendar__heading`         |
| `navButton`     | `range-calendar__nav-button`      |
| `navButtonIcon` | `range-calendar__nav-button-icon` |

#### `scrollShadowVariants`

Import: `import { scrollShadowVariants } from "@heroui/styles/components/scroll-shadow";`

| Slot   | Class           |
| ------ | --------------- |
| `base` | `scroll-shadow` |

| Variant         | Values (class applied)                                                                         | Default    |
| --------------- | ---------------------------------------------------------------------------------------------- | ---------- |
| `hideScrollBar` | `false` → ``, `true` → `base: scroll-shadow--hide-scrollbar`                                   | `false`    |
| `orientation`   | `horizontal` → `base: scroll-shadow--horizontal`, `vertical` → `base: scroll-shadow--vertical` | `vertical` |
| `variant`       | `fade` → `base: scroll-shadow--fade`                                                           | `fade`     |

#### `searchFieldVariants`

Import: `import { searchFieldVariants } from "@heroui/styles/components/search-field";`

| Slot          | Class                        |
| ------------- | ---------------------------- |
| `base`        | `search-field`               |
| `clearButton` | `search-field__clear-button` |
| `group`       | `search-field__group`        |
| `input`       | `search-field__input`        |
| `searchIcon`  | `search-field__search-icon`  |

| Variant     | Values (class applied)                                                                          | Default   |
| ----------- | ----------------------------------------------------------------------------------------------- | --------- |
| `fullWidth` | `false` → ``, `true` → `base: search-field--full-width; group: search-field__group--full-width` | `false`   |
| `variant`   | `primary` → `base: search-field--primary`, `secondary` → `base: search-field--secondary`        | `primary` |

#### `selectVariants`

Import: `import { selectVariants } from "@heroui/styles/components/select";`

| Slot          | Class                  |
| ------------- | ---------------------- |
| `base`        | `select`               |
| `clearButton` | `select__clear-button` |
| `indicator`   | `select__indicator`    |
| `popover`     | `select__popover`      |
| `trigger`     | `select__trigger`      |
| `value`       | `select__value`        |

| Variant     | Values (class applied)                                                                  | Default   |
| ----------- | --------------------------------------------------------------------------------------- | --------- |
| `fullWidth` | `false` → ``, `true` → `base: select--full-width; trigger: select__trigger--full-width` | `false`   |
| `variant`   | `primary` → `base: select--primary`, `secondary` → `base: select--secondary`            | `primary` |

#### `separatorVariants`

Import: `import { separatorVariants } from "@heroui/styles/components/separator";`

Base class: `separator`

| Variant       | Values (class applied)                                                                                     | Default      |
| ------------- | ---------------------------------------------------------------------------------------------------------- | ------------ |
| `orientation` | `horizontal` → `separator--horizontal`, `vertical` → `separator--vertical`                                 | `horizontal` |
| `variant`     | `default` → `separator--default`, `secondary` → `separator--secondary`, `tertiary` → `separator--tertiary` | `default`    |

#### `sheetVariants`

Import: `import { sheetVariants } from "@heroui/styles/components/sheet";`

| Slot           | Class                  |
| -------------- | ---------------------- |
| `backdrop`     | `sheet__backdrop`      |
| `body`         | `sheet__body`          |
| `closeTrigger` | `sheet__close-trigger` |
| `content`      | `sheet__content`       |
| `dialog`       | `sheet__dialog`        |
| `footer`       | `sheet__footer`        |
| `handle`       | `sheet__handle`        |
| `handleBar`    | `sheet__handle-bar`    |
| `header`       | `sheet__header`        |
| `heading`      | `sheet__heading`       |
| `overlay`      | `sheet__overlay`       |

| Variant     | Values (class applied)                                                                                                                                                                                                                                                                           | Default  |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------- |
| `backdrop`  | `blur` → `backdrop: sheet__backdrop--blur`, `opaque` → `backdrop: sheet__backdrop--opaque`, `transparent` → `backdrop: sheet__backdrop--transparent`                                                                                                                                             | `opaque` |
| `placement` | `bottom` → `content: sheet__content--bottom; dialog: sheet__dialog--bottom`, `left` → `content: sheet__content--left; dialog: sheet__dialog--left`, `right` → `content: sheet__content--right; dialog: sheet__dialog--right`, `top` → `content: sheet__content--top; dialog: sheet__dialog--top` | `bottom` |

#### `skeletonVariants`

Import: `import { skeletonVariants } from "@heroui/styles/components/skeleton";`

| Slot   | Class      |
| ------ | ---------- |
| `base` | `skeleton` |

| Variant         | Values (class applied)                                                                  | Default   |
| --------------- | --------------------------------------------------------------------------------------- | --------- |
| `animationType` | `none` → `skeleton--none`, `pulse` → `skeleton--pulse`, `shimmer` → `skeleton--shimmer` | `shimmer` |

#### `sliderVariants`

Import: `import { sliderVariants } from "@heroui/styles/components/slider";`

| Slot     | Class            |
| -------- | ---------------- |
| `base`   | `slider`         |
| `fill`   | `slider__fill`   |
| `mark`   | `slider__mark`   |
| `marks`  | `slider__marks`  |
| `output` | `slider__output` |
| `step`   | `slider__step`   |
| `steps`  | `slider__steps`  |
| `thumb`  | `slider__thumb`  |
| `track`  | `slider__track`  |

#### `spinnerVariants`

Import: `import { spinnerVariants } from "@heroui/styles/components/spinner";`

Base class: `spinner`

| Variant | Values (class applied)                                                                                                                                     | Default  |
| ------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| `color` | `accent` → `spinner--accent`, `current` → `spinner--current`, `danger` → `spinner--danger`, `success` → `spinner--success`, `warning` → `spinner--warning` | `accent` |
| `size`  | `lg` → `spinner--lg`, `md` → `spinner--md`, `sm` → `spinner--sm`, `xl` → `spinner--xl`                                                                     | `md`     |

#### `surfaceVariants`

Import: `import { surfaceVariants } from "@heroui/styles/components/surface";`

Base class: `surface`

| Variant   | Values (class applied)                                                                                                                       | Default   |
| --------- | -------------------------------------------------------------------------------------------------------------------------------------------- | --------- |
| `variant` | `default` → `surface--default`, `secondary` → `surface--secondary`, `tertiary` → `surface--tertiary`, `transparent` → `surface--transparent` | `default` |

#### `switchVariants`

Import: `import { switchVariants } from "@heroui/styles/components/switch";`

| Slot      | Class                        |
| --------- | ---------------------------- |
| `base`    | `switch`                     |
| `content` | `switch__content`            |
| `control` | `switch__control`            |
| `icon`    | `switch__icon (no CSS rule)` |
| `thumb`   | `switch__thumb`              |

| Variant | Values (class applied)                                                          | Default |
| ------- | ------------------------------------------------------------------------------- | ------- |
| `size`  | `lg` → `base: switch--lg`, `md` → `base: switch--md`, `sm` → `base: switch--sm` | `md`    |

#### `switchGroupVariants`

Import: `import { switchGroupVariants } from "@heroui/styles/components/switch-group";`

| Slot    | Class                 |
| ------- | --------------------- |
| `base`  | `switch-group`        |
| `items` | `switch-group__items` |

| Variant       | Values (class applied)                                                                       | Default    |
| ------------- | -------------------------------------------------------------------------------------------- | ---------- |
| `orientation` | `horizontal` → `base: switch-group--horizontal`, `vertical` → `base: switch-group--vertical` | `vertical` |

#### `tableVariants`

Import: `import { tableVariants } from "@heroui/styles/components/table";`

| Slot                      | Class                              |
| ------------------------- | ---------------------------------- |
| `base`                    | `table-root`                       |
| `body`                    | `table__body`                      |
| `cell`                    | `table__cell`                      |
| `column`                  | `table__column`                    |
| `columnResizer`           | `table__column-resizer`            |
| `content`                 | `table__content`                   |
| `footer`                  | `table__footer`                    |
| `header`                  | `table__header`                    |
| `loadMore`                | `table__load-more`                 |
| `loadMoreContent`         | `table__load-more-content`         |
| `resizableContainer`      | `table__resizable-container`       |
| `row`                     | `table__row`                       |
| `scrollContainer`         | `table__scroll-container`          |
| `sortableColumnHeader`    | `table__sortable-column-header`    |
| `sortableColumnIndicator` | `table__sortable-column-indicator` |

| Variant   | Values (class applied)                                                               | Default   |
| --------- | ------------------------------------------------------------------------------------ | --------- |
| `variant` | `primary` → `base: table-root--primary`, `secondary` → `base: table-root--secondary` | `primary` |

#### `tabsVariants`

Import: `import { tabsVariants } from "@heroui/styles/components/tabs";`

| Slot               | Class                               |
| ------------------ | ----------------------------------- |
| `base`             | `tabs`                              |
| `scrollNext`       | `tabs__list-container__scroll-next` |
| `scrollPrev`       | `tabs__list-container__scroll-prev` |
| `scroller`         | `tabs__list-container__scroller`    |
| `separator`        | `tabs__separator`                   |
| `tab`              | `tabs__tab`                         |
| `tabIndicator`     | `tabs__indicator`                   |
| `tabList`          | `tabs__list`                        |
| `tabListContainer` | `tabs__list-container`              |
| `tabPanel`         | `tabs__panel`                       |

| Variant   | Values (class applied)                                                              | Default   |
| --------- | ----------------------------------------------------------------------------------- | --------- |
| `align`   | `center` → ``, `end` → `base: tabs--align-end`, `start` → `base: tabs--align-start` | `center`  |
| `variant` | `primary` → ``, `secondary` → `base: tabs--secondary`                               | `primary` |

#### `tagVariants`

Import: `import { tagVariants } from "@heroui/styles/components/tag";`

| Slot           | Class                |
| -------------- | -------------------- |
| `base`         | `tag`                |
| `removeButton` | `tag__remove-button` |

| Variant   | Values (class applied)                                                 | Default   |
| --------- | ---------------------------------------------------------------------- | --------- |
| `size`    | `lg` → `base: tag--lg`, `md` → `base: tag--md`, `sm` → `base: tag--sm` | `md`      |
| `variant` | `default` → `base: tag--default`, `surface` → `base: tag--surface`     | `default` |

#### `tagGroupVariants`

Import: `import { tagGroupVariants } from "@heroui/styles/components/tag-group";`

| Slot   | Class             |
| ------ | ----------------- |
| `base` | `tag-group`       |
| `list` | `tag-group__list` |

#### `textAreaVariants`

Import: `import { textAreaVariants } from "@heroui/styles/components/textarea";`

Base class: `textarea`

| Variant     | Values (class applied)                                               | Default   |
| ----------- | -------------------------------------------------------------------- | --------- |
| `fullWidth` | `false` → (none), `true` → `textarea--full-width`                    | `false`   |
| `variant`   | `primary` → `textarea--primary`, `secondary` → `textarea--secondary` | `primary` |

#### `textFieldVariants`

Import: `import { textFieldVariants } from "@heroui/styles/components/textfield";`

Base class: `textfield`

| Variant     | Values (class applied)                             | Default |
| ----------- | -------------------------------------------------- | ------- |
| `fullWidth` | `false` → (none), `true` → `textfield--full-width` | `false` |

#### `timeFieldVariants`

Import: `import { timeFieldVariants } from "@heroui/styles/components/time-field";`

Base class: `time-field`

| Variant     | Values (class applied)                              | Default |
| ----------- | --------------------------------------------------- | ------- |
| `fullWidth` | `false` → (none), `true` → `time-field--full-width` | `false` |

#### `toastVariants`

Import: `import { toastVariants } from "@heroui/styles/components/toast";`

| Slot          | Class                 |
| ------------- | --------------------- |
| `action`      | `toast__action`       |
| `close`       | `toast__close-button` |
| `content`     | `toast__content`      |
| `description` | `toast__description`  |
| `indicator`   | `toast__indicator`    |
| `region`      | `toast-region`        |
| `title`       | `toast__title`        |
| `toast`       | `toast`               |

| Variant     | Values (class applied)                                                                                                                                                                                                                                                                                                                                                                                                                | Default   |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------- |
| `placement` | `bottom` → `region: toast-region--bottom; toast: toast--bottom`, `bottom end` → `region: toast-region--bottom-end; toast: toast--bottom-end`, `bottom start` → `region: toast-region--bottom-start; toast: toast--bottom-start`, `top` → `region: toast-region--top; toast: toast--top`, `top end` → `region: toast-region--top-end; toast: toast--top-end`, `top start` → `region: toast-region--top-start; toast: toast--top-start` | `bottom`  |
| `variant`   | `accent` → `toast: toast--accent`, `danger` → `toast: toast--danger`, `default` → `toast: toast--default`, `success` → `toast: toast--success`, `warning` → `toast: toast--warning`                                                                                                                                                                                                                                                   | `default` |

#### `toggleButtonVariants`

Import: `import { toggleButtonVariants } from "@heroui/styles/components/toggle-button";`

Base class: `toggle-button`

| Variant      | Values (class applied)                                                             | Default   |
| ------------ | ---------------------------------------------------------------------------------- | --------- |
| `fullWidth`  | `true` → `toggle-button--full-width`                                               | `false`   |
| `isIconOnly` | `true` → `toggle-button--icon-only`                                                | `false`   |
| `size`       | `lg` → `toggle-button--lg`, `md` → `toggle-button--md`, `sm` → `toggle-button--sm` | `md`      |
| `variant`    | `default` → `toggle-button--default`, `ghost` → `toggle-button--ghost`             | `default` |

#### `toggleButtonGroupVariants`

Import: `import { toggleButtonGroupVariants } from "@heroui/styles/components/toggle-button-group";`

| Slot        | Class                            |
| ----------- | -------------------------------- |
| `base`      | `toggle-button-group`            |
| `separator` | `toggle-button-group__separator` |

| Variant       | Values (class applied)                                                                                     | Default      |
| ------------- | ---------------------------------------------------------------------------------------------------------- | ------------ |
| `fullWidth`   | `false` → ``, `true` → `base: toggle-button-group--full-width`                                             | `false`      |
| `isDetached`  | `false` → ``, `true` → `base: toggle-button-group--detached`                                               | `false`      |
| `orientation` | `horizontal` → `base: toggle-button-group--horizontal`, `vertical` → `base: toggle-button-group--vertical` | `horizontal` |

#### `toolbarVariants`

Import: `import { toolbarVariants } from "@heroui/styles/components/toolbar";`

Base class: `toolbar`

| Variant       | Values (class applied)                                                 | Default      |
| ------------- | ---------------------------------------------------------------------- | ------------ |
| `isAttached`  | `true` → `toolbar--attached`                                           | `false`      |
| `orientation` | `horizontal` → `toolbar--horizontal`, `vertical` → `toolbar--vertical` | `horizontal` |

#### `tooltipVariants`

Import: `import { tooltipVariants } from "@heroui/styles/components/tooltip";`

| Slot      | Class              |
| --------- | ------------------ |
| `base`    | `tooltip`          |
| `trigger` | `tooltip__trigger` |

#### `typographyVariants`

Import: `import { typographyVariants } from "@heroui/styles/components/typography";`

| Slot    | Class              |
| ------- | ------------------ |
| `base`  | `typography`       |
| `prose` | `typography-prose` |

| Variant    | Values (class applied)                                                                                                                                                                                                                                                               | Default   |
| ---------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------- |
| `align`    | `center` → `typography--align-center`, `end` → `typography--align-end`, `justify` → `typography--align-justify`, `start` → `typography--align-start`                                                                                                                                 | `start`   |
| `color`    | `default` → `typography--color-default`, `muted` → `typography--color-muted`                                                                                                                                                                                                         | `default` |
| `truncate` | `true` → `typography--truncate`                                                                                                                                                                                                                                                      | -         |
| `type`     | `body` → `typography--body`, `body-sm` → `typography--body-sm`, `body-xs` → `typography--body-xs`, `code` → `typography--code`, `h1` → `typography--h1`, `h2` → `typography--h2`, `h3` → `typography--h3`, `h4` → `typography--h4`, `h5` → `typography--h5`, `h6` → `typography--h6` | `body`    |
| `weight`   | `bold` → `typography--weight-bold`, `medium` → `typography--weight-medium`, `normal` → `typography--weight-normal`, `semibold` → `typography--weight-semibold`                                                                                                                       | -         |
