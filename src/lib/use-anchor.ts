import { autoUpdate, flip, offset, shift, useFloating } from '@floating-ui/react-dom'

export function useAnchor(open: boolean) {
  return useFloating({
    open,
    strategy: 'fixed',
    placement: 'bottom-start',
    middleware: [offset(6), flip(), shift({ padding: 8 })],
    whileElementsMounted: autoUpdate,
  })
}
