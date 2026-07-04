import type { DevGraphicPost } from '../types/post';

const post09 = {
  title: 'WHY\nCOROUTINES\nCLICKED',
  highlightWord: 'COROUTINES',
  subtitle: 'Asynchronous programming finally felt natural.',
  layout: 'flow',
  quote:
    'The best abstractions reduce complexity, not capability.',
  postNumber: { current: 9, total: 24 },
  layoutData: {
    steps: [
      { label: 'Fetch User' },
      { label: 'Load Data' },
      { label: 'Update UI' },
      { label: 'Done' },
    ],
  },
} satisfies DevGraphicPost;

export default post09;