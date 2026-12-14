import type { Meta, StoryObj } from '@storybook/react-vite'
import { Separator } from './separator'

const meta = {
  title: 'Primitives/Separator',
  component: Separator,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: [
          '**Usage.** A visual break between sections. Horizontal is the default. Vertical needs a parent with height. Set decorative to false when the break is meaningful, not just visual.',
          '',
          '**Accessibility.** Decorative separators expose role="none" so they are skipped. A non-decorative separator exposes role="separator" and aria-orientation.',
        ].join('\n'),
      },
    },
  },
} satisfies Meta<typeof Separator>

export default meta

type Story = StoryObj<typeof meta>

export const Horizontal: Story = {
  render: () => (
    <div className="w-64">
      <p className="text-sm text-ink">Account</p>
      <Separator className="my-3" />
      <p className="text-sm text-ink">Billing</p>
    </div>
  ),
}

export const Vertical: Story = {
  render: () => (
    <div className="flex h-8 items-center gap-3 text-sm text-ink">
      <span>Files</span>
      <Separator orientation="vertical" />
      <span>Settings</span>
    </div>
  ),
}
