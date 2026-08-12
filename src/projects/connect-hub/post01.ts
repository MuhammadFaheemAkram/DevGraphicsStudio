import { definePost } from '../../lib/factories';

// 1/7 — Opener. statHighlight (new layout) so the flagship does not open on the
// same projectHero card Movie Explorer used. Counts are real from the repo.
export default definePost({
  title: 'A COMPLETE SOCIAL APP',
  highlightWord: 'COMPLETE',
  subtitle: 'Feed, chat, search, notifications, profiles — and no backend anywhere.',
  layout: 'statHighlight',
  quote: 'Small apps teach you the framework. Big ones teach you where it bends.',
  layoutData: {
    stats: [
      { value: '12', label: 'Features' },
      { value: '40', label: 'Use Cases' },
      { value: '5', label: 'Fake APIs' },
      { value: '47', label: 'Tests' },
    ],
    points: ['Runs fully offline', 'No API keys', 'One consistent architecture'],
  },
  linkedinContent: `🚀 Project 02 — ConnectHub

Movie Explorer was four screens. It taught me how the pieces fit together.

ConnectHub is a complete social app — and it taught me what happens when there are a lot of pieces.

What's inside:

→ 12 features — feed, chat, search, bookmarks, notifications, profile, auth and more
→ 40 use cases
→ 5 fake API services standing in for a backend
→ 47 tests across unit, Flow and Compose UI
→ Zero API keys. It runs entirely offline.

But the count isn't the interesting part. A bigger app surfaces problems a small one never does:

→ A navigation graph that has to change based on who's signed in.
→ A "show this message once" event that keeps firing every time the screen rotates.
→ A Flow that keeps collecting while the app is in the background, quietly draining battery.
→ A chat that has to feel alive when nothing real is happening.

None of those are "add another screen" problems. They're the ones that make you actually think about Android.

Over the next posts I'll go through them one at a time — two navigation graphs, why events are not state, lifecycle-aware collection, chat choreography, and a feed that never ends.

🔗 Source code on GitHub — link in the comments.

What was the first project where scale changed how you had to build? 👇

#Android #AndroidDevelopment #JetpackCompose #Kotlin #MVVM #SoftwareArchitecture #Coroutines #OpenSource #MobileDevelopment #LearningInPublic`,
});
