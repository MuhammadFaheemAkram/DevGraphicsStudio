import { definePost } from '../../lib/factories';

export default definePost({
  title: 'ANDROID SCREEN\nREVIEW\nCHECKLIST',
  highlightWord: 'CHECKLIST',
  subtitle: 'The small checks that keep screens maintainable.',
  layout: 'checklist',
  quote: 'A screen is easier to change when its responsibilities are visible.',
  layoutData: {
    heading: 'Before a screen is ready:',
    items: [
      'State has one owner',
      'Events have clear names',
      'Loading and errors are explicit',
      'UI does not fetch data directly',
      'Preview data is easy to create',
    ],
  },
});
