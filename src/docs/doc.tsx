import type { ReactNode } from 'react'
import { cn } from '../lib/cn'

export function DocPage({
  eyebrow,
  title,
  lede,
  children,
}: {
  eyebrow: string
  title: string
  lede: string
  children: ReactNode
}) {
  return (
    <article className="mx-auto max-w-3xl px-8 py-12">
      <p className="font-mono text-xs tracking-[0.16em] text-accent uppercase">{eyebrow}</p>
      <h1 className="mt-3 text-4xl font-semibold tracking-tight text-ink">{title}</h1>
      <p className="mt-4 max-w-2xl text-base leading-7 text-ink-muted">{lede}</p>
      <div className="mt-10 grid gap-10">{children}</div>
    </article>
  )
}

export function DocSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="grid gap-3">
      <h2 className="text-lg font-semibold text-ink">{title}</h2>
      <div className="grid gap-3 text-sm leading-6 text-ink-muted">{children}</div>
    </section>
  )
}

export function Swatch({ name, token, className }: { name: string; token: string; className: string }) {
  return (
    <div className="overflow-hidden rounded-lg border border-line bg-surface-raised">
      <div className={cn('h-16', className)} />
      <div className="px-3 py-2">
        <p className="text-sm font-medium text-ink">{name}</p>
        <p className="font-mono text-xs text-ink-muted">{token}</p>
      </div>
    </div>
  )
}
