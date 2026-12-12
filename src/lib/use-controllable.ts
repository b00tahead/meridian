import { useCallback, useRef, useState } from 'react'

type Options<T> = {
  value?: T
  defaultValue: T
  onChange?: (value: T) => void
}

export function useControllableState<T>({ value, defaultValue, onChange }: Options<T>) {
  const [internal, setInternal] = useState(defaultValue)
  const current = value !== undefined ? value : internal
  const valueRef = useRef(value)
  const onChangeRef = useRef(onChange)
  valueRef.current = value
  onChangeRef.current = onChange

  const set = useCallback((next: T) => {
    if (valueRef.current === undefined) setInternal(next)
    onChangeRef.current?.(next)
  }, [])

  return [current, set] as const
}
