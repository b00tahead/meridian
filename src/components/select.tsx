import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react'
import { ChevronDownIcon } from '../icons'
import { cn } from '../lib/cn'
import { describedByIds, useField } from './field'
import { controlClass } from '../lib/styles'
import { useAnchor } from '../lib/use-anchor'
import { useControllableState } from '../lib/use-controllable'
import { useTypeahead } from '../lib/use-typeahead'

export type SelectOption = {
  value: string
  label: string
  disabled?: boolean
}

export function Select({
  options,
  value,
  defaultValue,
  onValueChange,
  placeholder = 'Choose',
  disabled = false,
  name,
  className,
}: {
  options: SelectOption[]
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  placeholder?: string
  disabled?: boolean
  name?: string
  className?: string
}) {
  const field = useField()
  const [selected, setSelected] = useControllableState<string | undefined>({
    value,
    defaultValue,
    onChange: (next) => {
      if (next !== undefined) onValueChange?.(next)
    },
  })
  const [open, setOpen] = useState(false)
  const listboxId = useId()
  const valueId = useId()
  const [active, setActive] = useState(0)
  const listRef = useRef<HTMLDivElement>(null)
  const { refs, floatingStyles } = useAnchor(open)
  const typeahead = useTypeahead()
  const selectedOption = options.find((option) => option.value === selected)
  const label = selectedOption?.label ?? placeholder

  const enabledIndexes = options.flatMap((option, index) => (option.disabled ? [] : [index]))

  useEffect(() => {
    if (!open) return
    const current = options.findIndex((option) => option.value === selected)
    const firstEnabled = options.findIndex((option) => !option.disabled)
    const initial = current >= 0 && !options[current]?.disabled ? current : Math.max(firstEnabled, 0)
    setActive(initial)
    listRef.current?.focus()
    // Set the active option only when the listbox opens.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open])

  const move = (from: number, direction: 1 | -1) => {
    if (enabledIndexes.length === 0) return from
    const position = enabledIndexes.indexOf(from)
    const start = position === -1 ? (direction === 1 ? -1 : 0) : position
    const next = (start + direction + enabledIndexes.length) % enabledIndexes.length
    return enabledIndexes[next] ?? from
  }

  const commit = (index: number) => {
    const option = options[index]
    if (!option || option.disabled) return
    setSelected(option.value)
    setOpen(false)
    if (refs.reference.current instanceof HTMLElement) refs.reference.current.focus()
  }

  const onListKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault()
      setActive((current) => move(current, event.key === 'ArrowDown' ? 1 : -1))
      return
    }
    if (event.key === 'Home' || event.key === 'End') {
      event.preventDefault()
      const target = event.key === 'Home' ? enabledIndexes[0] : enabledIndexes[enabledIndexes.length - 1]
      if (target !== undefined) setActive(target)
      return
    }
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      commit(active)
      return
    }
    if (event.key === 'Escape') {
      event.preventDefault()
      event.stopPropagation()
      setOpen(false)
      if (refs.reference.current instanceof HTMLElement) refs.reference.current.focus()
      return
    }
    if (event.key === 'Tab') {
      setOpen(false)
      return
    }
    if (event.metaKey || event.ctrlKey || event.altKey) return
    const query = typeahead(event.key)
    if (!query) return
    const match = options.findIndex(
      (option) => !option.disabled && option.label.toLowerCase().startsWith(query),
    )
    if (match >= 0) setActive(match)
  }

  useEffect(() => {
    if (!open) return
    const onPointerDown = (event: PointerEvent) => {
      const target = event.target
      if (!(target instanceof Node)) return
      const reference = refs.reference.current
      if (reference instanceof Node && reference.contains(target)) return
      if (listRef.current?.contains(target)) return
      setOpen(false)
    }
    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key !== 'Escape' || event.defaultPrevented) return
      event.preventDefault()
      event.stopPropagation()
      setOpen(false)
      if (refs.reference.current instanceof HTMLElement) refs.reference.current.focus()
    }
    document.addEventListener('pointerdown', onPointerDown)
    document.addEventListener('keydown', onKeyDown, true)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown, true)
    }
  }, [open, refs.reference])

  useEffect(() => {
    const option = listRef.current?.querySelector<HTMLElement>('[data-active="true"]')
    option?.scrollIntoView?.({ block: 'nearest' })
  }, [active, open])

  const activeOption = options[active]

  return (
    <div className={cn('relative', className)} data-slot="select">
      {name ? <input type="hidden" name={name} value={selected ?? ''} /> : null}
      <button
        type="button"
        ref={refs.setReference}
        id={field?.fieldId}
        className={cn(controlClass, 'flex h-9 items-center justify-between gap-2 px-3 text-left')}
        disabled={disabled}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={open ? listboxId : undefined}
        aria-labelledby={field ? `${field.labelId} ${valueId}` : undefined}
        aria-invalid={field?.invalid || undefined}
        aria-required={field?.required || undefined}
        aria-describedby={describedByIds(field)}
        onClick={() => setOpen((current) => !current)}
        onKeyDown={(event) => {
          if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
            event.preventDefault()
            setOpen(true)
          }
        }}
      >
        <span id={valueId} className={cn(!selectedOption && 'text-ink-subtle')}>
          {label}
        </span>
        <ChevronDownIcon className="text-ink-muted" />
      </button>
      {open ? (
        <div
          ref={(node) => {
            refs.setFloating(node)
            listRef.current = node
          }}
          id={listboxId}
          role="listbox"
          tabIndex={0}
          aria-labelledby={field ? field.labelId : valueId}
          aria-activedescendant={activeOption ? `${listboxId}-${activeOption.value}` : undefined}
          style={floatingStyles}
          className="meridian-enter z-50 max-h-60 min-w-48 overflow-auto rounded-md border border-line bg-surface-raised p-1 shadow-md outline-none"
          onKeyDown={onListKeyDown}
        >
          {options.length === 0 ? (
            <div className="px-2 py-1.5 text-sm text-ink-muted">No options</div>
          ) : (
            options.map((option, index) => (
              <div
                key={option.value}
                id={`${listboxId}-${option.value}`}
                role="option"
                aria-selected={option.value === selected}
                aria-disabled={option.disabled || undefined}
                data-active={index === active ? 'true' : undefined}
                className={cn(
                  'cursor-pointer rounded-sm px-2 py-1.5 text-sm text-ink',
                  index === active && 'bg-surface-sunken',
                  option.disabled && 'pointer-events-none opacity-50',
                )}
                onMouseEnter={() => {
                  if (!option.disabled) setActive(index)
                }}
                onMouseDown={(event) => event.preventDefault()}
                onClick={() => commit(index)}
              >
                {option.label}
              </div>
            ))
          )}
        </div>
      ) : null}
    </div>
  )
}
