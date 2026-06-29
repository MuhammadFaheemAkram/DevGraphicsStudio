import type { LinkedInPost } from '../types/post';

const post09 = {
  title: 'WHAT HAPPENS\nAFTER A USER\nTAPS',
  highlightWord: 'TAPS',
  subtitle: 'The tap is small. The path it triggers is the system.',
  layout: 'flow',
  quote: 'A button click should not become a hidden architecture diagram.',
  postNumber: { current: 9, total: 24 },
  layoutData: {
    steps: [
      { label: 'Tap' },
      { label: 'Intent' },
      { label: 'ViewModel' },
      { label: 'Repository' },
      { label: 'New State' },
      { label: 'UI' },
    ],
  },
} satisfies LinkedInPost;

export default post09;
