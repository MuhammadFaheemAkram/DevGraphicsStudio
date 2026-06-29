import type { LinkedInPost } from '../types/post';

const post25 = {
  title: 'FROM XML HABITS\nTO COMPOSE\nTHINKING',
  highlightWord: 'COMPOSE',
  subtitle: 'The shift was not syntax. It was mindset.',
  layout: 'beforeAfter',
  quote: 'Sometimes progress comes from letting go of the old model.',
  postNumber: { current: 25, total: 30 },
  layoutData: {
    beforeTitle: 'Before',
    beforeItems: ['Find View', 'Update View', 'Refresh Layout'],
    afterTitle: 'After',
    afterItems: ['Describe State', 'Render UI', 'Let Compose Update'],
    transitionLabel: 'Mindset Shift',
  },
} satisfies LinkedInPost;

export default post25;
