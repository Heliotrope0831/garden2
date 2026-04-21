import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: '/garden2/', // 注意：前后都有斜杠，名字必须是 garden2
  plugins: [react()],
})
