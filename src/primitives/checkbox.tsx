import type { ComponentProps, ReactNode } from 'react'
import { CheckIcon } from '../icons'
import { cn } from '../lib/cn'
import { peerFocusRing } from '../lib/styles'

export function Checkbox({
  children,
  description,
  className,
  ...props
}: ComponentProps<'input'> & {
  children: ReactNode
  description?: ReactNode
}) {
  return (
    <label className={cn('inline-flex items-start gap-2.5 text-sm text-ink', className)} data-slot="checkbox">
      <span className="relative mt-0.5 size-4 shrink-0">
        <input type="checkbox" className="peer sr-only" {...props} />
        <span
          aria-hidden="true"
          className={cn(
            'absolute inset-0 rounded-[5px] border border-line-strong bg-surface-raised',
            'peer-checked:border-accent peer-checked:bg-accent',
            'peer-disabled:opacity-50',
            peerFocusRing,
          )}
        />
        <CheckIcon className="pointer-events-none absolute top-0 left-0 size-4 text-accent-ink opacity-0 peer-checked:opacity-100" />
      </span>
      <span>
        <span className="font-medium">{children}</span>
        {description ? <span className="mt-0.5 block text-ink-muted">{description}</span> : null}
      </span>
    </label>
  )
}
