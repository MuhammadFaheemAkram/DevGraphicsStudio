import type { DevGraphicPost } from '../../../types/post';

const post07 = {
  template: 'v2',
  seriesName: 'Modern Android in Practice',
  projectName: 'ConnectHub',
  projectNumber: 2,

  title: 'STATE\nOVER\nEVENTS',
  highlightWord: 'STATE',

  subtitle:
    'Modern Android apps become simpler when the UI observes state instead of controlling it.',

  layout: 'comparison',

  quote:
    'When the UI becomes a reflection of state, bugs become easier to reason about.',

  postNumber: {
    current: 7,
    total: 10,
  },

  layoutData: {
    left: {
      title: 'Imperative UI',
      body: [
        'Update views manually',
        'Many UI callbacks',
        'State scattered everywhere',
        'Harder to debug',
      ],
    },

    right: {
      title: 'State-Driven UI',
      body: [
        'Single UI state',
        'StateFlow updates UI',
        'Predictable rendering',
        'Easy to test',
      ],
    },

    centerLabel: 'VS',
  },

  linkedinContent: `⚡ ConnectHub — Why I Chose State-Driven UI

One of the biggest lessons from building ConnectHub wasn't learning a new library.

It was learning to think differently about UI.

Instead of telling the screen what to update, the screen simply observes state.

The flow looks like this:

User Action
↓
ViewModel
↓
StateFlow
↓
Compose UI

Whenever the state changes, Compose automatically renders the latest UI.

That means:

- The UI doesn't contain business logic.
- Screen state has a single source of truth.
- Loading, success, empty, and error states are handled consistently.
- UI becomes easier to debug because every screen reflects its current state.
- ViewModels become much easier to unit test.

This approach changed how I think about Android development.

Instead of asking "Which view should I update?"

I now ask "What should the current state look like?"

That small mindset shift leads to simpler code and more predictable applications.

In the next post, I'll share how I tested ConnectHub and why testing each architectural layer separately gave me more confidence when adding new features.

The complete project is open source, and I'll share the GitHub repository in the comments.

#Android #AndroidDevelopment #JetpackCompose #Kotlin #StateFlow #MVVM #SoftwareArchitecture #OpenSource #MobileDevelopment #LearningInPublic`,
} satisfies DevGraphicPost;

export default post07;