import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { Field, FieldError, FieldLabel } from '../components/field'
import { Button } from '../primitives/button'
import { Checkbox } from '../primitives/checkbox'
import { Input } from '../primitives/input'

function SignIn() {
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({})
  const [loading, setLoading] = useState(false)

  return (
    <form
      className="grid w-80 gap-4"
      onSubmit={(event) => {
        event.preventDefault()
        const data = new FormData(event.currentTarget)
        const email = String(data.get('email') ?? '')
        const password = String(data.get('password') ?? '')
        const next = {
          email: email.includes('@') ? undefined : 'Enter the email for this account.',
          password: password ? undefined : 'Enter the password.',
        }
        setErrors(next)
        if (next.email || next.password) return
        setLoading(true)
        window.setTimeout(() => setLoading(false), 700)
      }}
    >
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Sign in</h1>
        <p className="mt-1 text-sm text-ink-muted">Use the email your team invited.</p>
      </div>
      <Field required invalid={Boolean(errors.email)}>
        <FieldLabel>Email</FieldLabel>
        <Input name="email" type="email" autoComplete="email" />
        <FieldError>{errors.email}</FieldError>
      </Field>
      <Field required invalid={Boolean(errors.password)}>
        <FieldLabel>Password</FieldLabel>
        <Input name="password" type="password" autoComplete="current-password" />
        <FieldError>{errors.password}</FieldError>
      </Field>
      <Checkbox name="remember">Remember this device</Checkbox>
      <Button type="submit" loading={loading}>
        Sign in
      </Button>
    </form>
  )
}

const meta = {
  title: 'Patterns/Sign in',
  component: SignIn,
  parameters: {
    docs: {
      description: {
        component: [
          '**Usage.** Submit with empty fields to see the error wiring. Loading is a stand-in for the request. This pattern is an example and is not exported.',
          '',
          '**Accessibility.** The button stays a submit button. Each field connects its label and error with aria-describedby and aria-invalid.',
        ].join('\n'),
      },
    },
  },
} satisfies Meta<typeof SignIn>

export default meta

type Story = StoryObj<typeof meta>

export const Example: Story = {}
