import type { LinkedInPost } from '../types/post';

const post06 = {
  title: 'THE SIMPLEST\nANDROID\nBOUNDARY',
  highlightWord: 'BOUNDARY',
  subtitle: 'A boundary is where one kind of decision stops.',
  layout: 'architecture',
  quote: 'Architecture starts when a class can say: this is not my responsibility.',
  postNumber: { current: 6, total: 24 },
  layoutData: {
    nodes: ['Screen', 'ViewModel', 'Use Case', 'Repository', 'Data Source'],
  },
} satisfies LinkedInPost;

export default post06;
