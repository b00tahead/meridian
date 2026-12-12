import { cva, type VariantProps } from 'class-variance-authority'
import type { ComponentProps } from 'react'
import { SpinnerIcon } from '../icons'
import { cn } from '../lib/cn'
import { focusRing } from '../lib/styles'

const buttonVariants = cva(
  [
    'inline-flex shrink-0 items-center justify-center gap-2 rounded-md font-medium whitespace-nowrap',
    'transition-[background-color,color,box-shadow] duration-fast ease-standard motion-reduce:transition-none',
    'cursor-pointer disabled:cursor-not-allowed disabled:opacity-50',
    '[&_svg]:pointer-events-none [&_svg]:shrink-0',
    focusRing,
  ].join(' '),
  {
    variants: {
      variant: {
        primary: 'bg-accent text-accent-ink hover:bg-accent-hover',
        secondary: 'border border-line bg-surface-raised text-ink hover:bg-surface-sunken',
        ghost: 'bg-transparent text-ink hover:bg-surface-sunken',
        danger: 'bg-danger text-danger-ink hover:bg-danger-hover',
      },
      size: {
        sm: 'h-8 px-2.5 text-sm',
        md: 'h-9 px-3 text-sm',
        lg: 'h-11 px-4 text-base',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'md',
    },
  },
)

const iconSize = {
  sm: 'size-8 px-0',
  md: 'size-9 px-0',
  lg: 'size-11 px-0',
} as const

export type ButtonProps = ComponentProps<'button'> &
  VariantProps<typeof buttonVariants> & {
    loading?: boolean
  }

export function Button({
  className,
  variant,
  size,
  loading = false,
  disabled,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(buttonVariants({ variant, size }), className)}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      data-slot="button"
      {...props}
    >
      {loading ? <SpinnerIcon /> : null}
      {children}
    </button>
  )
}

export type IconButtonProps = Omit<ButtonProps, 'children' | 'aria-label'> & {
  label: string
  children: ButtonProps['children']
}

export function IconButton({ label, size = 'md', className, ...props }: IconButtonProps) {
  return (
    <Button
      {...props}
      size={size}
      aria-label={label}
      className={cn(iconSize[size ?? 'md'], className)}
      data-slot="icon-button"
    />
  )
}

export { buttonVariants }
