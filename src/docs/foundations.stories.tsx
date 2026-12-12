import type { Meta, StoryObj } from '@storybook/react-vite'
import { Button } from '../primitives/button'
import { ThemeProvider, useTheme } from '../theme/theme-provider'
import { DocPage, DocSection, Swatch } from './doc'

const surfaces = [
  ['Surface', 'bg-surface', '--md-surface'],
  ['Raised', 'bg-surface-raised', '--md-surface-raised'],
  ['Sunken', 'bg-surface-sunken', '--md-surface-sunken'],
] as const

const ink = [
  ['Ink', 'bg-ink', '--md-ink'],
  ['Muted', 'bg-ink-muted', '--md-ink-muted'],
  ['Subtle', 'bg-ink-subtle', '--md-ink-subtle'],
] as const

const accent = [
  ['Accent', 'bg-accent', '--md-accent'],
  ['Accent hover', 'bg-accent-hover', '--md-accent-hover'],
  ['Accent subtle', 'bg-accent-subtle', '--md-accent-subtle'],
] as const

const feedback = [
  ['Danger', 'bg-danger', '--md-danger'],
  ['Danger subtle', 'bg-danger-subtle', '--md-danger-subtle'],
  ['Success', 'bg-success', '--md-success'],
  ['Success subtle', 'bg-success-subtle', '--md-success-subtle'],
  ['Warning', 'bg-warning', '--md-warning'],
  ['Warning subtle', 'bg-warning-subtle', '--md-warning-subtle'],
] as const

function ColorPage() {
  return (
    <DocPage
      eyebrow="Foundations"
      title="Color"
      lede="Components never read the raw palette. They use semantic tokens, and each theme remaps those tokens. The pairs that carry text or icons are tested at 4.5:1."
    >
      <DocSection title="How the contract works">
        <p>
          <code className="font-mono text-ink">--md-raw-*</code> values are the palette. <code className="font-mono text-ink">--md-*</code> names are the API. Tailwind utilities such as <code className="font-mono text-ink">bg-surface</code> point at the semantic layer with <code className="font-mono text-ink">@theme inline</code>, so they follow <code className="font-mono text-ink">data-theme</code>.
        </p>
      </DocSection>
      <Group title="Surfaces" items={surfaces} />
      <Group title="Ink" items={ink} />
      <Group title="Accent" items={accent} />
      <Group title="Feedback" items={feedback} />
    </DocPage>
  )
}

function Group({ title, items }: { title: string; items: ReadonlyArray<readonly [string, string, string]> }) {
  return (
    <DocSection title={title}>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {items.map(([name, className, token]) => (
          <Swatch key={token} name={name} className={className} token={token} />
        ))}
      </div>
    </DocSection>
  )
}

function TypePage() {
  return (
    <DocPage
      eyebrow="Foundations"
      title="Typography"
      lede="IBM Plex Sans for the product, IBM Plex Mono for token names. Weights are 400 for reading, 500 for controls and labels, 600 for headings. The scale is Tailwind's, on purpose."
    >
      <DocSection title="Scale">
        <p className="text-3xl font-semibold tracking-tight text-ink">Page title</p>
        <p className="text-lg font-semibold text-ink">Section title</p>
        <p className="text-base text-ink">Body copy stays at 16px with a relaxed line height.</p>
        <p className="text-sm font-medium text-ink">Labels and buttons are 14px medium.</p>
        <p className="text-sm text-ink-muted">Descriptions are 14px muted, and they still clear AA.</p>
        <p className="font-mono text-xs text-ink-muted">--md-surface</p>
      </DocSection>
      <DocSection title="Loading the font">
        <p>
          The package does not download a font for you. Set IBM Plex on the document, or accept the system sans fallback declared in the token.
        </p>
      </DocSection>
    </DocPage>
  )
}

function SpacePage() {
  return (
    <DocPage
      eyebrow="Foundations"
      title="Space, radius, shadow"
      lede="Spacing stays on Tailwind's 4px scale so product code is not learning a second ruler. Radius, shadow, and duration are named because they are part of the brand."
    >
      <DocSection title="Radius">
        <div className="flex flex-wrap gap-3">
          {['rounded-sm', 'rounded-md', 'rounded-lg', 'rounded-xl'].map((radius) => (
            <div key={radius} className={`size-16 border border-line bg-surface-raised ${radius}`} />
          ))}
        </div>
        <p>Controls use md. Dialogs use xl. Menus and listboxes use md.</p>
      </DocSection>
      <DocSection title="Shadow">
        <div className="flex flex-wrap gap-4">
          <div className="size-20 rounded-lg border border-line bg-surface-raised shadow-sm" />
          <div className="size-20 rounded-lg border border-line bg-surface-raised shadow-md" />
          <div className="size-20 rounded-lg border border-line bg-surface-raised shadow-lg" />
        </div>
        <p>shadow-sm for inputs, shadow-md for menus, shadow-lg for dialogs.</p>
      </DocSection>
      <DocSection title="Motion">
        <p>120ms for color, 180ms for enter. Both are disabled under prefers-reduced-motion.</p>
      </DocSection>
    </DocPage>
  )
}

function ThemeControls() {
  const { theme, resolvedTheme, setTheme } = useTheme()
  return (
    <div className="grid gap-4">
      <p className="text-sm text-ink">
        Choice <span className="font-medium">{theme}</span>, resolved{' '}
        <span className="font-medium">{resolvedTheme}</span>
      </p>
      <div className="flex gap-2">
        <Button type="button" variant={theme === 'light' ? 'primary' : 'secondary'} onClick={() => setTheme('light')}>
          Light
        </Button>
        <Button type="button" variant={theme === 'dark' ? 'primary' : 'secondary'} onClick={() => setTheme('dark')}>
          Dark
        </Button>
        <Button type="button" variant={theme === 'system' ? 'primary' : 'secondary'} onClick={() => setTheme('system')}>
          System
        </Button>
      </div>
    </div>
  )
}

function ThemePage() {
  return (
    <DocPage
      eyebrow="Foundations"
      title="Theming"
      lede="Theme is an attribute on the document, not a class on a subtree. Portals, the scrollbar, and native controls then follow the same theme. This page drives it through ThemeProvider. Every other page follows the toolbar."
    >
      <ThemeProvider>
        <ThemeControls />
      </ThemeProvider>
      <DocSection title="Without JavaScript">
        <p>
          If <code className="font-mono text-ink">data-theme</code> is absent, the tokens follow <code className="font-mono text-ink">prefers-color-scheme</code>. Setting the attribute to light or dark wins over the operating system.
        </p>
      </DocSection>
      <DocSection title="Avoiding a flash">
        <p>Put this before the app paints. ThemeProvider then keeps the attribute and localStorage in sync.</p>
        <pre className="overflow-auto rounded-md bg-surface-sunken p-3 font-mono text-xs text-ink">{`<script>
  const stored = localStorage.getItem('meridian-theme')
  const systemDark = matchMedia('(prefers-color-scheme: dark)').matches
  const dark = stored === 'dark' || ((!stored || stored === 'system') && systemDark)
  if (dark) document.documentElement.dataset.theme = 'dark'
</script>`}</pre>
      </DocSection>
    </DocPage>
  )
}

function AccessibilityPage() {
  return (
    <DocPage
      eyebrow="Foundations"
      title="Accessibility"
      lede="Keyboard and screen reader behavior is part of the component, not a later pass. Tests drive the same keys a person would."
    >
      <DocSection title="What is native">
        <p>Checkbox, switch, and radio stay real inputs. Switch adds role="switch". Radio groups use a fieldset and legend, so arrow keys come from the browser. Button does not change the default type.</p>
      </DocSection>
      <DocSection title="What we implement">
        <p>Tabs: arrows, Home, and End, with automatic activation. Menu: arrows, Home, End, typeahead, Enter, Escape, and Tab. Select: the listbox pattern, with disabled options skipped. Dialog: focus move, tab cycle, Escape, backdrop, focus restore, and aria-hidden on the rest of the page.</p>
      </DocSection>
      <DocSection title="Names and errors">
        <p>Field wires label, description, and error into one accessible description. Required is text, not only an asterisk. Icon buttons take a label prop and expose it as the accessible name. Danger alerts interrupt. Other alerts and success toasts do not.</p>
      </DocSection>
      <DocSection title="Contrast">
        <p>src/styles/theme.test.ts reads theme.css and checks the text and fill pairs in both themes. Storybook's a11y panel is there for the rendered stories. Color contrast is not asserted in jsdom, because jsdom does not compute it.</p>
      </DocSection>
      <DocSection title="Target size">
        <p>Medium controls are 36px. Large buttons are 44px. The 24px minimum in WCAG 2.2 is met. Use the large size when the control is the primary touch target.</p>
      </DocSection>
    </DocPage>
  )
}

const fullscreen = { layout: 'fullscreen' as const }

export default {
  title: 'Foundations',
  component: ColorPage,
  parameters: fullscreen,
}

export const Color: StoryObj = {}

export const Typography: StoryObj = {
  render: () => <TypePage />,
  parameters: fullscreen,
}

export const Space: StoryObj = {
  render: () => <SpacePage />,
  parameters: fullscreen,
}

export const Theming: StoryObj = {
  render: () => <ThemePage />,
  parameters: { ...fullscreen, themeMode: 'provider' },
}

export const Accessibility: StoryObj = {
  render: () => <AccessibilityPage />,
  parameters: fullscreen,
}
