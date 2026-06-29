import type { LinkedInPost } from '../types/post';

const post02 = {
  title: 'THE ANDROID\nTIMELINE THAT\nCHANGED ME',
  highlightWord: 'TIMELINE',
  subtitle: 'Eight years in mobile makes the platform feel different.',
  layout: 'timeline',
  quote: 'Experience becomes valuable when you can explain what changed and why.',
  postNumber: { current: 2, total: 24 },
  layoutData: {
    events: [
      {
        time: '2018',
        title: 'Shipping screens',
        body: 'Learning the platform through real product pressure.',
      },
      {
        time: '2022',
        title: 'Leading delivery',
        body: 'Moving from implementation details to system decisions.',
      },
      {
        time: '2026',
        title: 'Returning deeper',
        body: 'Relearning Android with architecture as the lens.',
      },
    ],
  },
} satisfies LinkedInPost;

export default post02;
