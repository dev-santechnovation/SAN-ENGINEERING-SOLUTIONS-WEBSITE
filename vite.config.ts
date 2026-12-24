import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    host: true, // also open on the network IP, not only localhost
    proxy: { '/api': 'http://127.0.0.1:3001' },
  },
  preview: { host: true },
})
