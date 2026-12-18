import { createSSRApp, h } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { createMemoryHistory } from 'vue-router'
import App from './App.vue'
import { reveal } from './directives/reveal'
import { createPortfolioRouter, pages } from './router'
import { jsonLdId, pageHead } from './seo'

export async function renderPages() {
  return Promise.all(
    pages.map(async (page) => {
      const router = createPortfolioRouter(createMemoryHistory())
      const app = createSSRApp(App)
      app.use(router)
      app.directive('reveal', reveal)
      await router.push(page.path)
      await router.isReady()

      const { title, canonical, meta, jsonLd } = pageHead(page)
      const tags = [
        h('title', title),
        h('link', { rel: 'canonical', href: canonical }),
        ...meta.map((tag) => h('meta', tag)),
        h('script', { id: jsonLdId, type: 'application/ld+json', innerHTML: jsonLd }),
      ]
      return {
        path: page.path,
        canonical,
        head: (await Promise.all(tags.map((tag) => renderToString(tag)))).join('\n    '),
        body: await renderToString(app),
      }
    }),
  )
}
