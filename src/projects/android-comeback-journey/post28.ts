import { definePost } from '../../lib/factories';

export default definePost({
  title: 'MY VIEWMODEL\nCHECKLIST',
  highlightWord: 'VIEWMODEL',
  subtitle: 'Rules that keep screen logic maintainable.',
  layout: 'checklist',
  quote: 'A ViewModel becomes clean when its responsibility is clear.',
  layoutData: {
    heading: 'Before I call a ViewModel clean:',
    items: [
      'It exposes UI state',
      'It handles user events',
      'It does not know UI widgets',
      'It delegates data work',
      'It is easy to test',
    ],
  },
});
