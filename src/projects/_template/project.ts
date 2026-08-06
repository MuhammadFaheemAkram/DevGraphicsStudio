import type { ProjectMeta } from '../../types/project';

/**
 * Project metadata — defined once, merged into every post automatically.
 *
 * `template: 'v2'` gives you the portfolio canvas (portfolio badge plus the
 * "Project NN / Name" badge). Use `'v1'` only for a learning-journey series.
 * `seriesName` is optional: V2 inherits BRAND.series ("Modern Android in
 * Practice"), V1 inherits BRAND.journeySeries.
 */
export const templateProjectMeta: ProjectMeta = {
  id: 'template-project', // URL slug — used by ?project=<id>
  name: 'Template Project', // shown in the top-right project badge
  template: 'v2',
  number: 99, // Project 99 — set your real portfolio number
  // postTotal: 8,           // planned post count while the series is in progress
  tagline: 'One line describing what this project is.',
  description: 'A longer summary, useful as the projectHero description.',
  difficulty: 'Intermediate',
  platform: 'Android',
  concepts: ['Jetpack Compose', 'MVVM'],
};
