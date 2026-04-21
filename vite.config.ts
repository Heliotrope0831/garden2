import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.js.dev/config/
export default defineConfig({
  base: '/garden2/', // 必须精准包含这两边的斜杠
  plugins: [react()],
})
