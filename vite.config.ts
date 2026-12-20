import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { fileURLToPath, URL } from 'node:url'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  server: {
    host: true,      // bind 0.0.0.0 so "Go Live" / port forwarding can reach it
    port: 5173,
    strictPort: true,
  },
  preview: {
    host: true,      // bind 0.0.0.0 for preview/forwarding
    port: 4173,
    strictPort: true,
  },
})
