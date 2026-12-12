import { createContext, useContext, useId, type ComponentProps, type ReactNode } from 'react'
import { cn } from '../lib/cn'
import { peerFocusRing } from '../lib/styles'

const RadioContext = createContext<string | null>(null)

export function RadioGroup({
  label,
  children,
  className,
  name,
  ...props
}: Omit<ComponentProps<'fieldset'>, 'children'> & {
  label: string
  children: ReactNode
  name?: string
}) {
  const generated = useId()

  return (
    <RadioContext.Provider value={name ?? generated}>
      <fieldset className={cn('m-0 grid gap-2 border-0 p-0', className)} data-slot="radio-group" {...props}>
        <legend className="mb-1 text-sm font-medium text-ink">{label}</legend>
        {children}
      </fieldset>
    </RadioContext.Provider>
  )
}

export function Radio({
  children,
  className,
  name,
  ...props
}: ComponentProps<'input'> & { children: ReactNode }) {
  const groupName = useContext(RadioContext)

  return (
    <label className={cn('inline-flex items-center gap-2.5 text-sm text-ink', className)}>
      <span className="relative size-4 shrink-0">
        <input type="radio" name={name ?? groupName ?? undefined} className="peer sr-only" {...props} />
        <span
          aria-hidden="true"
          className={cn(
            'absolute inset-0 rounded-full border border-line-strong bg-surface-raised',
            'peer-checked:border-accent peer-disabled:opacity-50',
            peerFocusRing,
          )}
        />
        <span
          aria-hidden="true"
          className="absolute top-1 left-1 size-2 rounded-full bg-accent opacity-0 peer-checked:opacity-100"
        />
      </span>
      <span>{children}</span>
    </label>
  )
}
