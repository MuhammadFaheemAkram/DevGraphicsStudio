import type { DevGraphicPost } from '../types/post';

const post01 = {
  title: 'WHY I AM\nCOMING BACK TO\nANDROID',
  highlightWord: 'ANDROID',
  subtitle: 'Refreshing my Android skills after eight years in mobile development.',
  layout: 'reflection',
  quote:
    'Sometimes the best investment in your career is becoming a beginner again.',
  postNumber: { current: 1, total: 24 },
  layoutData: {
    statement: 'I am not starting over.\nI am rebuilding with modern Android.',
    points: [
      'Kotlin',
      'Jetpack Compose',
      'Modern Architecture',
    ],
  },
} satisfies DevGraphicPost;

export default post01;