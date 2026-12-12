import type { ComponentProps } from 'react'
import { describedByIds, useField } from '../components/field'
import { cn } from '../lib/cn'
import { controlClass } from '../lib/styles'

export function Input({
  className,
  id,
  'aria-invalid': ariaInvalid,
  'aria-required': ariaRequired,
  'aria-describedby': ariaDescribedBy,
  ...props
}: ComponentProps<'input'>) {
  const field = useField()

  return (
    <input
      className={cn(controlClass, 'h-9 px-3', className)}
      data-slot="input"
      {...props}
      id={id ?? field?.fieldId}
      aria-invalid={ariaInvalid ?? (field?.invalid || undefined)}
      aria-required={ariaRequired ?? (field?.required || undefined)}
      aria-describedby={describedByIds(field, ariaDescribedBy)}
    />
  )
}
