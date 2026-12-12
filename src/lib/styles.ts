export const focusRing =
  'outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 focus-visible:ring-offset-surface'

export const peerFocusRing =
  'peer-focus-visible:ring-2 peer-focus-visible:ring-focus peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-surface'

export const controlClass = [
  'w-full rounded-md border border-line bg-surface-raised text-sm text-ink shadow-sm',
  'placeholder:text-ink-subtle',
  'transition-colors duration-fast ease-standard motion-reduce:transition-none',
  'hover:border-line-strong',
  'disabled:cursor-not-allowed disabled:opacity-50',
  'aria-invalid:border-danger',
  focusRing,
].join(' ')
