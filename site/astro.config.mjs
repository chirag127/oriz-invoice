// @ts-check
import { defineConfig } from 'astro/config'
import react from '@astrojs/react'
import sitemap from '@astrojs/sitemap'
import tailwindcss from '@tailwindcss/vite'
import { AstroPWAIntegration as AstroPwa } from '@vite-pwa/astro'

export default defineConfig({
  site: 'https://invoice.oriz.in',
  output: 'static',
  integrations: [
    react(),
    sitemap(),
    AstroPwa({
      registerType: 'autoUpdate',
      injectRegister: 'script-defer',
      manifest: {
        id: '/',
        name: 'oriz Invoice',
        short_name: 'Invoice',
        description: 'Free GST-aware invoice generator — line items, auto totals + tax, any currency, your logo, print to PDF. 100% in your browser.',
        start_url: '/',
        scope: '/',
        display: 'standalone',
        orientation: 'any',
        categories: ['business'],
        lang: 'en',
        dir: 'ltr',
        background_color: '#ffffff',
        theme_color: '#ffffff',
        icons: [
          { src: '/icons/icon-192.png', type: 'image/png', sizes: '192x192', purpose: 'any' },
          { src: '/icons/icon-256.png', type: 'image/png', sizes: '256x256', purpose: 'any' },
          { src: '/icons/icon-384.png', type: 'image/png', sizes: '384x384', purpose: 'any' },
          { src: '/icons/icon-512.png', type: 'image/png', sizes: '512x512', purpose: 'any' },
          { src: '/icons/maskable-512.png', type: 'image/png', sizes: '512x512', purpose: 'maskable' },
          { src: '/favicon.svg', type: 'image/svg+xml', sizes: 'any' },
        ],
        screenshots: [
          {
            src: '/screenshots/desktop.png',
            type: 'image/png',
            sizes: '1280x800',
            form_factor: 'wide',
            label: 'oriz Invoice studio on desktop',
          },
          {
            src: '/screenshots/mobile.png',
            type: 'image/png',
            sizes: '390x844',
            label: 'oriz Invoice on mobile',
          },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,svg,png,ico,webmanifest,woff,woff2}'],
        navigateFallbackDenylist: [/^\/\.well-known\//],
        runtimeCaching: [
          {
            // AI generation (g4f / pollinations) — always try network first,
            // fall back to cache so the app shell stays usable offline.
            urlPattern: /^https:\/\/[^/]*(?:pollinations\.ai|g4f|gpt4free)/,
            handler: 'NetworkFirst',
            options: {
              cacheName: 'invoice-ai',
              networkTimeoutSeconds: 10,
              expiration: { maxEntries: 32, maxAgeSeconds: 60 * 60 * 24 },
            },
          },
        ],
      },
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
    // Inline PostCSS config stops Vite from loading a parent repo's postcss.config.
    css: { postcss: { plugins: [] } },
  },
})
