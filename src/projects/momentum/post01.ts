import { definePost } from '../../lib/factories';

// 1/7 — Opener. Angle: the project where the app stops being self-contained.
// Avoids everything spent in Android P01–P04 (incl. P03's WorkManager post and
// P04's streak post).
export default definePost({
  title: 'MOMENTUM',
  highlightWord: 'MOMENTUM',
  subtitle: 'The first project where the hard part happens while the app is closed.',
  layout: 'projectHero',
  quote: 'Everything you own is easy. The interesting bugs live at the edges you do not control.',
  layoutData: {
    description:
      'A habit tracker on the surface. Underneath, it is about the parts of Android the app does not own — a permission you get to ask for once, notification channels the user controls forever, workers the framework builds for you, and reminder timing that has to survive time zones.',
    techStack: ['WorkManager', 'Notification Channels', 'Hilt', 'Room', 'StateFlow', 'DataStore'],
    features: ['Habits & Routines', 'Reminders', 'Daily Summary', 'Achievements', 'Analytics', 'Fully Offline'],
  },
  linkedinContent: `🚀 Project 05 — Momentum

The first four projects were entirely mine. Whatever went wrong, I had written it.

Momentum is the first one that leaves my sandbox — and that changes the kind of problem you get.

On the surface it's a habit tracker: habits, streaks, routines, goals, achievements. Underneath, almost every hard decision was about something Android owns and I don't:

→ A runtime permission you effectively get to ask for once. Get the timing wrong and the feature is dead.
→ Notification channels the user can retune or silence forever — and you cannot change them back.
→ Workers that WorkManager constructs itself, which quietly breaks normal constructor injection.
→ Reminder timing that has to answer "when is the next 8am?" across midnight and time zones.

That's a different discipline from anything in the first four projects. In-app, a bug is reproducible — you run it again. At the platform edge, the system decides when your code runs, whether it runs at all, and whether the user ever sees the result.

The engineering answer was the same every time: put an interface between my code and the platform, so features and tests never touch NotificationManager or WorkManager directly.

Over the next posts: the one-shot permission ask, why three notification channels beat one, why WorkManager needs its own factory, what time 8am actually is, and achievements as pure functions.

🔗 GitHub link in the comments.

What's the platform integration that's bitten you hardest? 👇

#Android #AndroidDevelopment #Kotlin #JetpackCompose #WorkManager #Notifications #SoftwareArchitecture #OpenSource #MobileDevelopment #LearningInPublic`,
});
