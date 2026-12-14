import type { Meta, StoryObj } from '@storybook/react-vite'
import { Field, FieldDescription, FieldError, FieldLabel } from '../components/field'
import { Input } from './input'
import { Textarea } from './textarea'

const meta = {
  title: 'Primitives/Input',
  component: Input,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: [
          '**Usage.** Wrap Input and Textarea in Field so the label, description, and error stay together. Outside a field they are ordinary controls and need their own label.',
          '',
          '**Accessibility.** Inside Field they receive id, aria-invalid, aria-required, and aria-describedby. The error text is in the accessible description.',
        ].join('\n'),
      },
    },
  },
} satisfies Meta<typeof Input>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <Field className="w-72">
      <FieldLabel>Email</FieldLabel>
      <Input type="email" placeholder="ada@example.com" autoComplete="email" />
    </Field>
  ),
}

export const WithError: Story = {
  render: () => (
    <Field className="w-72" required invalid>
      <FieldLabel>Email</FieldLabel>
      <Input type="email" defaultValue="ada@" />
      <FieldDescription>Used to sign in.</FieldDescription>
      <FieldError>Enter a valid email.</FieldError>
    </Field>
  ),
}

export const TextArea: Story = {
  render: () => (
    <Field className="w-80">
      <FieldLabel>Notes</FieldLabel>
      <Textarea placeholder="What changed, and why?" />
      <FieldDescription>Shared with the people who review this.</FieldDescription>
    </Field>
  ),
}
