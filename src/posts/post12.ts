import type { LinkedInPost } from '../types/post';

const post12 = {
  title: 'WHERE BUSINESS\nLOGIC SHOULD\nLIVE',
  highlightWord: 'LIVE',
  subtitle: 'Not in the screen. Not in the adapter. Not in hope.',
  layout: 'architecture',
  quote: 'Business logic needs a stable address so the team can find it later.',
  postNumber: { current: 12, total: 24 },
  layoutData: {
    left: {
      title: 'Scattered',
      items: ['Activity', 'Adapter', 'Composable', 'Network callback', 'Database mapper'],
    },
    center: 'When logic has no home, every change starts with a search.',
    right: {
      title: 'Owned',
      items: ['UI Event', 'ViewModel', 'Use Case', 'Repository', 'Result State'],
    },
  },
} satisfies LinkedInPost;

export default post12;
