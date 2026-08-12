import type { ProjectMeta } from '../../types/project';

export const momentumMeta: ProjectMeta = {
  id: 'momentum',
  name: 'Momentum',
  template: 'v2',
  number: 5,
  tagline: 'A habit tracker built to practise the parts of Android that live outside the app.',
  description:
    'A habit and productivity app whose real subject is platform integration — notification permission, user-owned channels, worker construction, and reminder timing.',
  difficulty: 'Advanced',
  platform: 'Android',
  concepts: ['WorkManager', 'Notification Channels', 'Hilt', 'Room', 'StateFlow', 'DataStore'],
};
