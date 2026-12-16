import { defineConfig } from 'astro/config'

export default defineConfig({
  // Absolute URLs (the news RSS feed) are built from this.
  site: 'https://printbench.app',
  output: 'static',
  build: {
    inlineStylesheets: 'auto',
  },
  vite: {
    server: {
      host: true,
    },
  },
})
