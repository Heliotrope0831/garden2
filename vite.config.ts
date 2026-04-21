import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  base: '/garden2/', // 关键：必须添加这一行，且名字与仓库名 garden2 一致
  plugins: [react()],
  resolve: {
    alias: {
      '@': '/src',
    },
  },
})
