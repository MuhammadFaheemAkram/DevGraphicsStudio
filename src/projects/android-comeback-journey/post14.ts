import type { DevGraphicPost } from '../types/post';

const post14 = {
  title: 'THE BIGGEST\nMISTAKE I MADE\nWITH COMPOSE',
  highlightWord: 'COMPOSE',
  subtitle: 'I kept thinking in XML instead of embracing a declarative mindset.',
  layout: 'beforeAfter',
  quote:
    'Sometimes progress comes from letting go of old habits rather than learning new APIs.',
  postNumber: { current: 14, total: 24 },
  layoutData: {
    beforeTitle: 'Thinking in XML',
    beforeItems: [
      'Find Views',
      'Update Views',
      'Refresh Layout',
      'Manual UI Changes',
      'Fight the Framework',
    ],
    afterTitle: 'Thinking in Compose',
    afterItems: [
      'Describe State',
      'Composable Functions',
      'Automatic Recomposition',
      'Single Source of Truth',
      'Let Compose Do the Work',
    ],
    transitionLabel: 'MINDSET SHIFT',
  },
} satisfies DevGraphicPost;

export default post14;