import type { ProjectMeta } from '../../types/project';

export const movieExplorerMeta: ProjectMeta = {
  id: 'movie-explorer',
  name: 'Movie Explorer',
  template: 'v2',
  number: 1,
  tagline: 'A production-inspired Compose app for browsing trending films.',
  description:
    'A fully offline-capable Android app — trending movies, search, favorites, and settings — built on a clean MVVM architecture with a swappable fake networking layer.',
  difficulty: 'Intermediate',
  platform: 'Android',
  concepts: ['Jetpack Compose', 'MVVM', 'Hilt', 'Room', 'StateFlow', 'DataStore'],
};
