import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  // GitHub project Pages need /<repo>/; user sites and custom domains use /.
  base: process.env.VITE_BASE || '/',
  plugins: [react(), tailwindcss()],
})
