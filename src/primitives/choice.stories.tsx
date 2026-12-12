import type { Meta, StoryObj } from '@storybook/react-vite'
import { Checkbox } from './checkbox'
import { Radio, RadioGroup } from './radio-group'
import { Switch } from './switch'

const meta = {
  title: 'Primitives/Choice',
  component: Checkbox,
  parameters: {
    docs: {
      description: {
        component:
          'Choice controls stay on native inputs. Radios share a name and a fieldset, so arrow keys come from the browser. Switch is a checkbox with role="switch".',
      },
    },
  },
} satisfies Meta<typeof Checkbox>

export default meta

type Story = StoryObj<typeof meta>

export const Checks: Story = {
  args: { children: 'Remember this device' },
  render: () => (
    <div className="grid gap-4">
      <Checkbox description="For 30 days on this browser.">Remember this device</Checkbox>
      <Switch defaultChecked>Email me product updates</Switch>
    </div>
  ),
}

export const Plans: Story = {
  args: { children: 'Plan' },
  render: () => (
    <RadioGroup label="Plan" name="plan">
      <Radio value="free">Free</Radio>
      <Radio value="pro" defaultChecked>
        Pro
      </Radio>
      <Radio value="team">Team</Radio>
    </RadioGroup>
  ),
}
