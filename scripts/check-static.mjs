import assert from 'node:assert/strict'
import { preview } from 'vite'

// Exercise the production files over HTTP, without a JS runtime in the client.
const server = await preview({ preview: { host: '127.0.0.1', port: 0, open: false } })
const local = server.resolvedUrls.local[0]
const origin = 'https://librory.org'

async function read(path) {
  const response = await fetch(new URL(path, local))
  assert.equal(response.status, 200, path)
  return response.text()
}

function readSchema(html, path) {
  const scripts = [
    ...html.matchAll(/<script\b[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g),
  ]
  assert.equal(scripts.length, 1, path)
  const schema = JSON.parse(scripts[0][1])
  assert.equal(schema['@context'], 'https://schema.org')
  assert.equal(schema.url, origin + path)
  assert.equal(schema['@id'], schema.url)
  return schema
}

try {
  const sitemap = await read('/sitemap.xml')
  const locations = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1])
  const essay = '/blog/games-are-the-new-books/'
  const paths = ['/', '/duneloom/', '/versatile-hero/', '/ruby-hole/', essay]
  assert.deepEqual(locations.sort(), paths.map((path) => origin + path).sort())
  const robots = await read('/robots.txt')
  assert.ok(robots.includes('Sitemap: ' + origin + '/sitemap.xml'))
  assert.match(robots, /User-agent: OAI-SearchBot\s+Allow: \//)

  const titles = new Set()
  const descriptions = new Set()
  const home = await read('/')
  const profile = readSchema(home, '/')
  const person = profile.mainEntity
  assert.equal(profile['@type'], 'ProfilePage')
  assert.equal(person['@type'], 'Person')
  assert.equal(person.name, 'Ilia Rogovenko')
  assert.equal(person.alternateName, 'Librory')
  assert.equal(person.jobTitle, 'Full-Stack Game Developer')
  assert.ok(person.knowsAbout.includes('Unity') && person.knowsAbout.includes('JavaScript'))
  assert.equal(new Set(person.sameAs).size, 4)
  for (const url of person.sameAs) assert.ok(home.includes('href="' + url + '"'), url)

  const games = profile.mentions
  const work = home.match(/<section\b[^>]*id="work"[^>]*>([\s\S]*?)<\/section>/)?.[1]
  assert.equal(games.length, work?.match(/<article\b/g)?.length)
  assert.ok(home.includes('href="/#blog"'))
  const blog = home.match(/<section\b[^>]*id="blog"[^>]*>([\s\S]*?)<\/section>/)?.[1]
  assert.ok(blog && blog.includes('Games Are the New Books'))
  assert.equal(blog.match(/<article\b/g)?.length, 1)
  assert.ok(blog.includes(`href="${essay}"`))
  assert.ok(!blog.includes('target="_blank"'))
  assert.equal(new Set(games.map((game) => game['@id'])).size, games.length)
  for (const game of games) {
    assert.equal(game['@type'], 'VideoGame')
    assert.equal(game.contributor['@id'], person['@id'])
    assert.ok(game.creditText.startsWith(person.name))
    const url = new URL(game.url)
    assert.equal(url.origin, origin)
    if (url.hash) assert.ok(home.includes('id="' + url.hash.slice(1) + '"'))
    else assert.ok(paths.includes(url.pathname))
  }

  for (const path of paths) {
    const html = path === '/' ? home : await read(path)
    const title = html.match(/<title>([^<]+)<\/title>/)?.[1]
    const description = html.match(/<meta name="description" content="([^"]+)"/)?.[1]
    assert.ok(title?.includes('Ilia Rogovenko') && description, path)
    titles.add(title)
    descriptions.add(description)
    assert.ok(html.includes(`rel="canonical" href="${origin}${path}"`), path)
    assert.ok(html.includes(`property="og:url" content="${origin}${path}"`), path)
    assert.ok(html.includes(`property="og:title" content="${title}"`), path)
    assert.equal(html.match(/<h1\b/g)?.length, 1, path)
    assert.match(html, /<main[\s\S]*Ilia Rogovenko[\s\S]*mailto:hello@librory.org[\s\S]*<\/main>/)
    if (path !== '/') {
      assert.equal(await read(path.slice(0, -1)), html)
      const article = readSchema(html, path)
      assert.deepEqual(article.author, person)
      if (path === essay) {
        assert.equal(article['@type'], 'BlogPosting')
        assert.equal(article.inLanguage, 'en')
        assert.equal(article.headline, 'Games Are the New Books')
        assert.match(article.datePublished, /^\d{4}-\d{2}-\d{2}$/)
        const cover = new URL(article.image)
        assert.equal(cover.origin, origin)
        assert.equal(
          (await fetch(new URL(cover.pathname, local))).headers.get('content-type'),
          'image/webp',
        )
        for (const markup of [blog, html]) {
          assert.ok(markup.includes(`datetime="${article.datePublished}"`))
          assert.ok(markup.includes(`src="${cover.pathname}"`))
        }
        assert.ok(html.includes(`property="og:image" content="${article.image}"`))
        assert.match(
          html,
          /Years ago, when I was a librarian[\s\S]+1% Plowed[\s\S]+I’m a librarian\./,
        )
        assert.match(html, /<footer\b[\s\S]+Ilia Rogovenko[\s\S]+mailto:hello@librory.org/)
        for (const url of person.sameAs) assert.ok(html.includes(`href="${url}"`))
        assert.equal(await read(path + 'index.html'), html)
        continue
      }
      assert.equal(article['@type'], 'Article')
      assert.deepEqual(
        article.about,
        games.find((game) => game.url === article.url),
      )
      assert.ok(article.headline.startsWith(article.about.name))
      if (path === '/versatile-hero/' || path === '/duneloom/') {
        const genre = path === '/versatile-hero/' ? '3D Turn-Based RPG' : '3D Puzzle'
        assert.equal(article.about.genre, genre)
        assert.ok(article.headline.includes(genre) && title.includes(genre))
        if (path === '/versatile-hero/') {
          assert.match(description, /3D turn-based RPG/i)
          assert.ok(article.about.keywords.includes('Turn-Based RPG'))
        }
        const facts = html.match(
          /<dl\b[^>]*aria-label="Project details"[^>]*>([\s\S]*?)<\/dl>/,
        )?.[1]
        assert.ok(facts)
        const labels = [...facts.matchAll(/<dt\b[^>]*>([^<]+)<\/dt>/g)].map((match) => match[1])
        assert.deepEqual(labels, ['Role', 'Genre', 'Type', 'Platforms', 'Engine', 'Tech'])
        assert.ok(facts.includes(genre))
        assert.ok(facts.includes(article.about.gamePlatform.join(', ')))
      }
      for (const url of article.about.sameAs ?? [])
        assert.ok(html.includes('href="' + url + '"'), url)
      const demo = article.about.potentialAction?.target
      if (demo) assert.ok(html.includes('href="' + new URL(demo).pathname + '"'), demo)
    }
  }
  assert.equal(titles.size, paths.length)
  assert.equal(descriptions.size, paths.length)
  for (const game of ['duneloom', 'versatile-hero']) {
    const demo = '/' + game + '/play/index.html'
    assert.ok((await read('/' + game + '/')).includes(`href="${demo}"`))
    assert.match(await read(demo), /<canvas\b/)
  }
  for (const path of paths.slice(1)) assert.ok(home.includes(`href="${path}"`))
  const duneloom = await read('/duneloom/')
  assert.ok(duneloom.includes('apps.apple.com/th/app/duneloom-puzzle/id6789115417'))
  assert.ok(duneloom.includes('play.google.com/store/apps/details?id=com.nomirage.deepsand'))
  assert.equal((await fetch(new URL('/unknown-page', local))).status, 404)
  console.log(
    'Passed: HTML, JSON-LD, metadata, route aliases, sitemap, robots, WebGL entry points and 404.',
  )
} finally {
  await server.close()
}
