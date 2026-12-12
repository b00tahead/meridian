import type { ComponentProps, ReactNode } from 'react'
import { cn } from '../lib/cn'
import { peerFocusRing } from '../lib/styles'

export function Switch({
  children,
  className,
  ...props
}: ComponentProps<'input'> & { children: ReactNode }) {
  return (
    <label className={cn('inline-flex items-center gap-3 text-sm font-medium text-ink', className)} data-slot="switch">
      <span className="relative inline-flex shrink-0">
        <input type="checkbox" role="switch" className="peer sr-only" {...props} />
        <span
          aria-hidden="true"
          className={cn(
            'block h-5 w-9 rounded-full bg-line-strong transition-colors duration-fast ease-standard',
            'peer-checked:bg-accent peer-disabled:opacity-50 motion-reduce:transition-none',
            peerFocusRing,
          )}
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-0.5 left-0.5 size-4 rounded-full bg-surface-raised shadow-sm transition-transform duration-fast ease-standard peer-checked:translate-x-4 motion-reduce:transition-none"
        />
      </span>
      <span>{children}</span>
    </label>
  )
}
