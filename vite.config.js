import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    host: '127.0.0.1', // ❗ IPv6 (::1) disable
    port: 5173,        // ❗ safe port
    strictPort: true
  }
})
