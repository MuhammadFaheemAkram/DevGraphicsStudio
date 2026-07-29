import type { DevGraphicPost } from '../../../types/post';

const post08 = {
  template: 'v2',
  seriesName: 'Modern Android in Practice',
  projectName: 'Movie Explorer',
  projectNumber: 1,

  title: 'LESSONS\nLEARNED',
  highlightWord: 'LEARNED',

  subtitle:
    'Building the project changed how I think about Android development.',

  layout: 'reflection',

  quote:
    'Every project should improve the way you build the next one.',

  postNumber: {
    current: 8,
    total: 8,
  },

  layoutData: {
    statement:
      'Movie Explorer taught me that good architecture is about clear responsibilities, not more layers.',

    points: [
      'Think architecture before features',
      'Keep UI focused on state',
      'Repositories simplify data management',
      'Testing improves design decisions',
      'Small projects can teach production practices',
    ],
  },
} satisfies DevGraphicPost;

export default post08;