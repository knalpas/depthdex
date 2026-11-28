import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // Project Pages site: https://knalpas.github.io/depthdex/
  base: '/depthdex/',
})
