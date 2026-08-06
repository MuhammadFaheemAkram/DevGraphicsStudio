import type { DevGraphicPost } from '../../../types/post';

const post02 = {
  template: 'v2',
  seriesName: 'Modern Android in Practice',
  projectName: 'ConnectHub',
  projectNumber: 2,

  title: 'WHY THIS\nTECH\nSTACK?',
  highlightWord: 'STACK',

  subtitle:
    'Every technology was selected to solve a specific engineering problem.',

  layout: 'techStack',

  quote:
    'A good tech stack is a collection of responsibilities, not a collection of libraries.',

  postNumber: {
    current: 2,
    total: 10,
  },

  layoutData: {
    categories: [
      {
        title: 'UI',
        technologies: [
          'Jetpack Compose',
          'Material 3',
          'Navigation Compose',
        ],
      },
      {
        title: 'State',
        technologies: [
          'ViewModel',
          'StateFlow',
          'Coroutines',
        ],
      },
      {
        title: 'Architecture',
        technologies: [
          'MVVM',
          'Repository',
          'Use Cases',
        ],
      },
      {
        title: 'Data',
        technologies: [
          'Room',
          'DataStore',
          'Fake API',
        ],
      },
      {
        title: 'Dependency Injection',
        technologies: [
          'Hilt',
        ],
      },
      {
        title: 'Quality',
        technologies: [
          'JUnit',
          'Compose UI Tests',
          'DAO Tests',
        ],
      },
    ],
  },

  linkedinContent: `🛠️ ConnectHub — Why This Tech Stack?

When building ConnectHub, I didn't choose technologies because they were popular.

I chose them because each one solves a specific engineering problem.

Here's the thinking behind the stack:

- Jetpack Compose → Build UI with less boilerplate and clear state-driven rendering.
- ViewModel + StateFlow → Keep UI state predictable and lifecycle-aware.
- Coroutines → Simplify asynchronous work without callback chains.
- Repository Pattern → Separate business logic from data sources.
- Room → Provide a single local source of truth for cached data.
- DataStore → Persist lightweight settings and user session information.
- Hilt → Make dependencies explicit and simplify testing.
- Fake API Interfaces → Practice production-style architecture without requiring a real backend.
- JUnit & Compose UI Tests → Verify business logic and UI behavior with confidence.

One lesson I learned is that architecture isn't about using more libraries.

It's about assigning one clear responsibility to each layer so the application becomes easier to understand, maintain, and test.

In the next post, I'll walk through how I organized the project structure to keep a growing codebase manageable.

The complete project is open source, and I'll share the GitHub repository in the comments.

#Android #AndroidDevelopment #JetpackCompose #Kotlin #MVVM #SoftwareArchitecture #StateFlow #Room #Hilt #OpenSource #MobileDevelopment #LearningInPublic`,
} satisfies DevGraphicPost;

export default post02;