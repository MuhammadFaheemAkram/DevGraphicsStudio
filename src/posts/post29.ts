import type { DevGraphicPost } from '../types/post';

const post29 = {
  title: 'WHAT CLEAN\nARCHITECTURE\nIMPROVED',
  highlightWord: 'IMPROVED',
  subtitle: 'Not more layers. Better change management.',
  layout: 'metrics',
  quote: 'Architecture pays off when requirements change.',
  postNumber: { current: 29, total: 36 },
  layoutData: {
    metrics: [
      { label: 'Testing', before: 'Difficult', after: 'Focused' },
      { label: 'UI Changes', before: 'Risky', after: 'Isolated' },
      { label: 'Data Logic', before: 'Scattered', after: 'Centralized' },
    ],
  },
} satisfies DevGraphicPost;

export default post29;
