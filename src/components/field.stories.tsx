import type { Meta, StoryObj } from '@storybook/react-vite'
import { Input } from '../primitives/input'
import { Field, FieldDescription, FieldError, FieldLabel } from './field'

const meta = {
  title: 'Components/Field',
  component: Field,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: [
          '**Usage.** Field groups one label, an optional description, and an optional error around a single control. Pass required and invalid on Field. The control should be Input, Textarea, or Select.',
          '',
          '**Accessibility.** The label is a real label with htmlFor. Required adds the word "required" for screen readers; the asterisk is hidden from them. Description and error are connected with aria-describedby. Invalid sets aria-invalid. The error is announced with aria-live="polite".',
        ].join('\n'),
      },
    },
  },
} satisfies Meta<typeof Field>

export default meta

type Story = StoryObj<typeof meta>

export const WithDescription: Story = {
  args: { children: null },
  render: () => (
    <Field className="w-72">
      <FieldLabel>Email</FieldLabel>
      <Input type="email" placeholder="ada@example.com" autoComplete="email" />
      <FieldDescription>Used to sign in and to send receipts.</FieldDescription>
    </Field>
  ),
}

export const RequiredWithError: Story = {
  args: { children: null },
  render: () => (
    <Field className="w-72" required invalid>
      <FieldLabel>Email</FieldLabel>
      <Input type="email" defaultValue="ada@" />
      <FieldDescription>Used to sign in and to send receipts.</FieldDescription>
      <FieldError>Enter a valid email.</FieldError>
    </Field>
  ),
}
