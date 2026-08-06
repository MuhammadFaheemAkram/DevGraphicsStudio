import type { DevGraphicPost } from '../types/post';

const post12 = {
  title: 'ANDROID\nVS\nFLUTTER',
  highlightWord: 'VS',
  subtitle: 'What each ecosystem does better from a mobile engineer’s perspective.',
  layout: 'comparison',
  quote:
    "The goal isn't choosing sides. It's learning from both ecosystems.",
  postNumber: { current: 12, total: 24 },
  layoutData: {
    left: {
      title: 'Android Strengths',
      body: [
        'Deep Platform Integration',
        'Mature Ecosystem',
        'Kotlin',
        'Native APIs',
        'Platform Guidance',
      ],
    },
    right: {
      title: 'Flutter Strengths',
      body: [
        'Cross-Platform',
        'Fast Iteration',
        'UI Portability',
        'Consistent Rendering',
        'Single Codebase',
      ],
    },
    centerLabel: 'TRADE-OFFS',
  },
} satisfies DevGraphicPost;

export default post12;