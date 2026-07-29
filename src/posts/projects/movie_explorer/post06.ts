import type { DevGraphicPost } from '../../../types/post';

const post06 = {
  template: 'v2',
  seriesName: 'Modern Android in Practice',
  projectName: 'Movie Explorer',
  projectNumber: 1,

  title: 'FAKE API\nREAL\nARCHITECTURE',
  highlightWord: 'ARCHITECTURE',

  subtitle:
    'A fake backend helped me focus on architecture before integrating real network calls.',

  layout: 'comparison',

  quote:
    'Build the architecture first. Replace the data source later.',

  postNumber: {
    current: 6,
    total: 8,
  },

  layoutData: {
    left: {
      title: 'Fake API',
      body: [
        'Predictable responses',
        'No API key required',
        'Easy error simulation',
        'Faster development',
      ],
    },
    right: {
      title: 'Repository Layer',
      body: [
        'Single data source',
        'Switches providers',
        'Coordinates Room',
        'Keeps UI unchanged',
      ],
    },
    centerLabel: '→',
  },
} satisfies DevGraphicPost;

export default post06;