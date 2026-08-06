import type { DevGraphicPost } from '../../../types/post';

const post08 = {
  template: 'v2',
  seriesName: 'Modern Android in Practice',
  projectName: 'ConnectHub',
  projectNumber: 2,

  title: 'TESTING\nTHE\nAPP',
  highlightWord: 'TESTING',

  subtitle:
    'Confidence comes from testing architecture, not just individual functions.',

  layout: 'techStack',

  quote:
    'Good tests protect your architecture as your application grows.',

  postNumber: {
    current: 8,
    total: 10,
  },

  layoutData: {
    categories: [
      {
        title: 'Unit',
        technologies: [
          'Use Cases',
          'Repositories',
          'ViewModels',
        ],
      },
      {
        title: 'Flow',
        technologies: [
          'StateFlow',
          'Turbine',
          'Coroutines Test',
        ],
      },
      {
        title: 'Database',
        technologies: [
          'Room',
          'DAO Tests',
          'Fake Data',
        ],
      },
      {
        title: 'UI',
        technologies: [
          'Compose UI Test',
          'Navigation',
          'User Actions',
        ],
      },
      {
        title: 'Tools',
        technologies: [
          'JUnit',
          'MockK',
          'AndroidX Test',
        ],
      },
      {
        title: 'Goal',
        technologies: [
          'Fast',
          'Reliable',
          'Maintainable',
        ],
      },
    ],
  },

  linkedinContent: `🧪 ConnectHub — My Testing Strategy

Writing features is satisfying.

Keeping those features working as the project grows is where testing becomes valuable.

While building ConnectHub, I wanted testing to reflect the application's architecture rather than simply increase code coverage.

The project includes multiple testing layers:

- Unit tests for ViewModels, repositories, and use cases.
- Flow tests using Turbine to verify reactive streams.
- Room database tests for local persistence.
- Compose UI tests for user interactions and screen behaviour.

Each layer answers a different question:

- Does the business logic work?
- Does the state update correctly?
- Is local data stored as expected?
- Can users complete important flows?

Testing each layer independently made it much easier to refactor the project with confidence.

Instead of worrying that a small change might break another feature, I could rely on the tests to catch regressions early.

For me, testing isn't about chasing 100% coverage.

It's about building enough confidence to keep improving the architecture without fear.

In the final posts of this series, I'll share what I learned from building ConnectHub and what I'd improve if I were turning it into a production application.

The complete project is open source, and I'll share the GitHub repository in the comments.

#Android #AndroidDevelopment #JetpackCompose #Kotlin #Testing #JUnit #Compose #MVVM #SoftwareArchitecture #OpenSource #LearningInPublic`,
} satisfies DevGraphicPost;

export default post08;