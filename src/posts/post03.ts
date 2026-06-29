import type { LinkedInPost } from '../types/post';

const post03 = {
  title: 'OLD ANDROID\nVS MODERN\nANDROID',
  highlightWord: 'MODERN',
  subtitle: 'The platform did not just add APIs. It changed the mental model.',
  layout: 'comparison',
  quote: 'Modern Android rewards clear state, clear ownership, and clear boundaries.',
  postNumber: { current: 3, total: 24 },
  layoutData: {
    left: {
      title: 'Old habits',
      body: ['Activity does too much', 'Mutable UI state everywhere', 'Hard-to-test flows'],
    },
    right: {
      title: 'Modern approach',
      body: ['State is explicit', 'UI observes models', 'Business logic has a home'],
    },
    centerLabel: 'VS',
  },
} satisfies LinkedInPost;

export default post03;
