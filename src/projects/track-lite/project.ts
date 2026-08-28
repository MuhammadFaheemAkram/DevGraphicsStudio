import type { ProjectMeta } from '../../types/project';

export const trackLiteMeta: ProjectMeta = {
  id: 'track-lite',
  name: 'TrackLite',
  template: 'v2',
  number: 10,
  tagline: 'An analytics SDK — the outbox the last project said it did not have.',
  description:
    'A Gradle library module other apps integrate. The engineering subject is being a library: a synchronous API over a coroutine engine, a durable Room queue, retry owned by WorkManager, and deciding what an SDK does when the host gets it wrong.',
  difficulty: 'Advanced',
  platform: 'Android',
  concepts: ['Library Module', 'Room', 'WorkManager', 'Coroutines', 'SDK Design'],
};
