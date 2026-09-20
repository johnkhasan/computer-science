import { defineConfig } from 'vitest/config'

// Deliberately separate from vite.config.ts: the tests need none of the PWA
// plugin. Most cover pure calculation functions; `inlineText` is the one
// exception, since it is the function that turns lesson markup into elements
// and a mistake there is invisible until it reaches the page. It is rendered
// with react-dom/server, which needs no DOM, so the node environment stays.
export default defineConfig({
  esbuild: { jsx: 'automatic' },
  test: {
    environment: 'node',
    include: ['src/**/*.test.ts', 'src/**/*.test.tsx'],
  },
})
