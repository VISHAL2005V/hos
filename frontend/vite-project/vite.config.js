import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  base: './',       // ensures paths work on Vercel
  build: {
    outDir: 'dist', // default, just to be explicit
  },
})
