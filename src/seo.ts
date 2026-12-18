import { profile } from './data/profile'
import type { pages } from './router'
import { structuredData } from './structuredData'

const origin = 'https://librory.org'
export const jsonLdId = 'portfolio-jsonld'

export function pageHead(page: (typeof pages)[number]) {
  const canonical = new URL(page.path, origin).href
  return {
    title: page.title,
    canonical,
    // Keep the JSON valid in a raw HTML script, even if a title contains </script>.
    jsonLd: JSON.stringify(structuredData(page, canonical)).replaceAll('<', '\\u003c'),
    meta: [
      { name: 'author', content: profile.name },
      { name: 'description', content: page.description },
      { property: 'og:type', content: page.path === '/' ? 'website' : 'article' },
      { property: 'og:site_name', content: profile.brand },
      { property: 'og:title', content: page.title },
      { property: 'og:description', content: page.description },
      { property: 'og:url', content: canonical },
      { property: 'og:image', content: new URL(page.image, origin).href },
      { property: 'og:image:alt', content: page.imageAlt },
    ],
  }
}

export function updateHead(head: ReturnType<typeof pageHead>) {
  document.title = head.title
  const canonical =
    document.querySelector<HTMLLinkElement>('link[rel="canonical"]') ??
    document.head.appendChild(document.createElement('link'))
  canonical.rel = 'canonical'
  canonical.href = head.canonical

  let schema = document.getElementById(jsonLdId)
  if (!schema) {
    const script = document.createElement('script')
    script.id = jsonLdId
    script.type = 'application/ld+json'
    schema = document.head.appendChild(script)
  }
  if (schema.textContent !== head.jsonLd) schema.textContent = head.jsonLd

  for (const tag of head.meta) {
    const attr = tag.name ? 'name' : 'property'
    const key = tag.name ?? tag.property
    const meta =
      document.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`) ??
      document.head.appendChild(document.createElement('meta'))
    meta.setAttribute(attr, key)
    meta.content = tag.content
  }
}
