import type { DevGraphicPost } from '../types/post';

const post13 = {
  title: 'THE\nARCHITECTURE\nLESSON',
  highlightWord: 'ARCHITECTURE',
  subtitle: 'Good architecture is about creating boundaries, not adding layers.',
  layout: 'architecture',
  quote:
    "Architecture isn't about making today's code cleaner. It's about making tomorrow's changes easier.",
  postNumber: { current: 13, total: 24 },
  layoutData: {
    left: {
      title: 'Without Boundaries',
      items: [
        'UI Logic',
        'Business Logic',
        'Network Calls',
        'Database Access',
        'Navigation',
      ],
    },
    center:
      'Each layer should have one clear responsibility.',
    right: {
      title: 'With Clean Architecture',
      items: [
        'UI',
        'ViewModel',
        'Repository',
        'Data Source',
        'Single Responsibility',
      ],
    },
  },
} satisfies DevGraphicPost;

export default post13;