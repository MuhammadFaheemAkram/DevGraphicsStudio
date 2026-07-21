import type { DevGraphicPost } from '../types/post';

const post20 = {
  title: 'IS MY CODE\nEASY TO\nUNDERSTAND?',
  highlightWord: 'UNDERSTAND',
  subtitle: 'The most important question I ask before calling a feature complete.',
  layout: 'quoteHero',
  quote:
    'Code is read far more often than it is written.',
  postNumber: { current: 20, total: 24 },
  layoutData: {
    heroStatement:
      'Could another developer understand this code without me explaining it?',
    supportText:
      'Maintainable software starts with readable code and clear intent.',
    points: [
      'Readable',
      'Maintainable',
      'Self-Explanatory',
    ],
  },
} satisfies DevGraphicPost;

export default post20;