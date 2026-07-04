import type { DevGraphicPost } from '../types/post';

const post03 = {
  title: 'WHY\nKOTLIN\nIMPRESSED ME',
  highlightWord: 'KOTLIN',
  subtitle: 'The language that changed how I write Android apps.',
  layout: 'reflection',
  quote:
    'The best language features remove problems before they become bugs.',
  postNumber: { current: 3, total: 24 },
  layoutData: {
    statement: 'Kotlin felt modern from day one.',
    points: [
      'Null Safety',
      'Less Boilerplate',
      'Coroutines',
    ],
  },
} satisfies DevGraphicPost;

export default post03;