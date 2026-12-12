import '@testing-library/jest-dom/vitest'
import { cleanup } from '@testing-library/react'
import { toHaveNoViolations } from 'jest-axe'
import { afterEach, expect } from 'vitest'

expect.extend(toHaveNoViolations)

afterEach(() => {
  cleanup()
  document.documentElement.removeAttribute('data-theme')
  document.documentElement.style.colorScheme = ''
  document.body.style.overflow = ''
  document.querySelectorAll('[data-meridian-hidden]').forEach((element) => {
    element.removeAttribute('aria-hidden')
    element.removeAttribute('data-meridian-hidden')
  })
})
