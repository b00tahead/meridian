import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react'
import { CloseIcon } from '../icons'
import { cn } from '../lib/cn'
import { focusRing } from '../lib/styles'

type ToastVariant = 'info' | 'success' | 'warning' | 'danger'

type ToastInput = {
  title: string
  description?: string
  variant?: ToastVariant
  duration?: number
}

type ToastRecord = ToastInput & { id: string; variant: ToastVariant; duration: number }

type ToastContextValue = {
  toast: (input: ToastInput) => void
  dismiss: (id: string) => void
}

const ToastContext = createContext<ToastContextValue | null>(null)
let toastCount = 0

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<ToastRecord[]>([])

  const dismiss = (id: string) => {
    setToasts((current) => current.filter((toast) => toast.id !== id))
  }

  const toast = (input: ToastInput) => {
    const next: ToastRecord = {
      ...input,
      id: `toast-${toastCount++}`,
      variant: input.variant ?? 'info',
      duration: input.duration ?? 5000,
    }
    setToasts((current) => [...current, next].slice(-4))
  }

  const value = useMemo(() => ({ toast, dismiss }), [])

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div className="pointer-events-none fixed right-4 bottom-4 z-50 flex w-80 max-w-[calc(100vw-2rem)] flex-col gap-2">
        {toasts.map((item) => (
          <ToastCard key={item.id} toast={item} onDismiss={dismiss} />
        ))}
      </div>
    </ToastContext.Provider>
  )
}

function ToastCard({ toast, onDismiss }: { toast: ToastRecord; onDismiss: (id: string) => void }) {
  const remaining = useRef(toast.duration)
  const started = useRef(0)
  const timer = useRef(0)

  const clear = () => window.clearTimeout(timer.current)

  const start = () => {
    if (remaining.current === Infinity) return
    clear()
    started.current = Date.now()
    timer.current = window.setTimeout(() => onDismiss(toast.id), remaining.current)
  }

  const pause = () => {
    if (remaining.current === Infinity) return
    clear()
    remaining.current -= Date.now() - started.current
  }

  useEffect(() => {
    start()
    return clear
  }, [])

  return (
    <div
      role={toast.variant === 'danger' ? 'alert' : 'status'}
      className={cn(
        'pointer-events-auto rounded-md border border-line bg-surface-raised p-3 text-ink shadow-md',
        toast.variant === 'danger' && 'bg-danger-subtle',
        toast.variant === 'success' && 'bg-success-subtle',
        toast.variant === 'warning' && 'bg-warning-subtle',
      )}
      onMouseEnter={pause}
      onMouseLeave={start}
      onFocus={pause}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) start()
      }}
    >
      <div className="flex items-start gap-3">
        <div className="min-w-0 flex-1">
          <p className="text-sm font-medium">{toast.title}</p>
          {toast.description ? <p className="mt-1 text-sm text-ink-muted">{toast.description}</p> : null}
        </div>
        <button
          type="button"
          className={cn('rounded-sm text-ink-muted hover:text-ink', focusRing)}
          aria-label="Dismiss"
          onClick={() => onDismiss(toast.id)}
        >
          <CloseIcon />
        </button>
      </div>
    </div>
  )
}

export function useToast() {
  const context = useContext(ToastContext)
  if (!context) throw new Error('useToast must be used inside ToastProvider')
  return context
}
