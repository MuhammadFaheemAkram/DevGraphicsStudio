import type { DevGraphicPost } from '../types/post';

const post15 = {
  title: 'MY\nVIEWMODEL\nCHECKLIST',
  highlightWord: 'VIEWMODEL',
  subtitle: 'Five principles that completely changed how I design Android screens.',
  layout: 'checklist',
  quote:
    'A ViewModel becomes clean when its responsibility is crystal clear.',
  postNumber: { current: 15, total: 24 },
  layoutData: {
    heading: 'Before I consider a ViewModel "clean"...',
    items: [
      '✓ Exposes immutable UI State',
      '✓ Handles UI Events only',
      '✓ Delegates data work to Repository',
      '✓ Contains no Android View references',
      '✓ Can be tested independently',
    ],
  },
} satisfies DevGraphicPost;

export default post15;