import type { DevGraphicPost } from '../types/post';

const post18 = {
  title: 'THE CAREER\nVERSION OF\nREFACTORING',
  highlightWord: 'REFACTORING',
  subtitle: 'Sometimes the architecture you clean up is your own thinking.',
  layout: 'timeline',
  quote: 'Growth is often the same code path with better names and clearer boundaries.',
  postNumber: { current: 18, total: 24 },
  layoutData: {
    events: [
      {
        time: 'Past',
        title: 'Move fast',
        body: 'Ship the feature and learn through pressure.',
      },
      {
        time: 'Present',
        title: 'Move clearly',
        body: 'Use experience to choose cleaner tradeoffs.',
      },
      {
        time: 'Future',
        title: 'Move with teams',
        body: 'Build systems others can understand and extend.',
      },
    ],
  },
} satisfies DevGraphicPost;

export default post18;
