# Meridian

Meridian is a small React design system: semantic tokens, accessible primitives, and composed components. It is the kind of shared UI a product team can own. Storybook is the documentation site.

```bash
npm install
npm test
npm run dev
```

Storybook runs at http://localhost:6006. The toolbar switches light and dark.

## Tour

1. **Introduction** — the three layers and a live specimen.
2. **Foundations** — color, type, space, theming, accessibility.
3. **Primitives** — button, inputs, checkbox, switch, radio, separator.
4. **Components** — field, select, tabs, dialog, menu, alert, toast.
5. **Patterns** — sign-in and settings, built only from the system and not exported.

## Architecture

```mermaid
flowchart TD
  tokens[Semantic tokens]
  primitives[Primitives]
  components[Composed components]
  product[Product screens]
  tokens --> primitives
  tokens --> components
  primitives --> components
  primitives --> product
  components --> product
```

Tokens are the contract. A component never references a raw palette value. Primitives do one job and keep native behavior where the platform already has it. Composed components own relationships: labels and errors, focus, and keyboard maps. Patterns in `src/patterns` show product assembly. They are excluded from the package so a sign-in form does not become API.

## Tokens and theming

`src/styles/theme.css` is the source of truth.

- `--md-raw-*` is the palette. Private.
- `--md-*` is the semantic API: surface, ink, line, accent, danger, and the rest.
- Tailwind's `@theme inline` maps those names to utilities such as `bg-surface` and `text-ink`, so utilities follow the active theme.

Theme lives on `<html data-theme="light|dark">`, not on a subtree. Dialogs portaled to `document.body` stay in theme, and `color-scheme` follows. With no attribute, tokens follow `prefers-color-scheme`. `ThemeProvider` writes the attribute and remembers the choice.

Spacing stays on Tailwind's scale. Radius, shadow, duration, and color are named because they are the brand.

## Accessibility

| Component | Behavior |
| --- | --- |
| Button | Native button. Loading sets `disabled` and `aria-busy`. |
| IconButton | `label` is required and becomes the accessible name. |
| Checkbox, switch, radio | Real inputs. Switch uses `role="switch"`. Radios use a fieldset, legend, and the browser's arrow keys. |
| Field | One label, description, and error per control, wired with `aria-describedby` and `aria-invalid`. |
| Tabs | Arrow keys, Home, End, automatic activation. |
| Menu | Arrow keys, Home, End, typeahead, Enter, Escape, Tab. |
| Select | Listbox. Disabled options are skipped. Enter commits. Escape returns focus. |
| Dialog | Focus moves in, Tab cycles, Escape and the backdrop close, focus returns, the rest of the page is `aria-hidden`. |
| Alert and toast | `role="alert"` only for danger. Everything else is `role="status"`. |

Text and fill pairs in both themes are held to WCAG AA in `src/styles/theme.test.ts`, which reads the CSS so the tokens cannot drift from the test. Component tests drive keyboard behavior with Testing Library. Storybook ships the a11y addon for the rendered docs.

## Use

Install from GitHub Packages. In the consumer project, point the scope at the registry:

```
@b00tahead:registry=https://npm.pkg.github.com
```

GitHub Packages asks for a token with `read:packages` on install, including for this public repository. Then:

```bash
npm install @b00tahead/meridian
```

```tsx
import { Button, Field, FieldLabel, Input, ThemeProvider } from '@b00tahead/meridian'
import '@b00tahead/meridian/styles.css'

export function App() {
  return (
    <ThemeProvider>
      <Field>
        <FieldLabel>Email</FieldLabel>
        <Input type="email" />
      </Field>
      <Button>Continue</Button>
    </ThemeProvider>
  )
}
```

The `exports` map is what a consumer gets after a build: JavaScript, type declarations, and `@b00tahead/meridian/styles.css`. Load IBM Plex Sans and IBM Plex Mono in the host page, or accept the system font fallback.

## Case study

### Decisions

The system stays small enough for one team to own: tokens, a handful of primitives, and the composed pieces that have keyboard behavior worth specifying.

Native elements keep the keyboard model the browser already ships. Button is a `button`, and its `type` is left alone so a form still submits. Checkbox, switch, and radio are real inputs. Switch adds `role="switch"`. Radios sit in a fieldset with a legend, so arrow keys come from the browser.

Custom widgets are reserved for relationships the platform does not give us as one element. Dialog moves focus in, traps Tab, closes on Escape or the backdrop, restores focus, and marks the rest of the page `aria-hidden`. Tabs use automatic activation. Menu and Select implement the menu and listbox patterns, including typeahead on the menu and skipping disabled options in the listbox.

Tokens are semantic names (`--md-surface`, `--md-ink`, `--md-accent`) mapped from a private palette. Theme is `data-theme` on `<html>`, so a dialog portaled to `document.body` stays in the same theme, and `color-scheme` follows. With no attribute, tokens follow `prefers-color-scheme`.

Color, radius, shadow, and duration are named because they are the brand. Spacing stays on Tailwind’s 4px scale so product code keeps one ruler. Focus is one ring: 2px, offset from the surface, on `:focus-visible`. Motion is 120ms for color and 180ms for enter, and both drop out under `prefers-reduced-motion`.

Danger is the only feedback that uses `role="alert"`. Info, success, and warning alerts, and success toasts, use `role="status"` so they do not interrupt. Field is the only place a label, description, and error meet a control. Required is the word “required” in the accessible name. The asterisk is `aria-hidden`.

Patterns in `src/patterns` assemble a sign-in form and a settings screen. They are stories, and they are left out of `src/index.ts`.

### Trade-offs

Owning the widgets means we can match the keyboard maps we test, and it also means we maintain focus restoration, typeahead, and portal behavior ourselves. A dependency such as React Aria would cover more patterns and would put the keyboard model outside this repo.

Automatic tab activation matches the common tabs pattern and makes arrow keys do one thing. A manual-activation mode, where arrows move and Enter selects, is omitted so there is a single behavior to document and test.

Select takes an options array. A listbox has no layout of its own, so children would imply a composition story the component does not have. Menu items are children, because each item is an action with its own handler.

Contrast is checked by parsing `theme.css` in `src/styles/theme.test.ts`. That locks the pairs to the source of truth. The unit-test axe run turns `color-contrast` off, because jsdom does not compute used colors. Storybook’s a11y addon is where rendered contrast shows up.

Publishing to GitHub Packages keeps the package next to this repository. Install still needs a token with `read:packages`. The npm name `meridian-ui` already belongs to a different project, so the published name is `@b00tahead/meridian`.

### Limitations

Select is a listbox opened from a button. Filtering by typed text, the combobox pattern, is out of scope.

Medium controls are 36px tall. Large buttons are 44px. The WCAG 2.2 minimum of 24px is met. Use the large size when the control is the main touch target.

The package does not download IBM Plex. The font token falls back to the system sans and mono.

The library has no data table, date picker, or toast queue beyond four visible toasts. Those can be added later without changing the token contract.

axe in jsdom does not prove contrast. The contrast contract is the CSS test, plus the Storybook a11y panel on the rendered stories.

## Scripts

| Script | What it does |
| --- | --- |
| `npm run dev` | Storybook |
| `npm test` | Vitest, Testing Library, axe, and the token contrast contract |
| `npm run typecheck` | Strict TypeScript |
| `npm run build` | Library bundle and declarations |
| `npm run build-storybook` | Static docs in `storybook-static` |

## Published docs

`.github/workflows/docs.yml` builds Storybook and deploys it to GitHub Pages with relative asset paths, so the site works under any project path. The live docs are at https://b00tahead.github.io/meridian/. Pages uses the GitHub Actions source. Pushes to `main` publish the docs. CI typechecks, tests, builds the library, and builds Storybook. `.github/workflows/publish.yml` publishes `@b00tahead/meridian` to GitHub Packages when a release is published.

## Stack

React 19, TypeScript, Tailwind CSS 4 with CSS variables, Storybook, Vitest, Testing Library, axe, and Floating UI for menu and listbox placement.
