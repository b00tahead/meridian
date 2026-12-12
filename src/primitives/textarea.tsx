import type { ComponentProps } from 'react'
import { describedByIds, useField } from '../components/field'
import { cn } from '../lib/cn'
import { controlClass } from '../lib/styles'

export function Textarea({
  className,
  id,
  'aria-invalid': ariaInvalid,
  'aria-required': ariaRequired,
  'aria-describedby': ariaDescribedBy,
  ...props
}: ComponentProps<'textarea'>) {
  const field = useField()

  return (
    <textarea
      className={cn(controlClass, 'min-h-24 px-3 py-2', className)}
      data-slot="textarea"
      {...props}
      id={id ?? field?.fieldId}
      aria-invalid={ariaInvalid ?? (field?.invalid || undefined)}
      aria-required={ariaRequired ?? (field?.required || undefined)}
      aria-describedby={describedByIds(field, ariaDescribedBy)}
    />
  )
}
