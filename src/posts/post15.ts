import type { LinkedInPost } from '../types/post';

const post15 = {
  title: 'THE BIGGEST LESSON VIEWMODELS TAUGHT ME',
  highlightWord: 'TAUGHT',
  layout: 'architecture',
  quote: "Great architecture isn't about writing less code.\n\nIt's about putting code in the right place.",
  postNumber: { current: 15, total: 24 },
  layoutData: {
    left: {
      title: 'WITHOUT BOUNDARIES',
      items: [
        'Activity',
        'UI Logic',
        'Business Logic',
        'Network Calls',
        'Database Access',
        'Everything Together',
      ],
    },
    center:
      "A ViewModel doesn't exist to reduce code.\n\nIt exists to separate responsibilities.",
    right: {
      title: 'WITH VIEWMODEL',
      items: ['UI', 'ViewModel', 'Repository', 'Data Source'],
    },
  },
} satisfies LinkedInPost;

export default post15;
