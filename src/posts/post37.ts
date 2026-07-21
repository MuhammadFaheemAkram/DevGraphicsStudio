import type { DevGraphicPost } from '../types/post';

const post37 = {
  template: 'v2',
  seriesName: 'Modern Android in Practice',
  projectName: 'Notes App',
  projectNumber: 1,
  title: 'NOTES APP\nPROJECT\nOVERVIEW',
  highlightWord: 'OVERVIEW',
  subtitle: 'A focused Android project built to practice maintainable boundaries.',
  layout: 'projectHero',
  quote: 'The best portfolio projects make your engineering decisions easy to inspect.',
  postNumber: { current: 1, total: 4 },
  layoutData: {
    description: 'A local-first notes app with deliberate state ownership and a small, testable data layer.',
    techStack: ['Jetpack Compose', 'MVVM', 'Hilt', 'Room', 'Coroutines'],
    features: [
      'Create, edit, archive, and search notes',
      'Single source of truth for screen state',
      'Offline-first storage with clear boundaries',
    ],
    githubUrl: 'https://github.com/',
    demoUrl: 'https://faheem-flutter.vercel.app',
    stats: { stars: 0, commits: 42, version: '1.0.0' },
  },
} satisfies DevGraphicPost;

export default post37;
