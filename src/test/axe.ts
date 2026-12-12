import { axe } from 'jest-axe'
import { expect } from 'vitest'

export async function expectNoViolations(element: Element) {
  const results = await axe(element, {
    rules: {
      'color-contrast': { enabled: false },
      region: { enabled: false },
    },
  })
  expect(results).toHaveNoViolations()
}
