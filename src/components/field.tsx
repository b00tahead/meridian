import {
  createContext,
  useContext,
  useEffect,
  useId,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import { cn } from '../lib/cn'

type FieldContextValue = {
  fieldId: string
  labelId: string
  descriptionId: string
  errorId: string
  invalid: boolean
  required: boolean
  descriptionMounted: boolean
  errorMounted: boolean
  setDescriptionMounted: (mounted: boolean) => void
  setErrorMounted: (mounted: boolean) => void
}

const FieldContext = createContext<FieldContextValue | null>(null)

export function useField() {
  return useContext(FieldContext)
}

export function describedByIds(field: FieldContextValue | null, extra?: string) {
  if (!field && !extra) return undefined
  const ids = [
    field?.descriptionMounted ? field.descriptionId : null,
    field?.errorMounted ? field.errorId : null,
    extra,
  ].filter(Boolean)
  return ids.length > 0 ? ids.join(' ') : undefined
}

export function Field({
  children,
  className,
  invalid = false,
  required = false,
}: {
  children: ReactNode
  className?: string
  invalid?: boolean
  required?: boolean
}) {
  const uid = useId()
  const [descriptionMounted, setDescriptionMounted] = useState(false)
  const [errorMounted, setErrorMounted] = useState(false)

  const value = useMemo<FieldContextValue>(
    () => ({
      fieldId: `${uid}-control`,
      labelId: `${uid}-label`,
      descriptionId: `${uid}-description`,
      errorId: `${uid}-error`,
      invalid,
      required,
      descriptionMounted,
      errorMounted,
      setDescriptionMounted,
      setErrorMounted,
    }),
    [uid, invalid, required, descriptionMounted, errorMounted],
  )

  return (
    <FieldContext.Provider value={value}>
      <div className={cn('grid gap-1.5', className)} data-slot="field">
        {children}
      </div>
    </FieldContext.Provider>
  )
}

export function FieldLabel({ children, className }: { children: ReactNode; className?: string }) {
  const field = useField()
  if (!field) throw new Error('FieldLabel must be used inside Field')

  return (
    <label
      id={field.labelId}
      htmlFor={field.fieldId}
      className={cn('text-sm font-medium text-ink', className)}
    >
      {children}
      {field.required ? (
        <>
          <span aria-hidden="true" className="text-danger">
            {' '}
            *
          </span>
          <span className="sr-only"> (required)</span>
        </>
      ) : null}
    </label>
  )
}

export function FieldDescription({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}) {
  const field = useField()
  if (!field) throw new Error('FieldDescription must be used inside Field')

  useEffect(() => {
    field.setDescriptionMounted(true)
    return () => field.setDescriptionMounted(false)
  }, [field])

  return (
    <p id={field.descriptionId} className={cn('text-sm text-ink-muted', className)}>
      {children}
    </p>
  )
}

export function FieldError({ children, className }: { children?: ReactNode; className?: string }) {
  const field = useField()
  if (!field) throw new Error('FieldError must be used inside Field')
  const visible = children !== undefined && children !== null && children !== false && children !== ''

  useEffect(() => {
    field.setErrorMounted(visible)
    return () => field.setErrorMounted(false)
  }, [field, visible])

  if (!visible) return null

  return (
    <p id={field.errorId} className={cn('text-sm text-danger', className)} aria-live="polite">
      {children}
    </p>
  )
}
