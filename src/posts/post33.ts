import type { DevGraphicPost } from '../types/post';

const post33 = {
  title: 'AI SPEEDS UP\nTHE WORK\nNOT JUDGMENT',
  highlightWord: 'AI',
  subtitle: 'The tool is powerful. The engineer still chooses the direction.',
  layout: 'pyramid',
  quote: 'AI can accelerate output. It cannot replace engineering taste.',
  postNumber: { current: 33, total: 36 },
  layoutData: {
    levels: [
      { title: 'Context', description: 'The problem, constraints, and users' },
      { title: 'Prompting', description: 'Clear intent and useful examples' },
      { title: 'Review', description: 'Testing, trade-offs, and judgment' },
    ],
  },
} satisfies DevGraphicPost;

export default post33;
