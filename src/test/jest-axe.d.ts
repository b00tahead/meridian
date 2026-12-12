declare module 'jest-axe' {
  export function axe(element: Element, options?: unknown): Promise<unknown>
  export const toHaveNoViolations: {
    toHaveNoViolations: (
      this: unknown,
      results: unknown,
    ) => { pass: boolean; message: () => string }
  }
}
