export interface ProfileLink {
  label: string
  href: string
}

export interface ProfileFact {
  label: string
  value: string
}

export interface Profile {
  name: string
  brand: string
  role: string
  city: string
  location: string
  available: boolean
  availabilityNote: string
  intro: string
  about: string[]
  facts: ProfileFact[]
  notes: string[]
  email: string
  links: ProfileLink[]
}

export const focus = ['Unity', 'JavaScript', 'WebGL', 'Multiplayer', 'Backend']
const city = 'Bangkok'

export const profile: Profile = {
  name: 'Ilia Rogovenko',
  brand: 'Librory',
  role: 'Full-Stack Game Developer',
  city,
  location: `${city} (UTC+7) · Remote`,
  available: true,
  availabilityNote: 'Open to new projects',
  intro:
    'I build games for mobile, web and desktop with Unity and JavaScript. I take projects from prototype to launch, working on gameplay, UI, multiplayer and backend systems.',
  about: [
    'I’ve been making games for over five years, both solo and on teams. I was the only developer on Gold Factory Manager, a Unity management sim. On Sidus Heroes: Nidum, I worked with the art team to bring a 3D arena battler to the browser.',
    'I like starting with one playable mechanic. In Versatile Hero, rotating a single tile can open a path to treasure or lead you into a fight. That prototype convinced the client to fund the demo.',
    'I also build backends for games and Telegram Mini Apps. For Asterally, I wrote the server code for the shop and leaderboard. Players competed for cash prizes, so I built anti-cheat checks into the leaderboard.',
  ],
  facts: [
    {
      label: 'Focus',
      value: focus.join(' · '),
    },
    { label: 'Shipped', value: '10+ titles across web, mobile and desktop' },
    { label: 'Based in', value: `Thailand, ${city} · ICT (UTC+7) · Remote` },
  ],
  notes: [
    'Spent ten years working as a librarian and love sci-fi',
    'Favourite games — Chrono Cross, RimWorld, SOMA',
  ],
  email: 'hello@librory.org',
  links: [
    { label: 'Upwork', href: 'https://www.upwork.com/freelancers/librory' },
    { label: 'GitHub', href: 'https://github.com/rogovenko' },
    { label: 'itch.io', href: 'https://librory.itch.io/' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/rogovenko/' },
  ],
}
