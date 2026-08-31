import type { ProjectMeta } from '../../types/project';

export const cryptoTrackerMeta: ProjectMeta = {
  id: 'crypto-tracker',
  name: 'CryptoTracker',
  template: 'v2',
  number: 15,
  tagline: 'A market that never stops moving, and one StateFlow everything hangs off.',
  description:
    'A live crypto market, watchlist, coin charts and a portfolio that revalues on every tick. The engineering subject is reactive streams — a simulated price engine, change detection with scan, and state that is derived rather than maintained.',
  difficulty: 'Advanced',
  platform: 'Android',
  concepts: ['Flow', 'StateFlow', 'Coroutines', 'Room', 'Compose'],
};
