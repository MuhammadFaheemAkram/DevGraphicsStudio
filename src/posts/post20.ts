import type { DevGraphicPost } from '../types/post';

const post20 = {
  title: 'DATA FLOW\nIS THE MAP\nOF THE APP',
  highlightWord: 'FLOW',
  subtitle: 'If the map is unclear, every bug feels bigger.',
  layout: 'architecture',
  quote: 'A clean data flow is a debugging tool you design before the bug exists.',
  postNumber: { current: 20, total: 24 },
  layoutData: {
    nodes: ['Remote API', 'Data Source', 'Repository', 'ViewModel', 'UI State', 'Screen'],
  },
} satisfies DevGraphicPost;

export default post20;
