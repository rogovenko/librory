import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { renderPages } from '../dist-ssr/entry-server.js'

const template = await readFile('dist/index.html', 'utf8')
const head = '<!--page-head-->'
const app = '<div id="app"></div>'
if (!template.includes(head) || !template.includes(app)) {
  throw new Error('Missing prerender placeholders in dist/index.html')
}

const pages = await renderPages()
for (const page of pages) {
  const dir = join('dist', page.path)
  await mkdir(dir, { recursive: true })
  const html = template
    .replace(head, () => page.head)
    .replace(app, () => `<div id="app">${page.body}</div>`)
  await writeFile(join(dir, 'index.html'), html)
}

const urls = pages.map((page) => `  <url><loc>${page.canonical}</loc></url>`)
await writeFile(
  'dist/sitemap.xml',
  [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls,
    '</urlset>',
    '',
  ].join('\n'),
)
