import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import Markdown from 'unplugin-vue-markdown/vite'

import { highlight } from './src/lib/highlight.js'

export default defineConfig({
  plugins: [
    // Markdown 先转成 Vue SFC，再交给官方 Vue 插件处理
    Markdown({
      // 让正文里的代码围栏自动带上高亮，与互动组件用同一套配色
      markdownItSetup(md) {
        md.options.highlight = (code, lang) =>
          `<pre><code class="hljs">${highlight(code, lang || 'text')}</code></pre>`
      },
    }),
    vue({ include: [/\.vue$/, /\.md$/] }),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  define: {
    // Playground 直接引入带编译器的 Vue 构建，需要这些编译期开关
    __VUE_OPTIONS_API__: 'true',
    __VUE_PROD_DEVTOOLS__: 'false',
    __VUE_PROD_HYDRATION_MISMATCH_DETAILS__: 'false',
  },
  server: {
    // project/ 和 mock-server/ 有自己的开发服务器，别让它们触发讲义站重载
    watch: {
      ignored: ['**/project/**', '**/mock-server/**'],
    },
  },
})
