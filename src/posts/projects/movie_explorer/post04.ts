import type { DevGraphicPost } from '../../../types/post';

const post04 = {
  template: 'v2',
  seriesName: 'Modern Android in Practice',
  projectName: 'Movie Explorer',
  projectNumber: 1,

  title: 'PROJECT\nSTRUCTURE',
  highlightWord: 'STRUCTURE',

  subtitle:
    'A feature-first organization that keeps responsibilities clear as the app grows.',

  layout: 'folderTree',

  quote:
    'A well-organized project helps developers understand the code before reading it.',

  postNumber: {
    current: 4,
    total: 8,
  },

  layoutData: {
    roots: [
      {
        name: 'app',
        children: [
          {
            name: 'feature',
            highlighted: true,
            children: [
              { name: 'home', note: 'Trending movies' },
              { name: 'search', note: 'Debounced search' },
              { name: 'favorites', note: 'Offline library' },
              { name: 'details', note: 'Movie details' },
              { name: 'settings', note: 'App preferences' },
            ],
          },
          {
            name: 'domain',
            children: [
              { name: 'model' },
              { name: 'repository' },
              { name: 'usecase' },
            ],
          },
          {
            name: 'data',
            children: [
              { name: 'remote' },
              { name: 'local' },
              { name: 'repository' },
              { name: 'mapper' },
            ],
          },
          {
            name: 'core',
            children: [
              { name: 'navigation' },
              { name: 'database' },
              { name: 'network' },
              { name: 'datastore' },
            ],
          },
          {
            name: 'di',
            note: 'Dependency Injection',
          },
        ],
      },
    ],
  },
} satisfies DevGraphicPost;

export default post04;