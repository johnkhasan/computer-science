import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { VitePWA } from 'vite-plugin-pwa'

// https://vite.dev/config/
export default defineConfig({
  base: '/',
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.svg', 'icons/apple-touch-icon.png'],
      manifest: {
        name: "CS Akademiya — Kompyuter fanlarini o'rganish",
        short_name: 'CS Akademiya',
        description:
          "Kompyuter fanlarini o'zbek va ingliz tilida noldan chuqur o'rganish uchun offlayn ishlaydigan platforma.",
        theme_color: '#3b5bdb',
        background_color: '#0f1115',
        display: 'standalone',
        orientation: 'portrait-primary',
        start_url: '/',
        scope: '/',
        icons: [
          { src: 'icons/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
          { src: 'icons/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
          { src: 'icons/icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
      workbox: {
        // woff2 covers the KaTeX math fonts, which the stat-math section needs
        // offline; browsers that read woff2 never request the woff/ttf copies.
        globPatterns: ['**/*.{js,css,html,svg,png,json,webmanifest,woff2}'],
        navigateFallback: 'index.html',
        cleanupOutdatedCaches: true,
        // The whole course must work offline, so every per-module chunk has to
        // land in the precache. Workbox silently drops any file above this
        // limit (default 2 MiB) with no build error, which would break offline
        // for that one module. The largest module chunk is already ~1.05 MB and
        // the content keeps growing, so the ceiling is raised well clear of it.
        maximumFileSizeToCacheInBytes: 8 * 1024 * 1024,
      },
      devOptions: {
        enabled: false,
      },
    }),
  ],
})
