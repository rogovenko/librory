import '@fontsource-variable/inter'
import './assets/main.css'

import { createApp, createSSRApp } from 'vue'
import { createWebHistory } from 'vue-router'
import App from './App.vue'
import { createPortfolioRouter, pages } from './router'
import { pageHead, updateHead } from './seo'
import { reveal } from './directives/reveal'

const app = import.meta.env.PROD ? createSSRApp(App) : createApp(App)
const router = createPortfolioRouter(createWebHistory(import.meta.env.BASE_URL))
router.afterEach((to) => {
  const match = to.matched[0]
  const page = pages.find((page) => page.path === (match?.aliasOf ?? match)?.path)
  if (page) updateHead(pageHead(page))
})

app.use(router)
app.directive('reveal', reveal)

router.isReady().then(() => app.mount('#app'))
