import type { DevGraphicPost } from '../../../types/post';

const post09 = {
  template: 'v2',
  seriesName: 'Modern Android in Practice',
  projectName: 'ConnectHub',
  projectNumber: 2,

  title: 'WHAT I\nWOULD DO\nDIFFERENTLY',
  highlightWord: 'DIFFERENTLY',

  subtitle:
    'Every project teaches lessons that become the foundation of the next one.',

  layout: 'reflection',

  quote:
    "The goal of a portfolio project isn't perfection—it's measurable growth.",

  postNumber: {
    current: 9,
    total: 10,
  },

  layoutData: {
    statement:
      'Building ConnectHub improved both my Android skills and the way I approach software design.',
    points: [
      'Design for scalability earlier',
      'Increase test coverage',
      'Extract reusable UI components',
      'Prepare for real backend integration',
      'Think about modularization sooner',
    ],
  },

  linkedinContent: `💡 ConnectHub — What I'd Do Differently

Finishing a project is satisfying.

Looking back and identifying how you'd improve it is even more valuable.

Building ConnectHub taught me much more than how to implement features. It changed the way I think about designing Android applications.

If I started this project again today, I'd focus on a few improvements from the beginning:

- Design with modularization in mind as the feature set grows.
- Increase automated test coverage earlier instead of adding more tests near the end.
- Extract reusable Compose components sooner to reduce duplication.
- Make the data layer easier to swap with a real backend service.
- Improve dependency boundaries for even better scalability.

None of these are mistakes.

They're lessons that only become obvious after building something end-to-end.

That's why I enjoy creating learning projects.

Every project becomes a stepping stone to building the next one with a little more experience and a little more confidence.

In the final post of this series, I'll wrap up ConnectHub, share the complete open-source project, and talk about what's coming next.

The complete project is open source, and I'll share the GitHub repository in the comments.

#Android #AndroidDevelopment #JetpackCompose #Kotlin #MVVM #SoftwareArchitecture #OpenSource #LearningInPublic #ContinuousLearning`,
} satisfies DevGraphicPost;

export default post09;