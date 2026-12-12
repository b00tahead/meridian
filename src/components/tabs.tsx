import { createContext, useContext, useId, type KeyboardEvent, type ReactNode } from 'react'
import { cn } from '../lib/cn'
import { focusRing } from '../lib/styles'
import { useControllableState } from '../lib/use-controllable'

type TabsContextValue = {
  value: string
  setValue: (value: string) => void
  baseId: string
  orientation: 'horizontal' | 'vertical'
}

const TabsContext = createContext<TabsContextValue | null>(null)

function useTabs() {
  const context = useContext(TabsContext)
  if (!context) throw new Error('Tabs components must be used inside Tabs')
  return context
}

export function Tabs({
  value,
  defaultValue,
  onValueChange,
  orientation = 'horizontal',
  children,
  className,
}: {
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  orientation?: 'horizontal' | 'vertical'
  children: ReactNode
  className?: string
}) {
  const baseId = useId()
  const [current, setCurrent] = useControllableState({
    value,
    defaultValue: defaultValue ?? '',
    onChange: onValueChange,
  })

  return (
    <TabsContext.Provider value={{ value: current, setValue: setCurrent, baseId, orientation }}>
      <div
        className={cn(orientation === 'vertical' && 'flex gap-6', className)}
        data-slot="tabs"
        data-orientation={orientation}
      >
        {children}
      </div>
    </TabsContext.Provider>
  )
}

export function TabList({ label, children, className }: { label: string; children: ReactNode; className?: string }) {
  const { orientation } = useTabs()

  return (
    <div
      role="tablist"
      aria-label={label}
      aria-orientation={orientation}
      className={cn(
        orientation === 'horizontal' ? 'flex gap-1 border-b border-line' : 'flex flex-col gap-1',
        className,
      )}
    >
      {children}
    </div>
  )
}

export function Tab({
  value,
  children,
  disabled = false,
}: {
  value: string
  children: ReactNode
  disabled?: boolean
}) {
  const tabs = useTabs()
  const selected = tabs.value === value

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    const horizontal = tabs.orientation === 'horizontal'
    const nextKey = horizontal ? 'ArrowRight' : 'ArrowDown'
    const previousKey = horizontal ? 'ArrowLeft' : 'ArrowUp'
    if (!['Home', 'End', nextKey, previousKey].includes(event.key)) return

    const list = event.currentTarget.parentElement
    if (!list) return
    const items = Array.from(list.querySelectorAll<HTMLButtonElement>('[role="tab"]:not([disabled])'))
    const index = items.indexOf(event.currentTarget)
    if (index < 0) return

    let next = index
    if (event.key === 'Home') next = 0
    else if (event.key === 'End') next = items.length - 1
    else if (event.key === nextKey) next = (index + 1) % items.length
    else next = (index - 1 + items.length) % items.length

    event.preventDefault()
    const target = items[next]
    target?.focus()
    target?.click()
  }

  return (
    <button
      type="button"
      role="tab"
      id={`${tabs.baseId}-tab-${value}`}
      aria-controls={`${tabs.baseId}-panel-${value}`}
      aria-selected={selected}
      tabIndex={selected ? 0 : -1}
      disabled={disabled}
      data-slot="tab"
      className={cn(
        'cursor-pointer px-3 py-2 text-sm font-medium text-ink-muted',
        'disabled:cursor-not-allowed disabled:opacity-50',
        focusRing,
        tabs.orientation === 'horizontal'
          ? '-mb-px border-b-2 border-transparent'
          : 'rounded-md text-left',
        selected && 'border-accent text-ink',
        tabs.orientation === 'vertical' && selected && 'bg-surface-sunken',
      )}
      onClick={() => tabs.setValue(value)}
      onKeyDown={onKeyDown}
    >
      {children}
    </button>
  )
}

export function TabPanel({ value, children, className }: { value: string; children: ReactNode; className?: string }) {
  const tabs = useTabs()
  const selected = tabs.value === value

  return (
    <div
      role="tabpanel"
      id={`${tabs.baseId}-panel-${value}`}
      aria-labelledby={`${tabs.baseId}-tab-${value}`}
      hidden={!selected}
      tabIndex={0}
      className={cn('pt-4 outline-none', className)}
      data-slot="tab-panel"
    >
      {children}
    </div>
  )
}
