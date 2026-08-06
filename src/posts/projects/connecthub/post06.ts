import type { DevGraphicPost } from '../../../types/post';

const post06 = {
  template: 'v2',
  seriesName: 'Modern Android in Practice',
  projectName: 'ConnectHub',
  projectNumber: 2,

  title: 'OFFLINE\nFIRST\nDATA',
  highlightWord: 'OFFLINE',

  subtitle:
    'Local storage and remote data work together instead of competing.',

  layout: 'architecture',

  quote:
    'The best network request is the one your user never has to wait for.',

  postNumber: {
    current: 6,
    total: 10,
  },

  layoutData: {
    left: {
      title: 'Remote Layer',
      items: [
        'Fake API',
        'Network Models',
        'Simulated Delay',
        'Error Handling',
      ],
    },

    center: 'Repository',

    right: {
      title: 'Local Layer',
      items: [
        'Room Database',
        'DataStore',
        'Cached Data',
        'User Settings',
      ],
    },
  },

  linkedinContent: `📦 ConnectHub — Building an Offline-First App

One lesson I learned while building ConnectHub is that users shouldn't have to think about where their data comes from.

Instead of choosing between local storage and a remote source, I designed the project so both work together.

Here's how the responsibilities are divided:

- Fake API provides fresh data and simulates network behavior.
- Room stores information that should remain available offline.
- DataStore persists lightweight preferences such as user session, theme, and settings.
- The Repository coordinates both sources and decides what the UI receives.

This approach has several advantages:

- The UI doesn't care where data comes from.
- Cached content remains available even without a network connection.
- Business logic stays inside the repository instead of spreading across the app.
- Replacing the Fake API with a real backend would require minimal changes.

Separating responsibilities this way makes the project easier to maintain and much closer to how production Android applications are structured.

In the next post, I'll explain how StateFlow helps keep the UI reactive while maintaining a single source of truth for screen state.

The complete project is open source, and I'll share the GitHub repository in the comments.

#Android #AndroidDevelopment #JetpackCompose #Kotlin #Room #DataStore #MVVM #RepositoryPattern #OfflineFirst #SoftwareArchitecture #OpenSource #LearningInPublic`,
} satisfies DevGraphicPost;

export default post06;