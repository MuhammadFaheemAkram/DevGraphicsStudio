import type { ProjectMeta } from '../../types/project';

export const eventlyMeta: ProjectMeta = {
  id: 'evently',
  name: 'Evently',
  template: 'v2',
  number: 6,
  tagline: 'An event app about the moment a user stops browsing and commits.',
  description:
    'Discover, RSVP, and manage tickets. The engineering subject is modelling commitment — illegal states, bookings that produce artifacts, status that depends on the clock, and cancellation that keeps its history.',
  difficulty: 'Advanced',
  platform: 'Android',
  concepts: ['Jetpack Compose', 'MVVM', 'Room', 'Hilt', 'StateFlow', 'Domain Modelling'],
};
