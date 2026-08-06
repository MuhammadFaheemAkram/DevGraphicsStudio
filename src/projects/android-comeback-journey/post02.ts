import type { DevGraphicPost } from '../types/post';

const post02 = {
  title: 'ANDROID\n2018 VS\n2026',
  highlightWord: '2026',
  subtitle: 'The platform evolved far beyond new APIs.',
  layout: 'comparison',
  quote:
    'The biggest change was not the tools. It was the mindset.',
  postNumber: { current: 2, total: 24 },
  layoutData: {
    left: {
      title: 'Android 2018',
      body: [
        'Java',
        'XML',
        'Activities',
        'Fragments',
        'AsyncTask',
      ],
    },
    right: {
      title: 'Android 2026',
      body: [
        'Kotlin',
        'Compose',
        'Coroutines',
        'StateFlow',
        'Modern Architecture',
      ],
    },
    centerLabel: 'EVOLUTION',
  },
} satisfies DevGraphicPost;

export default post02;