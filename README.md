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
3. **Primitives** — button, inputs, checkbox, switch, radio.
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

```tsx
import { Button, Field, FieldLabel, Input, ThemeProvider } from 'meridian-ui'
import 'meridian-ui/styles.css'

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

The package is marked private in this repo. The `exports` map is what a consumer gets after a build: JavaScript, type declarations, and `meridian-ui/styles.css`. Load IBM Plex Sans and IBM Plex Mono yourself, or accept the system font fallback.

## Scripts

| Script | What it does |
| --- | --- |
| `npm run dev` | Storybook |
| `npm test` | Vitest, Testing Library, axe, and the token contrast contract |
| `npm run typecheck` | Strict TypeScript |
| `npm run build` | Library bundle and declarations |
| `npm run build-storybook` | Static docs in `storybook-static` |

## Published docs

`.github/workflows/docs.yml` builds Storybook and deploys it to GitHub Pages with relative asset paths, so the site works under any project path. On the GitHub repo, set Settings → Pages → Build and deployment → GitHub Actions. Pushes to `main` publish the docs. CI typechecks, tests, builds the library, and builds Storybook.

## Stack

React 19, TypeScript, Tailwind CSS 4 with CSS variables, Storybook, Vitest, Testing Library, axe, and Floating UI for menu and listbox placement.
