import type { DevGraphicPost } from '../../../types/post';

const post02 = {
  template: 'v2',
  seriesName: 'Modern Android in Practice',
  projectName: 'Movie Explorer',
  projectNumber: 1,

  title: 'THE\nTECH\nSTACK',
  highlightWord: 'STACK',

  subtitle:
    'Every technology was chosen to solve a specific engineering problem.',

  layout: 'techStack',

  quote:
    'A good tech stack is not about using the newest tools. It is about giving every tool a clear responsibility.',

  postNumber: {
    current: 2,
    total: 8,
  },

  layoutData: {
    categories: [
      {
        title: 'UI',
        technologies: [
          'Jetpack Compose',
          'Material 3',
          'Navigation Compose',
        ],
      },
      {
        title: 'Architecture',
        technologies: [
          'MVVM',
          'Repository Pattern',
          'Use Cases',
        ],
      },
      {
        title: 'State',
        technologies: [
          'StateFlow',
          'Coroutines',
        ],
      },
      {
        title: 'Persistence',
        technologies: [
          'Room',
          'DataStore',
        ],
      },
      {
        title: 'Dependency Injection',
        technologies: [
          'Hilt',
        ],
      },
      {
        title: 'Quality',
        technologies: [
          'JUnit',
          'Compose UI Tests',
        ],
      },
    ],
  },
} satisfies DevGraphicPost;

export default post02;