import type { LinkedInPost } from '../types/post';

const post07 = {
  title: 'COMPOSE\nDID NOT REMOVE\nARCHITECTURE',
  highlightWord: 'COMPOSE',
  subtitle: 'It removed excuses for hiding state.',
  layout: 'comparison',
  quote: 'Declarative UI is powerful because it makes messy state harder to ignore.',
  postNumber: { current: 7, total: 24 },
  layoutData: {
    left: {
      title: 'Mistake',
      body: ['Put decisions in composables', 'Mix effects with rendering', 'Let UI own workflow'],
    },
    right: {
      title: 'Better',
      body: ['Render from state', 'Send clear events', 'Keep workflow outside UI'],
    },
    centerLabel: 'NOT',
  },
} satisfies LinkedInPost;

export default post07;
