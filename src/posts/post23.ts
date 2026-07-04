import type { DevGraphicPost } from '../types/post';

const post23 = {
  title: 'THE BUG FIX\nPATH I WANT\nEVERY TIME',
  highlightWord: 'PATH',
  subtitle: 'A clean system narrows the search.',
  layout: 'flow',
  quote: 'Debugging is faster when the architecture tells you where to look.',
  postNumber: { current: 23, total: 24 },
  layoutData: {
    steps: [
      { label: 'Reproduce' },
      { label: 'Find State' },
      { label: 'Trace Event' },
      { label: 'Check Boundary' },
      { label: 'Fix Once' },
    ],
  },
} satisfies DevGraphicPost;

export default post23;
