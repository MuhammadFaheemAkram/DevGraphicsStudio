import { definePost } from '../../lib/factories';

export default definePost({
  title: 'BECOMING A\nBEGINNER\nAGAIN',
  highlightWord: 'BEGINNER',
  subtitle: 'The uncomfortable skill every senior engineer needs.',
  layout: 'quoteHero',
  quote: 'Experience changes how you learn. It never removes the need to learn.',
  layoutData: {
    heroStatement: 'Being a beginner again is not a weakness.',
    supportText: 'It is a skill senior engineers need to keep practicing.',
    points: ['Curiosity', 'Humility', 'Consistency'],
  },
});
