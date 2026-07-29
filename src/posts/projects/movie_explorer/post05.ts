import type { DevGraphicPost } from '../../../types/post';

const post05 = {
  template: 'v2',
  seriesName: 'Modern Android in Practice',
  projectName: 'Movie Explorer',
  projectNumber: 1,

  title: 'DATA\nFLOW',
  highlightWord: 'FLOW',

  subtitle:
    'Every user action follows a predictable path through the application.',

  layout: 'architecture',

  quote:
    'When data flows in one direction, debugging becomes much simpler.',

  postNumber: {
    current: 5,
    total: 8,
  },

  layoutData: {
    left: {
      title: 'Presentation',
      items: [
        'Compose UI',
        'ViewModel',
      ],
    },
    right: {
      title: 'Data',
      items: [
        'Repository',
        'Fake API',
        'Room Database',
      ],
    },
    center: 'Use Case',
  },
} satisfies DevGraphicPost;

export default post05;