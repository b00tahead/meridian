import type { Meta, StoryObj } from '@storybook/react-vite'
import { Tab, TabList, TabPanel, Tabs } from './tabs'

const meta = {
  title: 'Components/Tabs',
  component: Tabs,
  parameters: {
    docs: {
      description: {
        component:
          'Automatic activation, matching the tabs pattern: arrows move and select, Home and End jump, and only the selected panel is shown. Vertical tabs use Up and Down.',
      },
    },
  },
} satisfies Meta<typeof Tabs>

export default meta

type Story = StoryObj<typeof meta>

export const Horizontal: Story = {
  args: { defaultValue: 'account', children: null },
  render: () => (
    <div className="w-96">
      <Tabs defaultValue="account">
        <TabList label="Settings">
          <Tab value="account">Account</Tab>
          <Tab value="billing">Billing</Tab>
          <Tab value="archived" disabled>
            Archived
          </Tab>
        </TabList>
        <TabPanel value="account">Name, email, and the sessions you still trust.</TabPanel>
        <TabPanel value="billing">Plan, invoices, and payment method.</TabPanel>
        <TabPanel value="archived">Nothing here.</TabPanel>
      </Tabs>
    </div>
  ),
}

export const Vertical: Story = {
  args: { defaultValue: 'type', orientation: 'vertical', children: null },
  render: () => (
    <Tabs defaultValue="type" orientation="vertical">
      <TabList label="Foundations">
        <Tab value="type">Type</Tab>
        <Tab value="color">Color</Tab>
      </TabList>
      <TabPanel value="type">IBM Plex Sans for UI, IBM Plex Mono for tokens.</TabPanel>
      <TabPanel value="color">Semantic names, remapped per theme.</TabPanel>
    </Tabs>
  ),
}
