import type { DevGraphicPost } from '../types/post';

const post26 = {
  title: 'WHERE SHOULD\nTHIS LOGIC\nLIVE?',
  highlightWord: 'LOGIC',
  subtitle: 'Architecture is often a placement decision.',
  layout: 'decisionMatrix',
  quote: 'Good architecture is knowing where decisions belong.',
  postNumber: { current: 26, total: 36 },
  layoutData: {
    question: 'Should loading logic live in UI, ViewModel, or Repository?',
    options: [
      {
        title: 'UI',
        pros: ['Easy to start'],
        cons: ['Hard to test', 'Couples UI and logic'],
      },
      {
        title: 'ViewModel',
        pros: ['Owns screen state', 'Testable'],
        cons: ['Can become too large'],
      },
      {
        title: 'Repository',
        pros: ['Owns data access'],
        cons: ['Should not know UI state'],
      },
    ],
    decision: 'Use ViewModel for screen state. Use Repository for data access.',
  },
} satisfies DevGraphicPost;

export default post26;
