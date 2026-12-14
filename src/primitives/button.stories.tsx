import type { Meta, StoryObj } from '@storybook/react-vite'
import { Button, IconButton } from './button'
import { CloseIcon } from '../icons'

const meta = {
  title: 'Primitives/Button',
  component: Button,
  tags: ['autodocs'],
  args: {
    children: 'Save changes',
    variant: 'primary',
    size: 'md',
  },
  parameters: {
    docs: {
      description: {
        component: [
          '**Usage.** Primary is the next step, secondary is an alternative, ghost is for toolbars, and danger is destructive. The native type is left alone, so a button inside a form still submits unless you pass type="button".',
          '',
          '**Accessibility.** Loading disables the control and sets aria-busy. IconButton requires a label, and that label is the accessible name. Focus uses the shared focus ring.',
        ].join('\n'),
      },
    },
  },
} satisfies Meta<typeof Button>

export default meta

type Story = StoryObj<typeof meta>

export const Primary: Story = {}

export const Secondary: Story = { args: { variant: 'secondary' } }

export const Ghost: Story = { args: { variant: 'ghost' } }

export const Danger: Story = { args: { variant: 'danger', children: 'Delete project' } }

export const Loading: Story = { args: { loading: true } }

export const Sizes: Story = {
  render: () => (
    <div className="flex items-center gap-3">
      <Button size="sm">Small</Button>
      <Button size="md">Medium</Button>
      <Button size="lg">Large</Button>
    </div>
  ),
}

export const Icon: Story = {
  render: () => (
    <IconButton label="Close" variant="ghost">
      <CloseIcon />
    </IconButton>
  ),
}
