import { definePost } from '../../lib/factories';

export default definePost({
  title: 'FLUTTER\nVS\nCOMPOSE',
  highlightWord: 'VS',
  subtitle: 'Two excellent frameworks with different strengths.',
  layout: 'comparison',
  quote:
        'Great engineers learn from multiple ecosystems.',
  postNumber: { current: 5, total: 24 },
  layoutData: {
        left: {
            title: 'Flutter',
            body: [
                'Cross Platform',
                'Hot Reload',
                'Widgets',
                'Single Codebase',
            ],
        },
        right: {
            title: 'Compose',
            body: [
                'Native Android',
                'Kotlin',
                'Platform APIs',
                'Modern Architecture',
            ],
        },
        centerLabel: 'COMPARE',
    },
});
