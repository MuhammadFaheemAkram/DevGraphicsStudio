import type { LinkedInPost } from '../types/post';

const post14 = {
  title: 'STATE HOLDER\nVS GOD\nVIEWMODEL',
  highlightWord: 'STATE',
  subtitle: 'A ViewModel can be a boundary or a dumping ground.',
  layout: 'comparison',
  quote: 'A class with a good name can still have too many reasons to change.',
  postNumber: { current: 14, total: 24 },
  layoutData: {
    left: {
      title: 'God ViewModel',
      body: ['Formats UI text', 'Builds requests', 'Knows storage', 'Controls navigation'],
    },
    right: {
      title: 'State holder',
      body: ['Exposes state', 'Handles events', 'Coordinates use cases', 'Keeps UI clean'],
    },
    centerLabel: 'VS',
  },
} satisfies LinkedInPost;

export default post14;
