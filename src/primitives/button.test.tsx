import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { expectNoViolations } from '../test/axe'
import { Button, IconButton } from './button'

describe('Button', () => {
  it('calls onClick and exposes an accessible name', async () => {
    const user = userEvent.setup()
    const onClick = vi.fn()
    const { container } = render(<Button onClick={onClick}>Save changes</Button>)

    await user.click(screen.getByRole('button', { name: 'Save changes' }))
    expect(onClick).toHaveBeenCalledOnce()
    await expectNoViolations(container)
  })

  it('does not activate while loading', async () => {
    const user = userEvent.setup()
    const onClick = vi.fn()
    render(
      <Button loading onClick={onClick}>
        Save changes
      </Button>,
    )

    const button = screen.getByRole('button', { name: 'Save changes' })
    expect(button).toBeDisabled()
    expect(button).toHaveAttribute('aria-busy', 'true')
    await user.click(button)
    expect(onClick).not.toHaveBeenCalled()
  })
})

describe('IconButton', () => {
  it('requires a text alternative', async () => {
    const { container } = render(<IconButton label="Close">×</IconButton>)
    expect(screen.getByRole('button', { name: 'Close' })).toBeInTheDocument()
    await expectNoViolations(container)
  })
})
