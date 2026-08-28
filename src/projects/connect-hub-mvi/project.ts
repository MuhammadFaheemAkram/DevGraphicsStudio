import type { ProjectMeta } from '../../types/project';

export const connectHubMVIMeta: ProjectMeta = {
  id: 'connect-hub-mvi',
  name: 'ConnectHub MVI',
  template: 'v2',
  number: 12,
  tagline: 'The same app I already built, rewritten to find out what the architecture was doing.',
  description:
    'ConnectHub rebuilt in MVI. The engineering subject is unidirectional data flow — the Result type that makes a reducer pure, state changes that all have a return address, and an honest count of what the rewrite cost.',
  difficulty: 'Advanced',
  platform: 'Android',
  concepts: ['MVI', 'Reducers', 'Unidirectional Data Flow', 'Jetpack Compose', 'StateFlow'],
};
