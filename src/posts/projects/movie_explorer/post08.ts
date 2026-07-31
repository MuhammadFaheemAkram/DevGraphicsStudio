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
  linkedinContent: `Project 01 • Movie Explorer • Post 8/8

Movie Explorer started as a learning project.

It ended up changing how I think about Android development.

Here are the biggest lessons I took away:

* Architecture should make future changes easier, not make today’s code more complicated.
* ViewModels work best when they expose state instead of controlling the UI.
* Repositories make it possible to change data sources without affecting the rest of the app.
* Testing becomes much easier when responsibilities are clearly separated.
* Even a small project can demonstrate production-inspired engineering practices.

This project wasn’t about building the most feature-rich movie app.

It was about understanding how modern Android applications are structured and why those architectural decisions matter.

The complete source code is available on GitHub (link in the comments).

This wraps up Project 01.

In the next project, I’ll explore a different Android challenge and continue applying the same engineering principles in a new context.

#Android #AndroidDevelopment #JetpackCompose #Kotlin #MVVM #SoftwareArchitecture #OpenSource #LearningInPublic`
} satisfies DevGraphicPost;

export default post08;