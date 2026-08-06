import { definePost } from '../../lib/factories';

export default definePost({
  title: 'SENIOR IS\nHOW YOU\nLEARN',
  highlightWord: 'LEARN',
  subtitle: 'Experience should make curiosity sharper, not smaller.',
  layout: 'quoteHero',
  quote: 'The best engineers stay teachable after they become trusted.',
  layoutData: {
    heroStatement: 'Seniority is not knowing everything.',
    supportText: 'It is knowing how to learn without pretending.',
    points: ['Ask Better Questions', 'Share Context', 'Keep Practicing'],
  },
});
