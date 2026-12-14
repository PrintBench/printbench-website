import { defineConfig } from 'astro/config'

export default defineConfig({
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
