import { definePost } from '../../lib/factories';

// 3/7 — NEW concept (Android-only, no iOS equivalent): notification channels as
// user-owned, permanent settings. Real: 3 channels in
// AndroidMomentumNotificationService.createNotificationChannels().
export default definePost({
  title: 'THREE CHANNELS,\nNOT ONE',
  highlightWord: 'THREE',
  subtitle: 'Channels hand your notification settings to the user — permanently.',
  layout: 'comparison',
  quote: 'One channel means the user can only turn everything off. Give them a smaller switch.',
  layoutData: {
    left: {
      title: 'ONE CHANNEL',
      body: [
        'Every alert in one bucket',
        'Nightly nudge annoys once',
        'User silences the app entirely',
        'Reminders die with it',
      ],
    },
    right: {
      title: 'THREE CHANNELS',
      body: [
        'Habit reminders',
        'Daily summary',
        'Missed habits',
        'Mute one, keep the rest',
      ],
    },
    centerLabel: 'VS',
    favorRight: true,
  },
  linkedinContent: `📢 Momentum — Three Channels, Not One

Notification channels are the Android API I appreciated most while building Momentum, because they encode something honest: the user owns your notification settings, not you.

Once you create a channel, you cannot change its importance. You cannot re-enable it. If the user sets it to silent, it stays silent until they say otherwise. Your app permanently loses that argument — by design.

Which makes the number of channels you create a real design decision.

Ship one channel called "Notifications" and you've given the user exactly one switch: everything, or nothing. The moment your daily summary annoys them at the wrong hour, the only tool they have is silencing the entire app — and your carefully-timed habit reminders die alongside it.

Momentum ships three:

→ Habit reminders — the scheduled nudge for a specific habit
→ Daily summary — one wrap-up of progress and streaks
→ Missed habits — the follow-up when something needs attention

Now a user who finds the summary noisy can mute that one channel and keep the reminders that actually help. They stay opted in to the valuable thing instead of nuking everything in frustration.

Two implementation notes worth knowing:

→ Channels are created once at startup and are idempotent — calling createNotificationChannels repeatedly is safe, so there's no "have I done this yet" state to track.
→ Give every channel a real description. It shows in system settings, and it's the only explanation the user ever gets for why the app wants to interrupt them.

The wider principle: when a platform gives users control, the design question stops being "how do I keep permission" and becomes "what's the smallest switch I can offer so they don't reach for the big one".

🔗 GitHub link in the comments.

How many notification channels does your app ship? 👇

#Android #AndroidDevelopment #Kotlin #Notifications #JetpackCompose #UXEngineering #ProductEngineering #OpenSource #MobileDevelopment #LearningInPublic`,
});
