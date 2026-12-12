import type { ReactNode } from 'react'
import { InfoIcon, SuccessIcon, WarningIcon } from '../icons'
import { cn } from '../lib/cn'

const styles = {
  info: 'border-line bg-accent-subtle text-ink',
  success: 'border-line bg-success-subtle text-ink',
  warning: 'border-line bg-warning-subtle text-ink',
  danger: 'border-line bg-danger-subtle text-ink',
} as const

const icons = {
  info: InfoIcon,
  success: SuccessIcon,
  warning: WarningIcon,
  danger: WarningIcon,
}

export function Alert({
  variant = 'info',
  title,
  children,
  className,
}: {
  variant?: keyof typeof styles
  title: string
  children?: ReactNode
  className?: string
}) {
  const Icon = icons[variant]

  return (
    <div
      role={variant === 'danger' ? 'alert' : 'status'}
      data-slot="alert"
      className={cn('flex gap-3 rounded-md border px-3 py-3 text-sm', styles[variant], className)}
    >
      <Icon className={cn('mt-0.5', variant === 'danger' ? 'text-danger' : variant === 'success' ? 'text-success' : variant === 'warning' ? 'text-warning' : 'text-accent')} />
      <div>
        <p className="font-medium text-ink">{title}</p>
        {children ? <div className="mt-1 text-ink-muted">{children}</div> : null}
      </div>
    </div>
  )
}
