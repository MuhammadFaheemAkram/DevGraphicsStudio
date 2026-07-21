import type { DevGraphicPost } from '../types/post';

const post17 = {
  title: 'STATEFLOW\nIS NOT\nARCHITECTURE',
  highlightWord: 'ARCHITECTURE',
  subtitle: 'Libraries solve problems. Architecture defines responsibilities.',
  layout: 'decisionMatrix',
  quote:
    'Modern tools improve implementation. Good architecture improves maintainability.',
  postNumber: { current: 17, total: 24 },
  layoutData: {
    question: 'What makes an Android project maintainable?',
    options: [
      {
        title: 'Modern APIs',
        pros: [
          'Compose',
          'StateFlow',
          'Coroutines',
        ],
        cons: [
          'Cannot replace architecture',
        ],
      },
      {
        title: 'Good Architecture',
        pros: [
          'Clear responsibilities',
          'Easy to test',
          'Scales over time',
        ],
      },
    ],
    decision:
      'Use modern tools inside a well-designed architecture—not instead of one.',
  },
} satisfies DevGraphicPost;

export default post17;