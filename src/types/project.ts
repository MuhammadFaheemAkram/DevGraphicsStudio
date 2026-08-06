/**
 * Which canvas template a project's posts render with.
 *
 * - `v1` — the Android Comeback Journey template (learning-journey badge,
 *   journey series name in the footer, no project badge).
 * - `v2` — the engineering-portfolio template (portfolio badge plus the
 *   "Project NN / Name" badge in the top-right corner).
 */
export type PostTemplate = 'v1' | 'v2';

export type Difficulty = 'Beginner' | 'Intermediate' | 'Advanced';
export type Platform = 'Android' | 'iOS' | 'Cross-platform';

/**
 * Metadata that describes one series of posts — either the comeback journey or
 * a portfolio project. Defined once in `projects/<slug>/project.ts` and merged
 * into every post of that series, so post files never repeat series, project,
 * or numbering information.
 */
export interface ProjectMeta {
  /** Stable slug, e.g. "movie-explorer". Used in deep links (?project=). */
  id: string;
  /** Display name. For v2 this is also the top-right project badge label. */
  name: string;
  /** Canvas template used by every post in this series. */
  template: PostTemplate;

  /** Project sequence number (Project 01, 02, …). v2 only — drives the badge. */
  number?: number;

  /**
   * Footer series line. Defaults to BRAND.series for v2 projects and
   * BRAND.journeySeries for the v1 journey.
   */
  seriesName?: string;

  /**
   * Planned number of posts, used as `postNumber.total` when a series is still
   * in progress (e.g. 2 posts written of 7 planned). Defaults to the number of
   * posts in the project.
   */
  postTotal?: number;

  /** One-line hook used by the studio's project picker and docs. */
  tagline?: string;
  /** Longer summary — handy as the projectHero description default. */
  description?: string;

  /** Public links (rendered by project layouts when present). */
  github?: string;
  website?: string;

  /** Optional classification used for docs / future galleries. */
  difficulty?: Difficulty;
  platform?: Platform;
  concepts?: string[];
}
