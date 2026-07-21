import type { DevGraphicPost } from '../../../types/post';

const post01 = {
  template: 'v2',
  seriesName: 'Modern Android in Practice',
  projectName: 'Movie Explorer',
  projectNumber: 1,
  title: 'MOVIE\nEXPLORER',
  highlightWord: 'EXPLORER',
  subtitle:
    'A production-inspired Android project built to practice modern app architecture.',
  layout: 'projectHero',
  quote:
    'The best learning projects teach engineering, not just implementation.',
  postNumber: {
    current: 1,
    total: 8,
  },
  layoutData: {
    description:
      'Movie Explorer is a fully offline-capable learning project featuring trending movies, search, favorites, settings, fake networking, local persistence, and a complete MVVM architecture.',
    techStack: [
      'Jetpack Compose',
      'MVVM',
      'Hilt',
      'Room',
      'StateFlow',
      'DataStore',
    ],
    features: [
      'Trending & Search',
      'Movie Details',
      'Offline Favorites',
      'Dark mode',
      'Fake API',
      'Unit & UI Tests',
    ],

  },
} satisfies DevGraphicPost;

export default post01;