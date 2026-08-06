import type { DevGraphicPost } from '../types/post';

const post40 = {
  template: 'v2',
  seriesName: 'Modern Android in Practice',
  projectName: 'Notes App',
  projectNumber: 1,
  title: 'NOTES APP\nARCHITECTURE\nAT A GLANCE',
  highlightWord: 'ARCHITECTURE',
  subtitle: 'A single view of the boundaries that make future changes safer.',
  layout: 'projectOverview',
  quote: 'Architecture only helps when it makes the next product decision easier.',
  postNumber: { current: 4, total: 4 },
  layoutData: {
    folderTree: [
      { name: 'app', children: [{ name: 'feature', highlighted: true }, { name: 'core' }, { name: 'di' }] },
    ],
    architectureNodes: ['UI', 'ViewModel', 'Use Case', 'Repository', 'Remote'],
    techSummary: ['Compose', 'MVVM', 'Hilt', 'Room', 'Retrofit', 'Coroutines'],
    notes: [
      'Each feature owns its screen state and user events',
      'Use cases make product decisions explicit',
      'Remote and local sources stay behind a repository boundary',
    ],
  },
} satisfies DevGraphicPost;

export default post40;
