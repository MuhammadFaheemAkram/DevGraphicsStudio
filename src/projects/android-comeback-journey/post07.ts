import type { DevGraphicPost } from '../types/post';

const post07 = {
  title: 'DATA\nCLASSES\nSIMPLIFIED',
  highlightWord: 'DATA',
  subtitle: 'Less boilerplate. Better readability.',
  layout: 'comparison',
  quote:
    'Cleaner code lets you focus on business logic.',
  postNumber: { current: 7, total: 24 },
  layoutData: {
    left: {
      title: 'Java',
      body: [
        'Constructor',
        'Getter',
        'Setter',
        'equals()',
        'hashCode()',
      ],
    },
    right: {
      title: 'Kotlin',
      body: [
        'data class',
        'Generated Methods',
        'Readable',
      ],
    },
    centerLabel: 'LESS CODE',
  },
} satisfies DevGraphicPost;

export default post07;