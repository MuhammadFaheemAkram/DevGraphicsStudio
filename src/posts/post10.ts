import type { LinkedInPost } from '../types/post';

const post10 = {
  title: 'FROM XML\nTO COMPOSE\nTO CLARITY',
  highlightWord: 'CLARITY',
  subtitle: 'The UI toolkit changed. The engineering goal did not.',
  layout: 'timeline',
  quote: 'Tools evolve. The need for understandable change stays constant.',
  postNumber: { current: 10, total: 24 },
  layoutData: {
    events: [
      {
        time: 'XML',
        title: 'Structure first',
        body: 'Layouts were explicit, but state often lived elsewhere.',
      },
      {
        time: 'Compose',
        title: 'State first',
        body: 'Rendering moved closer to the data it reflects.',
      },
      {
        time: 'Now',
        title: 'Clarity first',
        body: 'The best code makes change paths obvious.',
      },
    ],
  },
} satisfies LinkedInPost;

export default post10;
