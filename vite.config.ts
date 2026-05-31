import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base: '/' is correct for a user site (swagsarthak.github.io).
// If you deploy to a project repo instead, set base to '/<repo-name>/'.
export default defineConfig({
  plugins: [react()],
  base: '/',
})
