import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',          // simulated browser for component tests
    exclude: ['node_modules', 'cypress/**'],
  },
})
