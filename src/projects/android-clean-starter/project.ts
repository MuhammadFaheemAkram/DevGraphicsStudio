import type { ProjectMeta } from '../../types/project';

export const androidCleanStarterMeta: ProjectMeta = {
  id: 'android-clean-starter',
  name: 'AndroidCleanStarter',
  template: 'v2',
  number: 7,
  tagline: 'A project whose only feature exists to be deleted.',
  description:
    'A clean-architecture starter kit for Compose apps. The engineering subject is reusability itself — one vertical slice that proves every layer, a Hilt graph declared in five files, and a sample feature designed to come out cleanly.',
  difficulty: 'Advanced',
  platform: 'Android',
  concepts: ['Jetpack Compose', 'Clean Architecture', 'Hilt', 'Room', 'StateFlow', 'DataStore'],
};
