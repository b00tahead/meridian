import type { Meta, StoryObj } from '@storybook/react-vite'
import { Alert } from './alert'

const meta = {
  title: 'Components/Alert',
  component: Alert,
  tags: ['autodocs'],
  args: {
    title: 'Payment failed',
    children: 'The card was declined. Try another one.',
    variant: 'danger',
  },
  parameters: {
    docs: {
      description: {
        component: [
          '**Usage.** Inline feedback that stays in the page, next to the content it describes. Put the title in the title prop and the detail as children.',
          '',
          '**Accessibility.** Danger uses role="alert" so it interrupts. Info, success, and warning use role="status" so they do not.',
        ].join('\n'),
      },
    },
  },
} satisfies Meta<typeof Alert>

export default meta

type Story = StoryObj<typeof meta>

export const Danger: Story = {}

export const Success: Story = {
  args: { variant: 'success', title: 'Saved', children: 'Profile changes are live.' },
}

export const Warning: Story = {
  args: { variant: 'warning', title: 'Session expiring', children: 'Sign in again within 5 minutes.' },
}

export const Info: Story = {
  args: { variant: 'info', title: 'New tokens', children: 'Accent and danger pairs were checked for contrast.' },
}
