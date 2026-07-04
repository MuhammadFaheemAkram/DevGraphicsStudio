import type { DevGraphicPost } from '../types/post';

const post21 = {
  title: 'TESTABLE CODE\nVS HOPEFUL\nCODE',
  highlightWord: 'TESTABLE',
  subtitle: 'Tests are easier when design gives you seams on purpose.',
  layout: 'comparison',
  quote: 'Testing pain is often architecture feedback.',
  postNumber: { current: 21, total: 24 },
  layoutData: {
    left: {
      title: 'Hopeful',
      body: ['Touches Android framework', 'Hides dependencies', 'Needs full app to verify'],
    },
    right: {
      title: 'Testable',
      body: ['Injects dependencies', 'Returns plain state', 'Can run in isolation'],
    },
    centerLabel: 'VS',
  },
} satisfies DevGraphicPost;

export default post21;
