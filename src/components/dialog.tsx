import {
  createContext,
  useContext,
  useEffect,
  useId,
  useRef,
  useState,
  type ReactNode,
  type RefObject,
} from 'react'
import { createPortal } from 'react-dom'
import { cn } from '../lib/cn'
import { useFocusTrap } from '../lib/focus'
import { composeTrigger } from '../lib/trigger'
import { useControllableState } from '../lib/use-controllable'

type DialogContextValue = {
  open: boolean
  setOpen: (open: boolean) => void
  titleId: string
  descriptionId: string
  described: boolean
  setDescribed: (described: boolean) => void
  triggerRef: RefObject<HTMLElement | null>
}

const DialogContext = createContext<DialogContextValue | null>(null)

function useDialog() {
  const context = useContext(DialogContext)
  if (!context) throw new Error('Dialog components must be used inside Dialog')
  return context
}

export function Dialog({
  open,
  defaultOpen = false,
  onOpenChange,
  children,
}: {
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  children: ReactNode
}) {
  const [isOpen, setOpen] = useControllableState({
    value: open,
    defaultValue: defaultOpen,
    onChange: onOpenChange,
  })
  const titleId = useId()
  const descriptionId = useId()
  const triggerRef = useRef<HTMLElement>(null)
  const [described, setDescribed] = useState(false)

  return (
    <DialogContext.Provider
      value={{ open: isOpen, setOpen, titleId, descriptionId, described, setDescribed, triggerRef }}
    >
      {children}
    </DialogContext.Provider>
  )
}

export function DialogTrigger({ children }: { children: ReactNode }) {
  const dialog = useDialog()

  return composeTrigger(children, {
    'aria-haspopup': 'dialog',
    'aria-expanded': dialog.open,
    ref: dialog.triggerRef,
    onClick: () => dialog.setOpen(true),
  })
}

function useModalLock(open: boolean, panelRef: RefObject<HTMLElement | null>) {
  useEffect(() => {
    if (!open) return
    const panel = panelRef.current
    const overlay = panel?.closest('[data-slot="dialog-overlay"]')
    const hidden: HTMLElement[] = []

    for (const child of Array.from(document.body.children)) {
      if (!(child instanceof HTMLElement)) continue
      if (overlay && (child === overlay || child.contains(overlay))) continue
      if (child.getAttribute('aria-hidden') === 'true') continue
      child.setAttribute('aria-hidden', 'true')
      child.setAttribute('data-meridian-hidden', '')
      hidden.push(child)
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    return () => {
      document.body.style.overflow = previousOverflow
      for (const element of hidden) {
        if (element.getAttribute('data-meridian-hidden') !== null) {
          element.removeAttribute('aria-hidden')
          element.removeAttribute('data-meridian-hidden')
        }
      }
    }
  }, [open, panelRef])
}

export function DialogContent({ children, className }: { children: ReactNode; className?: string }) {
  const dialog = useDialog()
  const panelRef = useRef<HTMLDivElement>(null)
  useFocusTrap(panelRef, dialog.open)
  useModalLock(dialog.open, panelRef)

  useEffect(() => {
    if (!dialog.open) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape' || event.defaultPrevented) return
      event.preventDefault()
      dialog.setOpen(false)
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [dialog.open, dialog.setOpen])

  if (!dialog.open || typeof document === 'undefined') return null

  return createPortal(
    <div data-slot="dialog-overlay" className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-overlay" onClick={() => dialog.setOpen(false)} />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={dialog.titleId}
        aria-describedby={dialog.described ? dialog.descriptionId : undefined}
        tabIndex={-1}
        data-slot="dialog"
        className={cn(
          'meridian-enter relative z-10 w-full max-w-md rounded-xl border border-line bg-surface-raised p-6 font-sans text-ink shadow-lg outline-none',
          className,
        )}
      >
        {children}
      </div>
    </div>,
    document.body,
  )
}

export function DialogTitle({ children, className }: { children: ReactNode; className?: string }) {
  const dialog = useDialog()
  return (
    <h2 id={dialog.titleId} className={cn('text-lg font-semibold tracking-tight text-ink', className)}>
      {children}
    </h2>
  )
}

export function DialogDescription({ children, className }: { children: ReactNode; className?: string }) {
  const dialog = useDialog()

  useEffect(() => {
    dialog.setDescribed(true)
    return () => dialog.setDescribed(false)
  }, [dialog.setDescribed])

  return (
    <p id={dialog.descriptionId} className={cn('mt-2 text-sm text-ink-muted', className)}>
      {children}
    </p>
  )
}

export function DialogClose({ children }: { children: ReactNode }) {
  const dialog = useDialog()
  return composeTrigger(children, {
    onClick: () => dialog.setOpen(false),
  })
}
