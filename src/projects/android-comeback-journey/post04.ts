import type { DevGraphicPost } from '../types/post';

const post04 = {
  title: 'FROM XML\nTO\nCOMPOSE',
  highlightWord: 'COMPOSE',
  subtitle: 'The biggest change was learning a new way to think.',
  layout: 'comparison',
  quote:
    'Compose is not XML with Kotlin. It is a different UI paradigm.',
  postNumber: { current: 4, total: 24 },
  layoutData: {
    left: {
      title: 'Imperative UI',
      body: [
        'Find View',
        'Update View',
        'Refresh Layout',
      ],
    },
    right: {
      title: 'Declarative UI',
      body: [
        'Describe State',
        'Compose UI',
        'Automatic Updates',
      ],
    },
    centerLabel: 'MINDSET',
  },
} satisfies DevGraphicPost;

export default post04;