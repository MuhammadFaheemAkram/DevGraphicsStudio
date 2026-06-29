import type { LinkedInPost } from '../types/post';

const post28 = {
  title: 'MY VIEWMODEL\nCHECKLIST',
  highlightWord: 'VIEWMODEL',
  subtitle: 'Rules that keep screen logic maintainable.',
  layout: 'checklist',
  quote: 'A ViewModel becomes clean when its responsibility is clear.',
  postNumber: { current: 28, total: 30 },
  layoutData: {
    heading: 'Before I call a ViewModel clean:',
    items: [
      'It exposes UI state',
      'It handles user events',
      'It does not know UI widgets',
      'It delegates data work',
      'It is easy to test',
    ],
  },
} satisfies LinkedInPost;

export default post28;
