import type { DevGraphicPost } from '../types/post';

const post10 = {
  title: 'THINKING IN\nSTATEFLOW',
  highlightWord: 'STATEFLOW',
  subtitle: 'The concept that changed how I think about UI.',
  layout: 'architecture',
  quote:
    "Don't update the UI. Update the state.",
  postNumber: { current: 10, total: 24 },
  layoutData: {
    nodes: [
      'StateFlow',
      'Current State',
      'Compose',
      'UI',
    ],
  },
} satisfies DevGraphicPost;

export default post10;