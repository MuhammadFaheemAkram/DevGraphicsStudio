import type { ProjectMeta } from '../../types/project';

export const devJourneyMeta: ProjectMeta = {
  id: 'dev-journey',
  name: 'DevJourney',
  template: 'v2',
  number: 4,
  tagline: 'A learning hub for roadmaps, progress, notes, goals, and analytics.',
  description:
    'An offline-first Android learning platform — roadmaps, topic progress, notes, goals, challenges, resources, and analytics — built to practice modelling shipped content and personal progress as two different things.',
  difficulty: 'Advanced',
  platform: 'Android',
  concepts: ['Jetpack Compose', 'MVVM', 'Hilt', 'Room', 'StateFlow', 'WorkManager'],
};
