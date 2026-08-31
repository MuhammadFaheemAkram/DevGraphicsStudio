import type { Project } from '../types/post';
import { androidComebackJourney } from './android-comeback-journey';
import { movieExplorer } from './movie-explorer';
import { connectHub } from './connect-hub';
import { spendWise } from './spend-wise';
import { devJourney } from './dev-journey';
import { momentum } from './momentum';
import { evently } from './evently';
import { androidCleanStarter } from './android-clean-starter';
import { modularHub } from './modular-hub';
import { roamReady } from './roam-ready';
import { trackLite } from './track-lite';
import { flagKit } from './flag-kit';
import { noteMind } from './note-mind';
import { weatherNow } from './weather-now';
import { cryptoTracker } from './crypto-tracker';
import { photoGallery } from './photo-gallery';
import { connectHubMVI } from './connect-hub-mvi';

/**
 * The project registry — the single list the studio renders from, and the order
 * of the studio's first dropdown.
 *
 * To add a project:
 *   1. Copy `src/projects/_template` to `src/projects/<your-slug>`.
 *   2. Fill in `project.ts`, then write `post01.ts`, `post02.ts`, …
 *   3. Import its `index.ts` here and add it to the array below.
 *
 * Each entry decides its own canvas template through `meta.template`:
 * the journey renders V1, portfolio projects render V2.
 */
export const projects: Project[] = [
  androidComebackJourney,
  movieExplorer,
  connectHub,
  spendWise,
  devJourney,
  momentum,
  evently,
  androidCleanStarter,
  modularHub,
  roamReady,
  trackLite,
  flagKit,
  noteMind,
  weatherNow,
  cryptoTracker,
  photoGallery,
  connectHubMVI,
  // import { yourProject } from './your-project'; then add it here.
];

export const projectsById = new Map(projects.map((project) => [project.meta.id, project]));

/** Every resolved post across every project — handy for counts and tooling. */
export const allPosts = projects.flatMap((project) => project.posts);
