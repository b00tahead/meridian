import type { Meta, StoryObj } from '@storybook/react-vite'
import { Alert } from '../components/alert'
import { Field, FieldLabel } from '../components/field'
import { Button } from '../primitives/button'
import { Input } from '../primitives/input'
import { Switch } from '../primitives/switch'
import { DocPage } from './doc'

function Cover() {
  return (
    <DocPage
      eyebrow="Design system"
      title="Meridian"
      lede="A small system for product UI: semantic tokens, accessible primitives, and a handful of composed components. The point is to own shared interface, not to restyle a screen."
    >
      <div className="grid gap-4 sm:grid-cols-3">
        <Card
          title="Tokens"
          body="Raw palette values stay private. Components only see semantic names, and those names remap for light and dark."
        />
        <Card
          title="Primitives"
          body="Button, field controls, and choice inputs. One job each. Native behavior where the platform already got it right."
        />
        <Card
          title="Components"
          body="Field, Select, Tabs, Dialog, Menu, Alert, and Toast. These own keyboard behavior and how pieces relate."
        />
      </div>
      <div className="rounded-xl border border-line bg-surface-raised p-5 shadow-sm">
        <div className="grid gap-4">
          <Field>
            <FieldLabel>Workspace name</FieldLabel>
            <Input defaultValue="Northwind" />
          </Field>
          <Switch defaultChecked>Share with the design team</Switch>
          <div className="flex gap-2">
            <Button type="button">Save</Button>
            <Button type="button" variant="secondary">
              Cancel
            </Button>
          </div>
        </div>
      </div>
      <Alert variant="info" title="Start here">
        Foundations, then Primitives, then Components, then the Settings pattern. Use the theme control in the toolbar to check both themes.
      </Alert>
    </DocPage>
  )
}

function Card({ title, body }: { title: string; body: string }) {
  return (
    <div className="rounded-lg border border-line bg-surface-raised p-4">
      <h2 className="text-sm font-semibold text-ink">{title}</h2>
      <p className="mt-2 text-sm leading-6 text-ink-muted">{body}</p>
    </div>
  )
}

const meta = {
  title: 'Introduction',
  component: Cover,
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof Cover>

export default meta

type Story = StoryObj<typeof meta>

export const Overview: Story = {}
