import { definePost } from '../../lib/factories';

export default definePost({
  title: 'WHAT AI\nDOES NOT\nREPLACE',
  highlightWord: 'AI',
  subtitle: 'Tools are faster when fundamentals are stronger.',
  layout: 'pyramid',
  quote: 'AI can accelerate output. It cannot replace engineering judgment.',
  layoutData: {
    levels: [
      { title: 'Fundamentals', description: 'Language, platform, lifecycle' },
      { title: 'Architecture', description: 'Boundaries and trade-offs' },
      { title: 'Judgment', description: 'Choosing what scales' },
    ],
  },
});
