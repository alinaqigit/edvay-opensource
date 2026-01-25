import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  // Set correct base path for production deployments (e.g., GitHub Pages)
  // Configure via env: VITE_BASE_PATH="/your-subpath/"; defaults to '/'
  base: process.env.VITE_BASE_PATH || '/',
  plugins: [react()],
})
