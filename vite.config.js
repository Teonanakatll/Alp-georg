import { defineConfig } from 'vite'
import { resolve } from 'path'
import ssinc from 'vite-plugin-ssinc'

export default defineConfig({
  resolve: {
    alias: {
      '@': resolve(__dirname, 'src'),   // теперь @ = путь к папке src
    }
  },

  build: {
    rollupOptions: {
      input: {                          // ← самое важное
        main: resolve(__dirname, 'index.html'),
        works: resolve(__dirname, 'src/pages/works.html'),
        work : resolve(__dirname, 'src/pages/work.html'),
        feedback: resolve(__dirname, 'src/pages/feedback.html'),
      }
    }
  },

  server: {
    open: '/index.html',                // при запуске dev-сервера браузер откроет эту страницу
  },
  plugins: [
    ssinc({
      includeExtensions: ['html', 'shtml'], // какие файлы обрабатывать
      // mode: 'serve' или 'build' или undefined (оба)
    })
  ]
})