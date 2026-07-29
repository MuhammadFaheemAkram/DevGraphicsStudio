import type { DevGraphicPost } from '../../../types/post';

const post03 = {
  template: 'v2',
  seriesName: 'Modern Android in Practice',
  projectName: 'Movie Explorer',
  projectNumber: 1,

  title: 'PROJECT\nARCHITECTURE',
  highlightWord: 'ARCHITECTURE',

  subtitle:
    'A simple architecture where every layer has a clear responsibility.',

  layout: 'projectOverview',

  quote:
    "Good architecture makes future changes easier, not today's code longer.",

  postNumber: {
    current: 3,
    total: 8,
  },

  layoutData: {
    folderTree: [
      {
        name: 'feature',
        highlighted: true,
        children: [
          { name: 'home' },
          { name: 'search' },
          { name: 'favorites' },
          { name: 'details' },
          { name: 'settings' },
        ],
      },
    ],

    architectureNodes: [
      'Compose UI',
      'ViewModel',
      'Use Case',
      'Repository',
      'Fake API',
      'Room',
    ],

    techSummary: [
      'Compose',
      'MVVM',
      'StateFlow',
      'Repository',
      'Hilt',
      'Room',
    ],

    notes: [
      'UI only observes state',
      'Repository coordinates local and remote data',
      'Business logic stays outside composables',
    ],
  },
} satisfies DevGraphicPost;

export default post03;