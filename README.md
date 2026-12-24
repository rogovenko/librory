# Librory — portfolio

Ilia Rogovenko's portfolio, built with Vue 3, TypeScript and Vite. The production build
renders the home page, three case studies and the blog essay to static HTML. Vue hydrates
the pages in the browser for interactive galleries, navigation and the playable essay.

## Getting started

```sh
npm install
npm run dev
```

## Scripts

| Command              | Description                              |
| -------------------- | ---------------------------------------- |
| `npm run dev`        | Start the dev server                     |
| `npm run build`      | Assemble WebGL files, type-check, build and prerender |
| `npm run check:static` | Test the latest build over local HTTP without client JS |
| `npm run preview`    | Preview the production build locally     |
| `npm run type-check` | Run `vue-tsc`                            |
| `npm run lint`       | Run Oxlint and ESLint with `--fix`       |
| `npm run format`     | Format `src/` with Prettier              |

## Where the content lives

- `src/data/profile.ts` — name, intro, about paragraphs, facts, email and social links
- `src/data/projects.ts` — the project list (title, year, role, platforms, tags, description, links)
- `src/data/blog.ts` — the post URL, publication date, cover and sharing text
- `src/components/BlogSection.vue` — the home page blog card and excerpt
- `src/views/blog/` — English and Russian essay text and the shared mouse game
- `src/views/` — case study content
- `src/router/index.ts` — page components, titles, descriptions and sharing images
- `src/seo.ts` — canonical origin and metadata for static HTML and client navigation
- `src/structuredData.ts` — JSON-LD for the developer profile, games, case studies and blog
- `public/` — screenshots, videos, WebGL players and robots.txt

## Static output

Run `npm run build` before previewing or checking the static site. The client build writes
assets to `dist/`. The server build in `dist-ssr/` is used only at build time by
`scripts/prerender.mjs` to generate each page's `index.html` and the sitemap in `dist/`.
Only `dist/` is the site output. A catch-all rewrite to the home page would mask 404s.

The home page describes the developer as a `Person` on a `ProfilePage`. Each case study
is an `Article` about a `VideoGame`. The same person and game IDs appear in the home page
and case study markup. The game credit comes from the project role. Run `npm run check:static`
after building to check these links and the profile URLs against the generated HTML.

For a new case study, add its directory path to `casePaths`, register its view and metadata
in `pages`, and include its path in `scripts/check-static.mjs`. The WebGL players have
independent entry points under the case directories and are not sitemap entries.

The Blog section links to `/blog/games-are-the-new-books/`. The page opens in English
on every visit. The language switch applies to the current article and its game only.
Without JavaScript the reader gets the complete English essay with the prose version
of the game. The URL is registered in the router, Vite's page paths and the static checks.

## Design tokens

Colors, spacing and typography are defined as CSS custom properties in `src/assets/base.css`.
