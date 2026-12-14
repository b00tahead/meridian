import type { Meta, StoryObj } from '@storybook/react-vite'
import { Button } from '../primitives/button'
import { ToastProvider, useToast } from './toast'

function Demo() {
  const { toast } = useToast()
  return (
    <div className="flex gap-2">
      <Button
        type="button"
        variant="secondary"
        onClick={() => toast({ title: 'Saved', description: 'Profile changes are live.', variant: 'success' })}
      >
        Show success
      </Button>
      <Button
        type="button"
        variant="danger"
        onClick={() =>
          toast({ title: 'Could not save', description: 'Check the connection and try again.', variant: 'danger' })
        }
      >
        Show error
      </Button>
    </div>
  )
}

const meta = {
  title: 'Components/Toast',
  component: ToastProvider,
  parameters: {
    docs: {
      description: {
        component: [
          '**Usage.** Call useToast from inside ToastProvider. Toasts render in a corner. The provider keeps at most four.',
          '',
          '**Accessibility.** Success uses role="status". Errors use role="alert". The timer pauses while the pointer or focus is on the toast.',
        ].join('\n'),
      },
    },
  },
} satisfies Meta<typeof ToastProvider>

export default meta

type Story = StoryObj<typeof meta>

export const Live: Story = {
  args: { children: null },
  render: () => (
    <ToastProvider>
      <Demo />
    </ToastProvider>
  ),
}
