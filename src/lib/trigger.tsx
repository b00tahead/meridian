import { cloneElement, isValidElement, type KeyboardEvent, type MouseEvent, type ReactNode, type Ref } from 'react'
import { mergeRefs } from './merge-refs'

type TriggerProps = {
  onClick?: (event: MouseEvent<HTMLElement>) => void
  onKeyDown?: (event: KeyboardEvent<HTMLElement>) => void
  ref?: Ref<HTMLElement>
}

export function composeTrigger(children: ReactNode, props: TriggerProps & Record<string, unknown>) {
  if (!isValidElement<TriggerProps>(children)) {
    throw new Error('Trigger expects a single React element, such as Button')
  }

  return cloneElement(children, {
    ...props,
    ref: mergeRefs(children.props.ref, props.ref),
    onClick: (event: MouseEvent<HTMLElement>) => {
      children.props.onClick?.(event)
      if (!event.defaultPrevented) props.onClick?.(event)
    },
    onKeyDown: (event: KeyboardEvent<HTMLElement>) => {
      children.props.onKeyDown?.(event)
      if (!event.defaultPrevented) props.onKeyDown?.(event)
    },
  })
}
