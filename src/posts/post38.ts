import type { DevGraphicPost } from '../types/post';

const post38 = {
  template: 'v2',
  seriesName: 'Modern Android in Practice',
  projectName: 'Notes App',
  projectNumber: 1,
  title: 'THE NOTES APP\nTECH\nSTACK',
  highlightWord: 'STACK',
  subtitle: 'Every dependency earns a clear responsibility.',
  layout: 'techStack',
  quote: 'A stack becomes maintainable when each tool has one job to do well.',
  postNumber: { current: 2, total: 4 },
  layoutData: {
    categories: [
      { title: 'UI', technologies: ['Jetpack Compose', 'Material 3', 'Navigation'] },
      { title: 'State', technologies: ['ViewModel', 'StateFlow', 'Coroutines'] },
      { title: 'Architecture', technologies: ['MVVM', 'Repository', 'Use Cases'] },
      { title: 'Data', technologies: ['Room', 'DataStore', 'Kotlin Serialization'] },
      { title: 'DI', technologies: ['Hilt', 'KSP'] },
      { title: 'Quality', technologies: ['JUnit', 'Turbine', 'Compose UI Tests'] },
    ],
  },
} satisfies DevGraphicPost;

export default post38;
