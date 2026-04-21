import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  base: '/garden2/', // 必须添加这一行，注意两边都有斜杠，名字和仓库名一致
  plugins: [react()],
})
