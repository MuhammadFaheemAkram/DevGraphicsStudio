import type { ProjectMeta } from '../../types/project';

export const weatherNowMeta: ProjectMeta = {
  id: 'weather-now',
  name: 'WeatherNow',
  template: 'v2',
  number: 14,
  tagline: 'The simplest app in the portfolio, and the one with the most boundaries.',
  description:
    'Current conditions and a short forecast from bundled JSON. The engineering subject is edges — which unit the domain stores, what an enum promises the wire, and who else is reading your screen.',
  difficulty: 'Beginner',
  platform: 'Android',
  concepts: ['Jetpack Compose', 'Coroutines', 'Hilt', 'DataStore', 'Localization'],
};
