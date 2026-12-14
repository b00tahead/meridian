import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { Field, FieldDescription, FieldLabel } from './field'
import { Select } from './select'

const options = [
  { value: 'design', label: 'Design' },
  { value: 'engineering', label: 'Engineering' },
  { value: 'research', label: 'Research' },
  { value: 'archive', label: 'Archived', disabled: true },
]

function RoleSelect() {
  const [value, setValue] = useState<string>()
  return (
    <Field className="w-72" required>
      <FieldLabel>Role</FieldLabel>
      <Select
        name="role"
        placeholder="Choose a role"
        options={options}
        value={value}
        onValueChange={setValue}
      />
      <FieldDescription>Shown on your profile.</FieldDescription>
    </Field>
  )
}

const meta = {
  title: 'Components/Select',
  component: Select,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: [
          '**Usage.** Options are data, because a listbox has no layout of its own. This is a choice from a list, not a text field the person types into.',
          '',
          '**Accessibility.** Arrow keys move. Enter commits the option. Escape restores focus to the trigger. Disabled options are skipped. Pair it with Field so the label and description are wired up.',
        ].join('\n'),
      },
    },
  },
} satisfies Meta<typeof Select>

export default meta

type Story = StoryObj<typeof meta>

export const InAField: Story = {
  args: { options },
  render: () => <RoleSelect />,
}
