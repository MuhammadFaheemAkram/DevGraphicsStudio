import type { ProjectMeta } from '../../types/project';

export const flagKitMeta: ProjectMeta = {
  id: 'flag-kit',
  name: 'FlagKit',
  template: 'v2',
  number: 11,
  tagline: 'A feature flag SDK, and five ways two builds disagreed about the same flag.',
  description:
    'Feature flags, staged rollouts and targeting, as a Gradle library module. The engineering subject is determinism — deterministic bucketing, targeting rules that fail closed, and what a default value actually promises.',
  difficulty: 'Advanced',
  platform: 'Android',
  concepts: ['Library Module', 'Feature Flags', 'Hashing', 'Room', 'SDK Design'],
};
