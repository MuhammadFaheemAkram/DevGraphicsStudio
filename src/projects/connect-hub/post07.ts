import { definePost } from '../../lib/factories';

// 7/7 — Closer. projectHero is used as an *opener* in the other projects, so
// closing on it keeps ConnectHub's own opener (statHighlight) distinct.
export default definePost({
  title: 'WHAT SCALE TEACHES',
  highlightWord: 'SCALE',
  subtitle: 'The problems that only appear once an app gets big enough.',
  layout: 'projectHero',
  quote: 'A small app teaches you the framework. A big one teaches you the trade-offs.',
  layoutData: {
    description:
      'ConnectHub is 12 features sharing one architecture, running entirely offline. Every hard part came from size — navigation that changes, events that replay, collection that never stops — not from any single screen.',
    techStack: ['Two Nav Graphs', 'Channel Effects', 'Lifecycle Collection', 'Manual Paging', 'Room', 'StateFlow'],
    features: ['Feed', 'Chat', 'Search', 'Bookmarks', 'Notifications', 'Profile'],
  },
  linkedinContent: `✅ ConnectHub — What Scale Teaches

Seven posts ago I said a bigger app surfaces problems a small one never does. Here's what that actually meant.

Every hard problem in ConnectHub came from size, not from any individual screen:

→ Navigation. With 12 features, "is the user signed in?" can't be answered in 12 places. Two graphs and one observed session own it, and everything else follows.

→ Events. Modelling a snackbar as state works perfectly until the first rotation. Separating one-time effects from state removed a whole class of ghost bugs.

→ Lifecycle. A screen the user can't see shouldn't be querying Room. collectAsStateWithLifecycle stopped being an optimisation and became my default.

→ Loading. "Refreshing" and "loading more" are different states, and a feed that conflates them feels broken even when it works.

None of these show up when you're building four screens. They're what you learn by building something big enough to break.

The other thing worth saying: I built this with fake APIs and no backend, and it made the architecture *more* honest, not less. With nothing to blame on the network, every problem left was a design problem.

That wraps Project 02 of "Modern Android in Practice". Next up: SpendWise — where the challenge stops being scale and starts being correctness.

Thanks to everyone following along. 🙏

🔗 GitHub link in the comments.

What problem did you only discover once your app got big? 👇

#Android #AndroidDevelopment #JetpackCompose #Kotlin #MVVM #SoftwareArchitecture #Coroutines #Room #OpenSource #LearningInPublic`,
});
