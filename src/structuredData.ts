import { focus, profile } from './data/profile'
import { projects, type Project } from './data/projects'
import type { pages } from './router'

export function structuredData(page: (typeof pages)[number], canonical: string) {
  const home = new URL('/', canonical).href
  const person = {
    '@type': 'Person',
    '@id': home + '#person',
    url: home,
    name: profile.name,
    alternateName: profile.brand,
    jobTitle: profile.role,
    workLocation: { '@type': 'City', name: profile.city },
    email: profile.email,
    knowsAbout: focus,
    sameAs: profile.links.map((link) => link.href),
  }

  function game(project: Project) {
    const url = new URL(project.casePath ?? '#' + project.slug, home).href
    return {
      '@type': 'VideoGame',
      '@id': project.casePath ? url + '#game' : url,
      url,
      name: project.title,
      genre: project.details?.genre,
      gamePlatform: project.platforms.split(', '),
      keywords: project.tags,
      contributor: { '@id': person['@id'] },
      creditText: profile.name + ' — ' + project.role,
      sameAs: project.links.length ? project.links.map((link) => link.href) : undefined,
      potentialAction: project.demoPath
        ? { '@type': 'PlayAction', target: new URL(project.demoPath, home).href }
        : undefined,
    }
  }

  const common = {
    '@context': 'https://schema.org',
    '@id': canonical,
    url: canonical,
    inLanguage: 'en',
    name: page.title,
    description: page.description,
  }

  if (page.path === '/') {
    return { ...common, '@type': 'ProfilePage', mainEntity: person, mentions: projects.map(game) }
  }

  if (page.post) {
    return {
      ...common,
      '@type': 'BlogPosting',
      headline: page.post.title,
      datePublished: page.post.published,
      image: new URL(page.image, home).href,
      author: person,
    }
  }

  const project = projects.find((project) => project.casePath === page.path)
  if (!project) throw new Error('Missing project for ' + page.path)
  return {
    ...common,
    '@type': 'Article',
    headline: project.details ? `${project.title} — ${project.details.genre}` : project.title,
    image: new URL(page.image, home).href,
    author: person,
    about: game(project),
  }
}
