import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { Alert } from '../components/alert'
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from '../components/dialog'
import { Field, FieldError, FieldLabel } from '../components/field'
import { Tab, TabList, TabPanel, Tabs } from '../components/tabs'
import { Button } from '../primitives/button'
import { Input } from '../primitives/input'
import { Switch } from '../primitives/switch'

function Settings() {
  const [name, setName] = useState('Ada Lovelace')
  const [error, setError] = useState('')

  return (
    <div className="w-[32rem] max-w-full">
      <h1 className="text-2xl font-semibold tracking-tight">Settings</h1>
      <p className="mt-1 text-sm text-ink-muted">Account details and the messages you want to receive.</p>
      <div className="mt-6">
        <Tabs defaultValue="profile">
          <TabList label="Settings">
            <Tab value="profile">Profile</Tab>
            <Tab value="notifications">Notifications</Tab>
          </TabList>
          <TabPanel value="profile">
            <form
              className="grid gap-4"
              onSubmit={(event) => {
                event.preventDefault()
                setError(name.trim() ? '' : 'Enter the name people should see.')
              }}
            >
              <Field required invalid={Boolean(error)}>
                <FieldLabel>Name</FieldLabel>
                <Input value={name} onChange={(event) => setName(event.target.value)} />
                <FieldError>{error}</FieldError>
              </Field>
              <div>
                <Button type="submit">Save profile</Button>
              </div>
            </form>
            <div className="mt-8 border-t border-line pt-6">
              <h2 className="text-sm font-semibold">Delete account</h2>
              <p className="mt-1 text-sm text-ink-muted">Removes the workspace and every project in it.</p>
              <div className="mt-3">
                <Dialog>
                  <DialogTrigger>
                    <Button type="button" variant="danger">
                      Delete account
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogTitle>Delete account</DialogTitle>
                    <DialogDescription>This cannot be undone.</DialogDescription>
                    <div className="mt-6 flex justify-end gap-2">
                      <DialogClose>
                        <Button type="button" variant="secondary">
                          Cancel
                        </Button>
                      </DialogClose>
                      <Button type="button" variant="danger">
                        Delete
                      </Button>
                    </div>
                  </DialogContent>
                </Dialog>
              </div>
            </div>
          </TabPanel>
          <TabPanel value="notifications">
            <div className="grid gap-4">
              <Switch defaultChecked>Product updates</Switch>
              <Switch>Weekly summary</Switch>
              <Alert variant="info" title="Delivery">
                Security alerts are always sent. They are not a preference.
              </Alert>
            </div>
          </TabPanel>
        </Tabs>
      </div>
    </div>
  )
}

const meta = {
  title: 'Patterns/Settings',
  component: Settings,
  parameters: {
    docs: {
      description: {
        component: [
          '**Usage.** A product screen built only from Meridian: tabs, fields, a switch, an alert, and a confirm dialog. This file is an example and is not part of the package export.',
          '',
          '**Accessibility.** Tabs use arrow keys. The dialog takes focus and returns it on close. The alert uses role="status" unless its variant is danger.',
        ].join('\n'),
      },
    },
  },
} satisfies Meta<typeof Settings>

export default meta

type Story = StoryObj<typeof meta>

export const Example: Story = {}
