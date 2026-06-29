import type { LinkedInPost } from '../types/post';

const post11 = {
  title: 'THE REAL\nCOST OF\nSHORTCUTS',
  highlightWord: 'SHORTCUTS',
  subtitle: 'Fast today can become slow every day after.',
  layout: 'reflection',
  quote: 'The bill for unclear code arrives when the next feature looks simple.',
  postNumber: { current: 11, total: 24 },
  layoutData: {
    statement: 'A shortcut is not bad because it is short. It is bad when it hides debt.',
    points: ['Harder tests', 'Riskier changes', 'Slower onboarding'],
  },
} satisfies LinkedInPost;

export default post11;
