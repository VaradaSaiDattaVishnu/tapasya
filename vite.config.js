import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
// In production the app is served from https://<user>.github.io/tapasya/
export default defineConfig(({ mode }) => ({
  base: mode === 'production' ? '/tapasya/' : '/',
  plugins: [react()],
  server: {
    port: 3001
  }
}))
