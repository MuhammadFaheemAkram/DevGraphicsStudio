import type { LinkedInPost } from '../types/post';

const post01 = {
  title: 'WHY I AM\nCOMING BACK TO\nANDROID',
  highlightWord: 'ANDROID',
  subtitle: 'A 24-post engineering journey from shipped apps to sharper architecture.',
  layout: 'reflection',
  quote: 'The best comeback is not nostalgia. It is returning with better questions.',
  postNumber: { current: 1, total: 24 },
  layoutData: {
    statement: 'I am not starting over. I am rebuilding depth.',
    points: ['Modern Android', 'Cleaner architecture', 'A stronger engineering voice'],
  },
} satisfies LinkedInPost;

export default post01;
