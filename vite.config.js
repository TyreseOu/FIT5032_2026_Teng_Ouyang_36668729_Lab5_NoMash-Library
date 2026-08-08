import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    vue(),
    vueDevTools(),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    }
  }
})

module.exports = {
  publicPath: process.env.NODE_ENV === 'production'
    ? '/FIT5032_2026_Teng_Ouyang_36668729_Lab5_NoMash-Library/'
    : '/'
}