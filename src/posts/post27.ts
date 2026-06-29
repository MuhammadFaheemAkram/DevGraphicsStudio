import type { LinkedInPost } from '../types/post';

const post27 = {
  title: 'WHAT AI\nDOES NOT\nREPLACE',
  highlightWord: 'AI',
  subtitle: 'Tools are faster when fundamentals are stronger.',
  layout: 'pyramid',
  quote: 'AI can accelerate output. It cannot replace engineering judgment.',
  postNumber: { current: 27, total: 30 },
  layoutData: {
    levels: [
      { title: 'Fundamentals', description: 'Language, platform, lifecycle' },
      { title: 'Architecture', description: 'Boundaries and trade-offs' },
      { title: 'Judgment', description: 'Choosing what scales' },
    ],
  },
} satisfies LinkedInPost;

export default post27;
