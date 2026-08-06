import type { SupportedLanguage } from './types/post';

/**
 * Single source of truth for the studio's identity.
 *
 * Everything that is *constant across every post* lives here — the footer
 * name/role/link, the header badges, and the default series names. Individual
 * projects may override `seriesName` in their `project.ts`.
 *
 * Changing your byline or re-branding a series? Edit this file only.
 */
export const BRAND = {
  /** Footer author name. */
  author: 'Faheem Akram',
  /** Footer role line. */
  role: 'Senior Mobile Developer | Tech Lead',
  /** Footer portfolio link. */
  website: 'faheem-flutter.vercel.app',

  /** Footer series line for V2 portfolio projects. */
  series: 'Modern Android in Practice',
  /** Footer series line for the V1 learning-journey template. */
  journeySeries: 'Android Comeback Journey',

  /** Top-left pill on the V2 portfolio template. */
  headerBadgeV2: 'Engineering Portfolio',
  /** Top-left pill on the V1 journey template. */
  headerBadgeV1: 'Learning Journey',
  /** Second pill — your standing credential, shown on both templates. */
  headerBadgeSecondary: '8 Years In Mobile Development',

  /** Default language for new Code layouts. */
  defaultLanguage: 'kotlin' as SupportedLanguage,
} as const;

export type Brand = typeof BRAND;
