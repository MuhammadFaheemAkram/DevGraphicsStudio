import type { DevGraphicPost } from '../types/post';

const post18 = {
  title: 'DESIGN FOR\nFAILURE\nFIRST',
  highlightWord: 'FAILURE',
  subtitle: 'Reliable apps are designed around the user, not the network.',
  layout: 'architecture',
  quote:
    'Offline-first is not about working without internet. It is about protecting the user experience.',
  postNumber: { current: 18, total: 24 },
  layoutData: {
    nodes: [
      'UI',
      'ViewModel',
      'Repository',
      'Local Cache',
      'Remote API',
    ],
  },
} satisfies DevGraphicPost;

export default post18;