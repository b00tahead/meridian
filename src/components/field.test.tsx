import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Input } from '../primitives/input'
import { expectNoViolations } from '../test/axe'
import { Field, FieldDescription, FieldError, FieldLabel } from './field'

describe('Field', () => {
  it('connects the label, description, and error to the control', async () => {
    const { container } = render(
      <Field required invalid>
        <FieldLabel>Email</FieldLabel>
        <Input type="email" />
        <FieldDescription>Used to sign in.</FieldDescription>
        <FieldError>Enter a valid email.</FieldError>
      </Field>,
    )

    const input = screen.getByRole('textbox', { name: /email/i })
    expect(input).toHaveAttribute('aria-invalid', 'true')
    expect(input).toHaveAttribute('aria-required', 'true')
    expect(input).toHaveAccessibleDescription(/used to sign in/i)
    expect(input).toHaveAccessibleDescription(/enter a valid email/i)
    expect(screen.getByText('(required)')).toHaveClass('sr-only')
    await expectNoViolations(container)
  })

  it('omits the error from the description when there is no message', () => {
    render(
      <Field>
        <FieldLabel>Name</FieldLabel>
        <Input />
        <FieldDescription>Shown on your profile.</FieldDescription>
        <FieldError />
      </Field>,
    )

    const input = screen.getByRole('textbox', { name: 'Name' })
    expect(input).not.toHaveAttribute('aria-invalid')
    expect(input).toHaveAccessibleDescription('Shown on your profile.')
    expect(screen.queryByRole('status')).not.toBeInTheDocument()
  })
})
