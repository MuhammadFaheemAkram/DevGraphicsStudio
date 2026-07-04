import type { DevGraphicPost } from '../types/post';

const post11 = {
  title: 'THE MOMENT\nJETPACK COMPOSE\nFINALLY CLICKED',
  highlightWord: 'JETPACK COMPOSE',
  subtitle: 'It clicked when I stopped asking how to update the UI.',
  layout: 'comparison',
  quote:
    "Compose didn't click when I learned the APIs. It clicked when I changed the question I was asking.",
  postNumber: { current: 11, total: 24 },
  layoutData: {
    left: {
      title: 'Old Thinking',
      body: [
        'How do I update the UI?',
        'Find View',
        'Update View',
        'Refresh View',
      ],
    },
    right: {
      title: 'New Thinking',
      body: [
        'What state should the UI represent?',
        'Loading',
        'Success',
        'Error',
        'Empty',
      ],
    },
    centerLabel: 'MINDSET SHIFT',
  },
} satisfies DevGraphicPost;

export default post11;