import type { ProjectMeta } from '../../types/project';

export const connectHubMeta: ProjectMeta = {
  id: 'connect-hub',
  name: 'ConnectHub',
  template: 'v2',
  number: 2,
  tagline: 'A production-inspired Android app built to explore scalable architecture.',
  description:
    'An open-source Android project that simulates a modern social platform while demonstrating scalable MVVM architecture, offline-first data flow, and feature-based organization.',
  difficulty: 'Advanced',
  platform: 'Android',
  concepts: ['Jetpack Compose', 'MVVM', 'Hilt', 'Room', 'StateFlow', 'DataStore'],
};
