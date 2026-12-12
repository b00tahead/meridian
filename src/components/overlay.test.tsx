import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useState } from 'react'
import { describe, expect, it, vi } from 'vitest'
import { Button } from '../primitives/button'
import { expectNoViolations } from '../test/axe'
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from './dialog'
import { Menu, MenuContent, MenuItem, MenuTrigger } from './menu'
import { ToastProvider, useToast } from './toast'

describe('Dialog', () => {
  it('traps focus, closes on escape, and restores focus', async () => {
    const user = userEvent.setup()
    render(
      <Dialog>
        <DialogTrigger>
          <Button>Open</Button>
        </DialogTrigger>
        <DialogContent>
          <DialogTitle>Delete project</DialogTitle>
          <DialogDescription>This cannot be undone.</DialogDescription>
          <DialogClose>
            <Button variant="secondary">Cancel</Button>
          </DialogClose>
          <Button variant="danger">Delete</Button>
        </DialogContent>
      </Dialog>,
    )

    await user.click(screen.getByRole('button', { name: 'Open' }))
    const dialog = screen.getByRole('dialog', { name: 'Delete project' })
    expect(dialog).toHaveFocus()
    expect(dialog).toHaveAccessibleDescription('This cannot be undone.')

    await user.tab()
    expect(screen.getByRole('button', { name: 'Cancel' })).toHaveFocus()
    await user.tab()
    expect(screen.getByRole('button', { name: 'Delete' })).toHaveFocus()
    await user.tab()
    expect(screen.getByRole('button', { name: 'Cancel' })).toHaveFocus()

    await user.keyboard('{Escape}')
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Open' })).toHaveFocus()
    await expectNoViolations(document.body)
  })
})

describe('Menu', () => {
  it('moves through items and activates the focused one', async () => {
    const user = userEvent.setup()
    const onEdit = vi.fn()
    const onDelete = vi.fn()
    render(
      <Menu>
        <MenuTrigger>
          <Button variant="secondary">Actions</Button>
        </MenuTrigger>
        <MenuContent>
          <MenuItem onSelect={onEdit}>Edit</MenuItem>
          <MenuItem disabled>Archive</MenuItem>
          <MenuItem variant="danger" onSelect={onDelete}>
            Delete
          </MenuItem>
        </MenuContent>
      </Menu>,
    )

    await user.click(screen.getByRole('button', { name: 'Actions' }))
    expect(screen.getByRole('menuitem', { name: 'Edit' })).toHaveFocus()
    await user.keyboard('{ArrowDown}')
    expect(screen.getByRole('menuitem', { name: 'Delete' })).toHaveFocus()
    await user.keyboard('{Enter}')
    expect(onDelete).toHaveBeenCalledOnce()
    expect(onEdit).not.toHaveBeenCalled()
    expect(screen.queryByRole('menu')).not.toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Actions' })).toHaveFocus()
  })
})

function ToastExample() {
  const { toast } = useToast()
  const [count, setCount] = useState(0)
  return (
    <Button
      onClick={() => {
        setCount((current) => current + 1)
        toast({ title: 'Saved', description: 'Profile updated.', variant: count > 0 ? 'danger' : 'success' })
      }}
    >
      Save
    </Button>
  )
}

describe('Toast', () => {
  it('announces a status and dismisses it', async () => {
    const user = userEvent.setup()
    render(
      <ToastProvider>
        <ToastExample />
      </ToastProvider>,
    )

    await user.click(screen.getByRole('button', { name: 'Save' }))
    expect(screen.getByRole('status')).toHaveTextContent('Profile updated.')
    await user.click(screen.getByRole('button', { name: 'Dismiss' }))
    expect(screen.queryByRole('status')).not.toBeInTheDocument()
  })
})
