import { definePost } from '../../lib/factories';

export default definePost({
  title: 'AI SPEEDS UP\nTHE WORK\nNOT JUDGMENT',
  highlightWord: 'AI',
  subtitle: 'The tool is powerful. The engineer still chooses the direction.',
  layout: 'pyramid',
  quote: 'AI can accelerate output. It cannot replace engineering taste.',
  layoutData: {
    levels: [
      { title: 'Context', description: 'The problem, constraints, and users' },
      { title: 'Prompting', description: 'Clear intent and useful examples' },
      { title: 'Review', description: 'Testing, trade-offs, and judgment' },
    ],
  },
});
