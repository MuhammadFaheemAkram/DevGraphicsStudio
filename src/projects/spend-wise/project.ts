import type { ProjectMeta } from '../../types/project';

export const spendWiseMeta: ProjectMeta = {
  id: 'spend-wise',
  name: 'SpendWise',
  template: 'v2',
  number: 3,
  /** 10-post series. Remove this line and the total follows the post count. */
  postTotal: 10,
  tagline: 'An offline-first finance tracker focused on real business logic.',
  description:
    'An offline-first personal finance tracker that manages transactions, budgets, accounts, reports, recurring payments, and financial insights on a modern MVVM architecture.',
  difficulty: 'Advanced',
  platform: 'Android',
  concepts: ['Jetpack Compose', 'MVVM', 'Room', 'Hilt', 'StateFlow', 'WorkManager'],
};
