import type { Meta, StoryObj } from '@storybook/react-vite'
import { Button } from '../primitives/button'
import { Menu, MenuContent, MenuItem, MenuSeparator, MenuTrigger } from './menu'

const meta = {
  title: 'Components/Menu',
  component: Menu,
  parameters: {
    docs: {
      description: {
        component: [
          '**Usage.** A menu is a short list of commands. Items are actions, so they are children rather than data. Do not use a menu for navigation or for choosing a form value.',
          '',
          '**Accessibility.** Arrows, Home, End, and typeahead move focus. Enter activates the item. Escape and Tab close the menu and return focus. A menu inside a dialog closes first.',
        ].join('\n'),
      },
    },
  },
} satisfies Meta<typeof Menu>

export default meta

type Story = StoryObj<typeof meta>

export const Actions: Story = {
  args: { children: null },
  render: () => (
    <Menu>
      <MenuTrigger>
        <Button variant="secondary" type="button">
          Actions
        </Button>
      </MenuTrigger>
      <MenuContent>
        <MenuItem onSelect={() => undefined}>Edit</MenuItem>
        <MenuItem onSelect={() => undefined}>Duplicate</MenuItem>
        <MenuItem disabled>Archive</MenuItem>
        <MenuSeparator />
        <MenuItem variant="danger" onSelect={() => undefined}>
          Delete
        </MenuItem>
      </MenuContent>
    </Menu>
  ),
}
