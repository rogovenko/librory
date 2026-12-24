export type Language = 'en' | 'ru'

export const gamesAreTheNewBooks = {
  path: '/blog/games-are-the-new-books/',
  title: 'Games Are the New Books',
  published: '2026-12-24',
  minutes: 5,
  description:
    'A former librarian, a Scottish poet and a field mouse walk into an argument about AI in game development. One of the paragraphs is playable.',
  cover: {
    src: '/blog/games-are-the-new-books/cover.webp',
    width: 1672,
    height: 941,
    alt: 'A field mouse on an open book whose pages turn into glowing furrows.',
    ruAlt:
      'Полевая мышь на раскрытой книге. Строки на страницах превращаются в светящиеся борозды.',
  },
}

export type BlogPost = typeof gamesAreTheNewBooks
