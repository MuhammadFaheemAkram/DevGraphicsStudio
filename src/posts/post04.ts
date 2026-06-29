import type { LinkedInPost } from '../types/post';

const post04 = {
  title: 'THE STATE LOOP\nEVERY ANDROID DEV\nSHOULD SEE',
  highlightWord: 'STATE',
  subtitle: 'Compose makes the loop visible. Architecture keeps it honest.',
  layout: 'flow',
  quote: 'UI is easier to reason about when every change has a visible path.',
  postNumber: { current: 4, total: 24 },
  layoutData: {
    steps: [
      { label: 'State' },
      { label: 'Compose' },
      { label: 'UI' },
      { label: 'User Action' },
      { label: 'State' },
    ],
  },
} satisfies LinkedInPost;

export default post04;
