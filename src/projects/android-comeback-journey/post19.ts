import { definePost } from '../../lib/factories';

export default definePost({
  title: 'CLEAN\nARCHITECTURE\nIS NOT THIS',
  highlightWord: 'ARCHITECTURE',
  subtitle: 'It is not about more layers. It is about better boundaries.',
  layout: 'beforeAfter',
  quote:
    'Good architecture does not remove complexity. It organizes it.',
  postNumber: { current: 19, total: 24 },
  layoutData: {
    beforeTitle: 'Common Misconception',
    beforeItems: [
      'More Layers',
      'More Interfaces',
      'More Files',
      'More Boilerplate',
      'Looks Complicated',
    ],
    afterTitle: 'What It Really Means',
    afterItems: [
      'Clear Boundaries',
      'Separated Responsibilities',
      'Easy to Test',
      'Easy to Change',
      'Built to Scale',
    ],
    transitionLabel: 'MINDSET SHIFT',
  },
});
