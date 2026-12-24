import { fileURLToPath, URL } from 'node:url'

import { defineConfig, type Connect } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'
import { casePaths } from './src/data/projects'
import { gamesAreTheNewBooks } from './src/data/blog'

const pagePaths = [...Object.values(casePaths), gamesAreTheNewBooks.path]

// Dev uses the Vue entry point. Preview serves the corresponding static file.
// Do not fall back to the homepage for missing resources or unknown paths.
function portfolioPages(preview: boolean): Connect.NextHandleFunction {
  return (req, _res, next) => {
    const url = req.url ?? '/'
    const pathname = url.split('?')[0]
    const path = pagePaths.find(
      (dir) => pathname === dir || pathname === dir.slice(0, -1) || pathname === dir + 'index.html',
    )
    if (path) {
      req.url = (preview ? path : '/') + 'index.html' + url.slice(pathname.length)
    }
    next()
  }
}

// https://vite.dev/config/
export default defineConfig(({ isSsrBuild }) => ({
  appType: 'mpa',
  build: { copyPublicDir: !isSsrBuild },
  plugins: [
    {
      name: 'portfolio-pages',
      configureServer(server) {
        server.middlewares.use(portfolioPages(false))
      },
      configurePreviewServer(server) {
        server.middlewares.use(portfolioPages(true))
      },
    },
    vue(),
    vueDevTools(),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
}))
