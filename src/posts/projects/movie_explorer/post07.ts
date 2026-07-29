import type { DevGraphicPost } from '../../../types/post';

const post07 = {
  template: 'v2',
  seriesName: 'Modern Android in Practice',
  projectName: 'Movie Explorer',
  projectNumber: 1,

  title: 'TESTING\nTHE\nPROJECT',
  highlightWord: 'TESTING',

  subtitle:
    'Building confidence by testing the most important parts of the application.',

  layout: 'checklist',

  quote:
    'Well-structured code naturally becomes easier to test.',

  postNumber: {
    current: 7,
    total: 8,
  },

  layoutData: {
    heading: 'What I tested in Movie Explorer:',
    items: [
      'Use Cases',
      'ViewModels',
      'Fake Repository',
      'Compose UI Screens',
      'DataStore Logic',
    ],
  },
} satisfies DevGraphicPost;

export default post07;