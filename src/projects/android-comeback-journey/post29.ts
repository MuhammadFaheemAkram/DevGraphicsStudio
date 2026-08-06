import { definePost } from '../../lib/factories';

export default definePost({
  title: 'WHAT CLEAN\nARCHITECTURE\nIMPROVED',
  highlightWord: 'IMPROVED',
  subtitle: 'Not more layers. Better change management.',
  layout: 'metrics',
  quote: 'Architecture pays off when requirements change.',
  layoutData: {
    metrics: [
      { label: 'Testing', before: 'Difficult', after: 'Focused' },
      { label: 'UI Changes', before: 'Risky', after: 'Isolated' },
      { label: 'Data Logic', before: 'Scattered', after: 'Centralized' },
    ],
  },
});
