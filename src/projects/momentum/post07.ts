import { definePost } from '../../lib/factories';

// 7/7 — Closer. quoteHero (unused in Android P01–P04) so the series does not end
// on the reflection layout P04 used.
export default definePost({
  title: 'THE EDGES YOU\nDONT OWN',
  highlightWord: 'DONT OWN',
  subtitle: 'Every hard problem in this project lived outside my own code.',
  layout: 'quoteHero',
  quote: 'Inside your app you control everything. That is exactly why it teaches you the least.',
  layoutData: {
    heroStatement: 'The platform is a collaborator, not a library.',
    supportText:
      'It grants permission once, hands your notification settings to the user, builds your workers itself, and decides when your code runs. The only sane response is an interface at every edge.',
    points: ['Ask at the right moment', 'Offer a smaller switch', 'Assume it may run twice'],
  },
  linkedinContent: `✅ Momentum — The Edges You Don't Own

Six posts ago I said this was the first project that leaves my sandbox. Here's what that actually taught me.

In the first four projects, every bug was mine. Wrong state, wrong layer, wrong number — but reproducible, because I owned every line involved.

Momentum's hard problems all lived at the boundary:

→ Permission — a resource you spend once. Ask before the user understands why and the feature is gone. The fix wasn't code, it was timing.

→ Channels — the user owns your notification settings permanently, and you can never take that back. Three channels means they can mute the noisy one instead of silencing the whole app.

→ Worker construction — WorkManager builds your Worker, so Hilt can't. Dependency injection only reaches code whose construction you control, and every framework-instantiated class needs its own bridge.

→ Timing — scheduling APIs speak in durations, users think in clock times, and the conversion is where the edge cases live.

→ Idempotent rules — the only kind of work that's comfortable when the system decides whether you run once, twice, or never.

The thread through all of it: put an interface at every platform edge. View models and tests never touch NotificationManager or WorkManager. Production gets the Android implementation; tests get a fake that records what was asked.

The bigger shift in how I think: the platform isn't a library I call. It's a collaborator with its own priorities — battery, privacy, the user's attention — and my job is to make the app degrade gracefully when it says no.

That wraps Project 05 of "Modern Android in Practice".

Thanks to everyone following along. 🙏

🔗 GitHub link in the comments.

What's the platform constraint that most changed how you design? 👇

#Android #AndroidDevelopment #Kotlin #JetpackCompose #WorkManager #Notifications #SoftwareArchitecture #OpenSource #MobileDevelopment #LearningInPublic`,
});
