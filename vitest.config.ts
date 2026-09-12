import { defineConfig } from 'vitest/config'

// Deliberately separate from vite.config.ts: the unit tests only cover pure
// calculation functions, so they need neither the React nor the PWA plugin.
export default defineConfig({
  test: {
    environment: 'node',
    include: ['src/**/*.test.ts'],
  },
})
