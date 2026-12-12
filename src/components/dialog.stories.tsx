import type { Meta, StoryObj } from '@storybook/react-vite'
import { Button } from '../primitives/button'
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from './dialog'

const meta = {
  title: 'Components/Dialog',
  component: Dialog,
  parameters: {
    docs: {
      description: {
        component:
          'Modal dialog. Focus moves to the dialog, Tab cycles inside it, Escape or the backdrop closes it, and focus returns to the trigger. The rest of the page is marked aria-hidden while it is open.',
      },
    },
  },
} satisfies Meta<typeof Dialog>

export default meta

type Story = StoryObj<typeof meta>

export const Confirm: Story = {
  args: { children: null },
  render: () => (
    <Dialog>
      <DialogTrigger>
        <Button variant="danger">Delete project</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogTitle>Delete project</DialogTitle>
        <DialogDescription>The project, its files, and its history will be removed.</DialogDescription>
        <div className="mt-6 flex justify-end gap-2">
          <DialogClose>
            <Button variant="secondary" type="button">
              Cancel
            </Button>
          </DialogClose>
          <Button variant="danger" type="button">
            Delete
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  ),
}
