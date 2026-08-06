import { definePost } from '../../lib/factories';

export default definePost({
  title: 'THE\nCOMEBACK\nCONTINUES',
  highlightWord: 'COMEBACK',
  subtitle: "Twenty-four posts later, the biggest lesson wasn't about Android—it was about continuous learning.",
  layout: 'reflection',
  quote:
    'The best engineers are not the ones who know everything. They are the ones who never stop learning.',
  postNumber: { current: 24, total: 24 },
  layoutData: {
    statement:
      'This journey started as an Android refresh. It became a reminder that growth begins the moment we choose to learn again.',
    points: [
      'Curiosity over comfort',
      'Principles over frameworks',
      'Learning never stops',
    ],
  },
});
