import { fileURLToPath, URL } from 'node:url'

import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  server: {
    port: 5174,
    // 第 8 章会用到：把 /api 转给本地 mock 服务，浏览器就看不到跨域
    proxy: {
      '/api': 'http://localhost:5175',
    },
  },
})
