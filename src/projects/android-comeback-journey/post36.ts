import type { DevGraphicPost } from '../types/post';

const post36 = {
  title: 'SERVICE OR\nUSE CASE\nBOUNDARY?',
  highlightWord: 'BOUNDARY',
  subtitle: 'Architecture decisions get easier when responsibilities are named.',
  layout: 'decisionMatrix',
  quote: 'A boundary is useful only when it protects the next change.',
  postNumber: { current: 36, total: 36 },
  layoutData: {
    question: 'Should this behavior live in a service, use case, or controller?',
    options: [
      {
        title: 'Controller',
        pros: ['Close to request'],
        cons: ['Easy to overload', 'Harder to reuse'],
      },
      {
        title: 'Service',
        pros: ['Reusable behavior', 'Good integration point'],
        cons: ['Can become vague'],
      },
      {
        title: 'Use Case',
        pros: ['Names intent', 'Easy to test'],
        cons: ['Needs clear scope'],
      },
    ],
    decision: 'Use cases own application intent. Services support reusable capabilities.',
  },
} satisfies DevGraphicPost;

export default post36;
