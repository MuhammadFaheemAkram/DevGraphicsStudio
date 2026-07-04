import type { DevGraphicPost } from '../types/post';

const post32 = {
  title: 'FROM WIDGET\nTREES TO APP\nSYSTEMS',
  highlightWord: 'SYSTEMS',
  subtitle: 'Flutter gets clearer when structure grows with the product.',
  layout: 'beforeAfter',
  quote: 'Great Flutter code is not just beautiful UI. It is predictable ownership.',
  postNumber: { current: 32, total: 36 },
  layoutData: {
    beforeTitle: 'Widget Thinking',
    beforeItems: ['Local fixes', 'Mixed concerns', 'State everywhere'],
    afterTitle: 'System Thinking',
    afterItems: ['Clear state owner', 'Stable boundaries', 'Testable flows'],
    transitionLabel: 'Scale Up',
  },
} satisfies DevGraphicPost;

export default post32;
