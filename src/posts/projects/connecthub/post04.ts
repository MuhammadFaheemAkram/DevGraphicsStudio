import type { DevGraphicPost } from '../../../types/post';

const post04 = {
  template: 'v2',
  seriesName: 'Modern Android in Practice',
  projectName: 'ConnectHub',
  projectNumber: 2,

  title: 'DATA\nFLOW',
  highlightWord: 'FLOW',

  subtitle:
    'Every user action follows a predictable path through the application.',

  layout: 'projectOverview',

  quote:
    'Good architecture is not about adding layers—it is about making every layer responsible for one thing.',

  postNumber: {
    current: 4,
    total: 10,
  },

  layoutData: {
    folderTree: [
      {
        name: 'feature',
        highlighted: true,
        children: [
          { name: 'feed' },
          { name: 'chat' },
          { name: 'profile' },
        ],
      },
    ],

    architectureNodes: [
      'Compose UI',
      'ViewModel',
      'Use Case',
      'Repository',
      'Room / Fake API',
    ],

    techSummary: [
      'Compose',
      'MVVM',
      'StateFlow',
      'Room',
      'Hilt',
      'Coroutines',
    ],

    notes: [
      'UI only renders state and forwards user actions.',
      'ViewModel coordinates business logic without owning data.',
      'Repository decides whether data comes from local or remote sources.',
    ],
  },

  linkedinContent: `🔄 ConnectHub — Understanding the Data Flow

One of the biggest mindset shifts in modern Android development is treating the UI as a consumer of state rather than a place where business logic lives.

In ConnectHub, every user interaction follows the same path:

UI
↓
ViewModel
↓
Use Case
↓
Repository
↓
Room or Fake API

Each layer has a single responsibility:

- Compose UI displays state and forwards user actions.
- ViewModel manages screen state using StateFlow.
- Use Cases contain business rules for a specific action.
- Repository coordinates local and remote data sources.
- Room and the Fake API provide the actual data.

This predictable flow has several advantages:

- Easier to debug because every action follows the same path.
- Simpler unit testing since each layer can be tested independently.
- Better scalability because responsibilities don't overlap.
- UI remains focused on rendering instead of making decisions.

Keeping this flow consistent made it much easier to add features like authentication, bookmarks, chat, notifications, and offline caching without constantly refactoring existing code.

In the next post, I'll explain why I used a Fake API and how it helped me build production-style architecture without relying on a real backend.

The complete project is open source, and I'll share the GitHub repository in the comments.

#Android #AndroidDevelopment #JetpackCompose #Kotlin #MVVM #StateFlow #RepositoryPattern #SoftwareArchitecture #OpenSource #MobileDevelopment #LearningInPublic`,
} satisfies DevGraphicPost;

export default post04;