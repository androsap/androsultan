import { defineConfig } from 'vite'
import { createApi } from './server/api.js'

export default defineConfig({
  plugins: [
    {
      name: 'contact-api',
      configureServer(server) {
        server.middlewares.use(createApi())
      },
    },
  ],
})
