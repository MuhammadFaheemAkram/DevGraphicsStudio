import type { ProjectMeta } from '../../types/project';

/**
 * The finished learning series that started everything — 36 posts about
 * relearning Android with Kotlin, Compose, coroutines, and Flow.
 *
 * Renders on the V1 template: "Learning Journey" badge, no project badge, and
 * "Android Comeback Journey" in the footer.
 *
 * Numbering note: posts 1–24 were published as "x/24" before the series grew,
 * so those files keep an explicit `postNumber`. Posts 25 onward derive theirs
 * from list order and use `postTotal` below.
 */
export const androidComebackJourneyMeta: ProjectMeta = {
  id: 'android-comeback-journey',
  name: 'Android Comeback Journey',
  template: 'v1',
  seriesName: 'Android Comeback Journey',
  postTotal: 36,
  tagline: 'Relearning modern Android after eight years in mobile development.',
  description:
    'A 36-post series on returning to Android with Kotlin, Jetpack Compose, coroutines, and Flow — written as personal observations rather than tutorials.',
  platform: 'Android',
  concepts: ['Kotlin', 'Jetpack Compose', 'Coroutines', 'Flow', 'MVVM', 'Modern Architecture'],
};
