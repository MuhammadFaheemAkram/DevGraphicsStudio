import { definePost } from '../../lib/factories';

export default definePost({
  title: 'AI NEEDS\nSTRONG\nFUNDAMENTALS',
  highlightWord: 'AI',
  subtitle: 'The better your foundation, the more valuable AI becomes.',
  layout: 'pyramid',
  quote:
    'AI can accelerate implementation. Fundamentals drive engineering decisions.',
  postNumber: { current: 16, total: 24 },
  layoutData: {
    levels: [
      {
        title: 'Fundamentals',
        description: 'Kotlin • Android Lifecycle • Compose • Architecture',
      },
      {
        title: 'Engineering',
        description: 'State Management • Trade-offs • System Design',
      },
      {
        title: 'AI Acceleration',
        description: 'Generate • Refactor • Explore • Ship Faster',
      },
    ],
  },
});
