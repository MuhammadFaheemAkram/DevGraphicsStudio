import { definePost } from '../../lib/factories';

// 2/8 — Why ONE feature, not ten shallow examples. The slice is the proof.
export default definePost({
  title: 'ONE SLICE,\nEVERY LAYER',
  highlightWord: 'EVERY LAYER',
  subtitle: 'A starter kit earns trust by being complete once, not shallow everywhere.',
  layout: 'flow',
  quote: 'Ten half-examples teach nothing. One finished slice teaches the whole shape.',
  layoutData: {
    steps: [
      { label: 'FakeTaskApiService', detail: 'Behind a TaskApiService interface' },
      { label: 'TaskDao', detail: 'Room, returns a Flow' },
      { label: 'TaskRepositoryImpl', detail: 'The only place both sources meet' },
      { label: 'Use cases', detail: 'Observe, Add, Toggle, Delete, Refresh, Clear' },
      { label: 'TasksViewModel', detail: 'Exposes one StateFlow' },
      { label: 'TasksScreen', detail: 'Renders state, sends events' },
    ],
  },
  linkedinContent: `🪜 AndroidCleanStarter — One Slice, Every Layer

The temptation when building a starter kit is to demonstrate everything a little.

A Retrofit sample here. A Room sample there. A screen showing off the design system. Each one small, each one isolated, none of them connected.

I did the opposite. AndroidCleanStarter has one feature, Tasks, and it goes all the way down.

The full path:

→ FakeTaskApiService — behind a TaskApiService interface, so the fake is swappable
→ TaskDao — Room, returning a Flow
→ TaskRepositoryImpl — the only class that knows both sources exist
→ Use cases — ObserveTasks, AddTask, ToggleTaskCompletion, DeleteTask, RefreshTasks, ClearTasks
→ TasksViewModel — exposes exactly one StateFlow of UI state
→ TasksScreen — renders state, sends events back

Six stops. One feature. Nine use cases in the project total, and Tasks exercises six of them.

Why this beats ten shallow demos:

A vertical slice answers the question people actually have. Not "how do I use Room" — the docs cover that. The real question is "where does mapping live, who owns the interface, what does the ViewModel get injected, and what does adding a second feature look like?"

Only a complete slice answers that. Isolated samples let you dodge every hard boundary decision — and those decisions are the only thing a starter kit is really giving you.

There is a second benefit I did not expect. A complete slice is a template for the next feature in the literal sense. docs/TEMPLATE_USAGE.md tells you to add a feature in six steps, in the same order Tasks was built: domain behaviour, data sources, Hilt bindings, presentation, navigation, tests. You are not following an abstract recipe, you are copying a working example.

Next post: what happens to a single task on the way through those layers. It becomes four different types.

Open source — GitHub link in the comments.

Do you prefer one complete example or many small ones? 👇

#AndroidDev #Kotlin #JetpackCompose #CleanArchitecture #Room #SoftwareArchitecture #OpenSource #MobileDevelopment #AndroidDeveloper #LearningInPublic`,
});
