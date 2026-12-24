import { createRouter, type RouterHistory } from 'vue-router'
import { profile } from '../data/profile'
import { gamesAreTheNewBooks } from '../data/blog'
import { casePaths, versatileHeroGenre } from '../data/projects'
import HomeView from '../views/HomeView.vue'
import DuneloomView from '../views/DuneloomView.vue'
import VersatileHeroView from '../views/VersatileHeroView.vue'
import RubyHoleView from '../views/RubyHoleView.vue'
import GamesAreTheNewBooksView from '../views/blog/GamesAreTheNewBooksView.vue'

// Keep the routes, static HTML and sitemap in sync. Eager imports also put
// every page's styles in the initial CSS, even with JavaScript disabled.
export const pages = [
  {
    path: '/',
    component: HomeView,
    title: `${profile.name} — ${profile.role} | Unity & JavaScript`,
    description: `${profile.name} is a freelance game developer based in ${profile.city}. He builds mobile, web and desktop games with Unity and JavaScript, from prototype to launch.`,
    image: '/versatile-hero/poster.webp',
    imageAlt: 'The knight in Versatile Hero looks out over the sea at sunset.',
  },
  {
    path: gamesAreTheNewBooks.path,
    component: GamesAreTheNewBooksView,
    title: `${gamesAreTheNewBooks.title} | ${profile.name}`,
    description: gamesAreTheNewBooks.description,
    image: gamesAreTheNewBooks.cover.src,
    imageAlt: gamesAreTheNewBooks.cover.alt,
    post: gamesAreTheNewBooks,
  },
  {
    path: casePaths.duneloom,
    component: DuneloomView,
    title: `Duneloom Puzzle — Unity 3D Puzzle for iOS and Android | ${profile.name}`,
    description: `${profile.name} led development of Duneloom Puzzle, from a sliding-tile prototype to mobile release. Explore character navigation, UGS analytics and the playable demo.`,
    image: '/duneloom/poster.jpg',
    imageAlt: 'Duneloom Puzzle, a sliding maze adventure.',
  },
  {
    path: casePaths.versatileHero,
    component: VersatileHeroView,
    title: `Versatile Hero — ${versatileHeroGenre} in Unity | ${profile.name}`,
    description: `Play Versatile Hero, a 3D turn-based RPG built in Unity by ${profile.name}. Build an island tile by tile and guide your knight through it on Android or WebGL.`,
    image: '/versatile-hero/poster.webp',
    imageAlt: 'A knight stands on a cliff above the sea in Versatile Hero.',
  },
  {
    path: casePaths.rubyHole,
    component: RubyHoleView,
    title: `Ruby Hole — Phaser and TypeScript Puzzle Game | ${profile.name}`,
    description: `${profile.name} programmed Ruby Hole in Phaser and TypeScript for Ludum Dare 57. See how tile placement and cave rewards work, then play the game on itch.io.`,
    image: '/ruby-hole/poster.webp',
    imageAlt: 'Ruby Hole, a tile-laying puzzle about two dwarves mining for rubies.',
  },
]

export function createPortfolioRouter(history: RouterHistory) {
  return createRouter({
    history,
    routes: pages.map(({ path, component }) => ({ path, component, alias: path + 'index.html' })),
    scrollBehavior(to, from, savedPosition) {
      // Don't animate through the entire article from the previous page's scroll position.
      if (savedPosition) return { ...savedPosition, behavior: 'instant' }
      if (to.hash) return { el: to.hash, behavior: to.path === from.path ? 'smooth' : 'instant' }
      return { top: 0, behavior: 'instant' }
    },
  })
}
