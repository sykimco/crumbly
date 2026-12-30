import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api/auth': 'http://127.0.0.1:8080',
      '/oauth2/authorization': 'http://127.0.0.1:8080',
      '/login/oauth2/code': 'http://127.0.0.1:8080',
    },
  },
})
