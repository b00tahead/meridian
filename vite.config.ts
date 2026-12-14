import tailwindcss from '@tailwindcss/vite'
import { resolve } from 'node:path'
import { defineConfig } from 'vitest/config'

const isStorybook = process.env.npm_lifecycle_event?.includes('storybook') ?? false

export default defineConfig({
  plugins: [tailwindcss()],
  build: isStorybook
    ? undefined
    : {
        lib: {
          entry: resolve(import.meta.dirname, 'src/index.ts'),
          formats: ['es'],
          fileName: 'index',
        },
        emptyOutDir: false,
        cssCodeSplit: false,
        rollupOptions: {
          external: ['react', 'react-dom', 'react/jsx-runtime'],
          output: {
            assetFileNames: 'theme.css',
          },
        },
      },
  test: {
    environment: 'jsdom',
    setupFiles: './src/test/setup.ts',
    css: false,
  },
})
