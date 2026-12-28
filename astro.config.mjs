import sitemap from '@astrojs/sitemap'
import { defineConfig } from 'astro/config'

export default defineConfig({
  // Absolute URLs (canonical links, the sitemap and the news RSS feed) are built from this.
  site: 'https://printbench.app',
  output: 'static',
  integrations: [sitemap()],
  build: {
    inlineStylesheets: 'auto',
  },
  vite: {
    server: {
      host: true,
    },
  },
})
