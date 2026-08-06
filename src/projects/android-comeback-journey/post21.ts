import type { DevGraphicPost } from '../types/post';

const post21 = {
  title: 'IS YOUR\nVIEWMODEL\nTOO BIG?',
  highlightWord: 'VIEWMODEL',
  subtitle: 'Five signs your ViewModel is taking on too many responsibilities.',
  layout: 'checklist',
  quote:
    'A ViewModel should coordinate responsibilities, not accumulate them.',
  postNumber: { current: 21, total: 24 },
  layoutData: {
    heading: 'Warning signs to watch for:',
    items: [
      'Handles network calls directly',
      'Contains business rules',
      'Knows navigation details',
      'Formats UI and domain data together',
      'Becomes difficult to unit test',
    ],
  },
} satisfies DevGraphicPost;

export default post21;