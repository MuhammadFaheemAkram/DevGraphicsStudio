import type { LinkedInPost } from '../types/post';

const post16 = {
  title: 'THE CLEAN\nEVENT TO STATE\nPIPELINE',
  highlightWord: 'STATE',
  subtitle: 'Every screen becomes easier when the loop has one direction.',
  layout: 'flow',
  quote: 'Predictable UI starts with predictable state movement.',
  postNumber: { current: 16, total: 24 },
  layoutData: {
    steps: [
      { label: 'User Event' },
      { label: 'Validate' },
      { label: 'Load Data' },
      { label: 'Reduce State' },
      { label: 'Render UI' },
    ],
  },
} satisfies LinkedInPost;

export default post16;
