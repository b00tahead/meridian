import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
  type RefObject,
} from 'react'
import { cn } from '../lib/cn'
import { composeTrigger } from '../lib/trigger'
import { useAnchor } from '../lib/use-anchor'
import { useTypeahead } from '../lib/use-typeahead'

type CloseOptions = { restoreFocus?: boolean }

type MenuContextValue = {
  open: boolean
  setOpen: (open: boolean) => void
  close: (options?: CloseOptions) => void
  menuId: string
  triggerRef: RefObject<HTMLElement | null>
  contentRef: RefObject<HTMLDivElement | null>
}

const MenuContext = createContext<MenuContextValue | null>(null)

function useMenu() {
  const context = useContext(MenuContext)
  if (!context) throw new Error('Menu components must be used inside Menu')
  return context
}

function enabledItems(root: HTMLElement) {
  return Array.from(root.querySelectorAll<HTMLElement>('[role="menuitem"]')).filter(
    (item) => item.getAttribute('aria-disabled') !== 'true',
  )
}

export function Menu({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false)
  const menuId = useId()
  const triggerRef = useRef<HTMLElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)

  const close = useCallback((options?: CloseOptions) => {
    setOpen(false)
    if (options?.restoreFocus !== false) triggerRef.current?.focus()
  }, [])

  const value = useMemo(
    () => ({ open, setOpen, close, menuId, triggerRef, contentRef }),
    [open, close, menuId],
  )

  return (
    <MenuContext.Provider value={value}>
      <div className="relative inline-flex" data-slot="menu">
        {children}
      </div>
    </MenuContext.Provider>
  )
}

export function MenuTrigger({ children }: { children: ReactNode }) {
  const menu = useMenu()

  return composeTrigger(children, {
    'aria-haspopup': 'menu',
    'aria-expanded': menu.open,
    'aria-controls': menu.open ? menu.menuId : undefined,
    ref: menu.triggerRef,
    onClick: () => menu.setOpen(!menu.open),
    onKeyDown: (event) => {
      if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
        event.preventDefault()
        menu.setOpen(true)
      }
    },
  })
}

export function MenuContent({ children, className }: { children: ReactNode; className?: string }) {
  const menu = useMenu()
  const { refs, floatingStyles } = useAnchor(menu.open)
  const typeahead = useTypeahead()

  useEffect(() => {
    if (!menu.open) return
    const items = menu.contentRef.current ? enabledItems(menu.contentRef.current) : []
    items[0]?.focus()
  }, [menu.open, menu.contentRef])

  useEffect(() => {
    if (!menu.open) return
    const onPointerDown = (event: PointerEvent) => {
      const target = event.target
      if (!(target instanceof Node)) return
      if (menu.triggerRef.current?.contains(target)) return
      if (menu.contentRef.current?.contains(target)) return
      menu.close()
    }
    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key !== 'Escape') return
      event.preventDefault()
      event.stopPropagation()
      menu.close()
    }
    document.addEventListener('pointerdown', onPointerDown)
    document.addEventListener('keydown', onKeyDown, true)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown, true)
    }
  }, [menu])

  if (!menu.open) return null

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const items = enabledItems(event.currentTarget)
    const current =
      document.activeElement instanceof HTMLElement ? items.indexOf(document.activeElement) : -1

    if (event.key === 'ArrowDown' || event.key === 'ArrowUp' || event.key === 'Home' || event.key === 'End') {
      event.preventDefault()
      let next = current
      if (event.key === 'Home') next = 0
      else if (event.key === 'End') next = items.length - 1
      else if (event.key === 'ArrowDown') next = current < 0 ? 0 : (current + 1) % items.length
      else next = current <= 0 ? items.length - 1 : current - 1
      items[next]?.focus()
      return
    }

    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      if (document.activeElement instanceof HTMLElement) document.activeElement.click()
      return
    }

    if (event.key === 'Tab') {
      menu.close({ restoreFocus: false })
      return
    }

    if (event.metaKey || event.ctrlKey || event.altKey) return
    const query = typeahead(event.key)
    if (!query) return
    const match = items.find((item) => (item.textContent ?? '').trim().toLowerCase().startsWith(query))
    match?.focus()
  }

  return (
    <div
      ref={(node) => {
        refs.setFloating(node)
        menu.contentRef.current = node
      }}
      id={menu.menuId}
      role="menu"
      aria-labelledby={undefined}
      style={floatingStyles}
      className={cn(
        'meridian-enter z-50 min-w-44 rounded-md border border-line bg-surface-raised p-1 font-sans shadow-md outline-none',
        className,
      )}
      onKeyDown={onKeyDown}
    >
      {children}
    </div>
  )
}

export function MenuItem({
  children,
  disabled = false,
  variant = 'default',
  onSelect,
}: {
  children: ReactNode
  disabled?: boolean
  variant?: 'default' | 'danger'
  onSelect?: () => void
}) {
  const menu = useMenu()

  return (
    <button
      type="button"
      role="menuitem"
      tabIndex={-1}
      aria-disabled={disabled || undefined}
      data-slot="menu-item"
      className={cn(
        'flex w-full cursor-pointer rounded-sm px-2 py-1.5 text-left text-sm text-ink',
        'focus:bg-surface-sunken focus:outline-none',
        variant === 'danger' && 'text-danger',
        disabled && 'pointer-events-none opacity-50',
      )}
      onClick={() => {
        if (disabled) return
        onSelect?.()
        menu.close()
      }}
    >
      {children}
    </button>
  )
}

export function MenuSeparator() {
  return <div role="separator" className="my-1 h-px bg-line" />
}
