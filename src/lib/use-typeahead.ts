import { useEffect, useRef } from 'react'

/** Accumulates printable keys so menus and listboxes can jump to a matching label. */
export function useTypeahead() {
  const buffer = useRef('')
  const timer = useRef(0)

  useEffect(() => () => window.clearTimeout(timer.current), [])

  return (key: string) => {
    if (key.length !== 1) return null
    buffer.current = (buffer.current + key).toLowerCase()
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => {
      buffer.current = ''
    }, 500)
    return buffer.current
  }
}
