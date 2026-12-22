import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  // Use the repo subpath when building on GitHub Actions for Pages.
  base: process.env.GITHUB_ACTIONS ? '/BabStore/' : '/',
  plugins: [
    react(),
    tailwindcss(),
  ],
})