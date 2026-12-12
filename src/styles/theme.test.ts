import { readFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'

const css = readFileSync(resolve(dirname(fileURLToPath(import.meta.url)), 'theme.css'), 'utf8')

const semantic = [
  '--md-surface',
  '--md-surface-raised',
  '--md-surface-sunken',
  '--md-ink',
  '--md-ink-muted',
  '--md-ink-subtle',
  '--md-line',
  '--md-line-strong',
  '--md-accent',
  '--md-accent-hover',
  '--md-accent-ink',
  '--md-accent-subtle',
  '--md-danger',
  '--md-danger-hover',
  '--md-danger-ink',
  '--md-danger-subtle',
  '--md-success',
  '--md-success-subtle',
  '--md-warning',
  '--md-warning-subtle',
  '--md-focus',
] as const

const pairs: Array<[string, string]> = [
  ['--md-ink', '--md-surface'],
  ['--md-ink', '--md-surface-raised'],
  ['--md-ink', '--md-surface-sunken'],
  ['--md-ink-muted', '--md-surface'],
  ['--md-ink-muted', '--md-surface-raised'],
  ['--md-ink-muted', '--md-surface-sunken'],
  ['--md-ink-subtle', '--md-surface'],
  ['--md-ink-subtle', '--md-surface-raised'],
  ['--md-ink-subtle', '--md-surface-sunken'],
  ['--md-accent-ink', '--md-accent'],
  ['--md-accent-ink', '--md-accent-hover'],
  ['--md-danger-ink', '--md-danger'],
  ['--md-danger-ink', '--md-danger-hover'],
  ['--md-success', '--md-success-subtle'],
  ['--md-warning', '--md-warning-subtle'],
  ['--md-accent', '--md-surface'],
  ['--md-accent', '--md-surface-raised'],
  ['--md-danger', '--md-surface'],
  ['--md-danger', '--md-surface-raised'],
  ['--md-success', '--md-surface'],
  ['--md-warning', '--md-surface'],
]

function block(marker: string) {
  const markerIndex = css.indexOf(`/* ${marker} */`)
  if (markerIndex < 0) throw new Error(`Missing ${marker}`)
  const open = css.indexOf('{', markerIndex)
  let depth = 0
  for (let index = open; index < css.length; index += 1) {
    if (css[index] === '{') depth += 1
    else if (css[index] === '}') {
      depth -= 1
      if (depth === 0) return css.slice(open + 1, index)
    }
  }
  throw new Error(`Unclosed ${marker}`)
}

function declarations(body: string) {
  const map = new Map<string, string>()
  for (const match of body.matchAll(/(--md-[\w-]+)\s*:\s*([^;]+)/g)) {
    const name = match[1]
    const value = match[2]?.trim()
    if (name && value) map.set(name, value)
  }
  return map
}

function resolveValue(map: Map<string, string>, name: string, seen = new Set<string>()): string {
  const value = map.get(name)
  if (!value) throw new Error(`Missing ${name}`)
  const reference = value.match(/^var\((--md-[\w-]+)\)$/)
  const target = reference?.[1]
  if (!target) return value
  if (seen.has(name)) throw new Error(`Cycle at ${name}`)
  seen.add(name)
  return resolveValue(map, target, seen)
}

function theme(marker: string) {
  const map = declarations(block(marker))
  return Object.fromEntries(semantic.map((token) => [token, resolveValue(map, token)]))
}

function luminance(hex: string) {
  const channels = hex
    .slice(1)
    .match(/../g)
    ?.map((channel) => {
      const value = parseInt(channel, 16) / 255
      return value <= 0.03928 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4
    })
  if (!channels || channels.length < 3) throw new Error(`Bad color ${hex}`)
  const [red, green, blue] = channels
  if (red === undefined || green === undefined || blue === undefined) throw new Error(hex)
  return 0.2126 * red + 0.7152 * green + 0.0722 * blue
}

function contrast(foreground: string, background: string) {
  const lighter = Math.max(luminance(foreground), luminance(background))
  const darker = Math.min(luminance(foreground), luminance(background))
  return (lighter + 0.05) / (darker + 0.05)
}

describe('theme contract', () => {
  const light = theme('token-group:light')
  const lightExplicit = theme('token-group:light-explicit')
  const dark = theme('token-group:dark')
  const darkSystem = theme('token-group:dark-system')

  it('keeps the explicit light theme identical to the default theme', () => {
    expect(lightExplicit).toEqual(light)
  })

  it('keeps the system dark theme identical to the explicit dark theme', () => {
    expect(darkSystem).toEqual(dark)
  })

  it.each(['light', 'dark'] as const)('meets WCAG AA for %s text and fill pairs', (mode) => {
    const colors = mode === 'light' ? light : dark
    for (const [foreground, background] of pairs) {
      const ratio = contrast(colors[foreground] ?? '', colors[background] ?? '')
      expect(ratio, `${foreground} on ${background}`).toBeGreaterThanOrEqual(4.5)
    }
  })
})
