import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
  base: '/agenda-tech-ceara/',
  server: {
    fs: {
      // Allow serving files from one level up to access database.json
      allow: ['..']
    }
  }
})
