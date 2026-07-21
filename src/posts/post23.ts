import type { DevGraphicPost } from '../types/post';

const post23 = {
  title: 'IF I STARTED\nANDROID\nTODAY',
  highlightWord: 'TODAY',
  subtitle: "The learning roadmap I'd recommend after rebuilding my own Android foundation.",
  layout: 'timeline',
  quote:
    'Learn principles first. Frameworks will keep evolving.',
  postNumber: { current: 23, total: 24 },
  layoutData: {
    events: [
      {
        time: 'Step 1',
        title: 'Master Kotlin',
        body: 'Build strong language fundamentals before touching frameworks.',
      },
      {
        time: 'Step 2',
        title: 'Understand Android',
        body: 'Lifecycle, state, navigation, and the platform itself.',
      },
      {
        time: 'Step 3',
        title: 'Think in Compose',
        body: 'Learn declarative UI and state-driven development.',
      },
      {
        time: 'Step 4',
        title: 'Design Architecture',
        body: 'ViewModels, repositories, StateFlow, and clear responsibilities.',
      },
      {
        time: 'Step 5',
        title: 'Build Products',
        body: 'Real projects teach trade-offs, debugging, and engineering.',
      },
    ],
  },
} satisfies DevGraphicPost;

export default post23;