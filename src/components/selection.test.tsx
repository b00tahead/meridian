import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useState } from 'react'
import { describe, expect, it, vi } from 'vitest'
import { Radio, RadioGroup } from '../primitives/radio-group'
import { Switch } from '../primitives/switch'
import { expectNoViolations } from '../test/axe'
import { Select } from './select'
import { Tab, TabList, TabPanel, Tabs } from './tabs'

describe('Switch', () => {
  it('toggles with click and exposes switch state', async () => {
    const user = userEvent.setup()
    const { container } = render(<Switch>Airplane mode</Switch>)
    const control = screen.getByRole('switch', { name: 'Airplane mode' })

    expect(control).not.toBeChecked()
    await user.click(control)
    expect(control).toBeChecked()
    await user.keyboard(' ')
    expect(control).not.toBeChecked()
    await expectNoViolations(container)
  })
})

describe('RadioGroup', () => {
  it('moves selection with arrow keys', async () => {
    const user = userEvent.setup()
    const { container } = render(
      <RadioGroup label="Plan" name="plan">
        <Radio value="free">Free</Radio>
        <Radio value="pro">Pro</Radio>
      </RadioGroup>,
    )

    const free = screen.getByRole('radio', { name: 'Free' })
    const pro = screen.getByRole('radio', { name: 'Pro' })
    await user.click(free)
    expect(free).toBeChecked()
    await user.keyboard('{ArrowDown}')
    expect(pro).toBeChecked()
    expect(screen.getByRole('group', { name: 'Plan' })).toBeInTheDocument()
    await expectNoViolations(container)
  })
})

describe('Tabs', () => {
  it('activates tabs from the keyboard and hides the other panel', async () => {
    const user = userEvent.setup()
    const { container } = render(
      <Tabs defaultValue="account">
        <TabList label="Settings">
          <Tab value="account">Account</Tab>
          <Tab value="billing">Billing</Tab>
        </TabList>
        <TabPanel value="account">Account panel</TabPanel>
        <TabPanel value="billing">Billing panel</TabPanel>
      </Tabs>,
    )

    const account = screen.getByRole('tab', { name: 'Account' })
    const billing = screen.getByRole('tab', { name: 'Billing' })
    expect(account).toHaveAttribute('aria-selected', 'true')
    expect(billing).toHaveAttribute('tabindex', '-1')
    expect(screen.getByRole('tabpanel', { name: 'Account' })).toBeVisible()
    expect(screen.getByText('Billing panel')).not.toBeVisible()

    account.focus()
    await user.keyboard('{ArrowRight}')
    expect(billing).toHaveFocus()
    expect(billing).toHaveAttribute('aria-selected', 'true')
    expect(screen.getByRole('tabpanel', { name: 'Billing' })).toHaveTextContent('Billing panel')
    await expectNoViolations(container)
  })
})

function SelectExample({ onValueChange }: { onValueChange: (value: string) => void }) {
  const [value, setValue] = useState<string>()
  return (
    <Select
      placeholder="Choose a role"
      value={value}
      onValueChange={(next) => {
        setValue(next)
        onValueChange(next)
      }}
      options={[
        { value: 'design', label: 'Design' },
        { value: 'eng', label: 'Engineering' },
        { value: 'archive', label: 'Archived', disabled: true },
      ]}
    />
  )
}

describe('Select', () => {
  it('commits the active option from the keyboard and skips disabled options', async () => {
    const user = userEvent.setup()
    const onValueChange = vi.fn()
    const { container } = render(<SelectExample onValueChange={onValueChange} />)

    await user.click(screen.getByRole('button', { name: 'Choose a role' }))
    const listbox = screen.getByRole('listbox')
    expect(listbox).toHaveFocus()
    await user.keyboard('{ArrowDown}')
    expect(listbox.getAttribute('aria-activedescendant')).toContain('eng')
    await user.keyboard('{ArrowDown}')
    expect(listbox.getAttribute('aria-activedescendant')).not.toContain('archive')
    await user.keyboard('{ArrowUp}')
    await user.keyboard('{Enter}')

    expect(onValueChange).toHaveBeenCalledWith('eng')
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Engineering' })).toHaveFocus()
    await expectNoViolations(container)
  })
})
