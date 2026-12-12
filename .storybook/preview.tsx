import type { Decorator, Preview } from '@storybook/react-vite'
import { useEffect } from 'react'
import '@fontsource/ibm-plex-mono/400.css'
import '@fontsource/ibm-plex-sans/400.css'
import '@fontsource/ibm-plex-sans/500.css'
import '@fontsource/ibm-plex-sans/600.css'
import '../src/styles/theme.css'
import './preview.css'

const withTheme: Decorator = (Story, context) => {
  const theme = context.globals.theme === 'dark' ? 'dark' : 'light'
  const isolated = context.parameters.themeMode === 'provider'

  useEffect(() => {
    if (isolated) return
    document.documentElement.dataset.theme = theme
    document.documentElement.style.colorScheme = theme
  }, [isolated, theme])

  const fullscreen = context.parameters.layout === 'fullscreen'

  return (
    <div className={fullscreen ? 'font-sans text-ink' : 'p-6 font-sans text-ink'}>
      <Story />
    </div>
  )
}

const preview: Preview = {
  decorators: [withTheme],
  initialGlobals: {
    theme: 'light',
  },
  globalTypes: {
    theme: {
      description: 'Color theme',
      toolbar: {
        title: 'Theme',
        icon: 'circlehollow',
        items: [
          { value: 'light', title: 'Light' },
          { value: 'dark', title: 'Dark' },
        ],
      },
    },
  },
  parameters: {
    layout: 'centered',
    backgrounds: { disable: true },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    a11y: {
      test: 'todo',
    },
    options: {
      storySort: {
        order: ['Introduction', 'Foundations', 'Primitives', 'Components', 'Patterns'],
      },
    },
  },
}

export default preview
