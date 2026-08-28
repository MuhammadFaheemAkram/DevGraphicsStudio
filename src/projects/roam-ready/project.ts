import type { ProjectMeta } from '../../types/project';

export const roamReadyMeta: ProjectMeta = {
  id: 'roam-ready',
  name: 'RoamReady',
  template: 'v2',
  number: 9,
  tagline: 'An offline-first travel guide, and what offline-first actually costs.',
  description:
    'Browse cities and places with no connection. The engineering subject is the local store as the single source of truth — cache freshness as a modelled value, sync as a single transaction, and being honest about which half of offline-first this actually solves.',
  difficulty: 'Advanced',
  platform: 'Android',
  concepts: ['Room', 'Flow', 'Offline-First', 'Coroutines', 'DataStore', 'Hilt'],
};
