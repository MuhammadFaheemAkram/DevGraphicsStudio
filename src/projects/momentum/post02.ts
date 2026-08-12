import { definePost } from '../../lib/factories';

// 2/7 — NEW concept (Android): POST_NOTIFICATIONS as a one-shot runtime
// permission. Verified in AndroidManifest + AndroidMomentumNotificationService.
export default definePost({
  title: 'YOU ONLY GET\nONE ASK',
  highlightWord: 'ONE ASK',
  subtitle: 'Since Android 13, notifications are a runtime permission — and users only answer once.',
  layout: 'pitfall',
  quote: 'Asking for permission is a product decision that happens to look like an API call.',
  layoutData: {
    trap: {
      title: 'Ask on first launch',
      body: 'The POST_NOTIFICATIONS dialog appears before the user knows what a reminder would even be for.',
    },
    consequence: {
      title: 'Two denials and it is over',
      body: 'Android stops showing the dialog. The request returns denied silently, and the only route back is app settings.',
    },
    fix: {
      title: 'Ask at the moment of value',
      body: 'Request when they switch on a reminder for a habit they just created — the one moment "allow" makes obvious sense.',
    },
    note: 'Same API call, wildly different acceptance rate. Timing is the whole feature.',
  },
  linkedinContent: `🔔 Momentum — You Only Get One Ask

Notifications used to be free on Android. Since Android 13 they're a runtime permission — POST_NOTIFICATIONS — and that changed them from a technical detail into a product decision.

The naive version, which I've shipped before, asks on first launch. The app opens and immediately: "Allow Momentum to send you notifications?"

The user has been in the app for four seconds. They have no habits. There is nothing to remind them about. A lot of them tap "Don't allow".

And then the system stops asking. After the user dismisses it, the request returns denied without showing anything — silently. Your only remaining route is sending them into app settings to flip a switch, which approximately nobody does. You didn't lose a dialog; you lost the feature.

So in Momentum the ask happens at the moment of value: the user has just created a habit and switched on a reminder for it. They've already told me they want to be reminded. The system dialog is now a formality confirming something they chose.

Two things that fell out of it:

→ The app has to work fully without permission. Every habit, streak, goal and achievement works with notifications off — reminders are a bonus, never a dependency. The notification service checks the permission before posting rather than assuming it.

→ The whole thing sits behind a MomentumNotificationService interface, so view models and tests never touch NotificationManager. Production gets the Android implementation; tests get a fake that just records what was asked.

The general lesson, and it isn't really about Android: some API calls are one-shot resources. Treat them like a budget and spend them when the user already wants what you're about to ask for.

🔗 GitHub link in the comments.

When do you ask for notification permission in your apps? 👇

#Android #AndroidDevelopment #Kotlin #JetpackCompose #Notifications #UXEngineering #ProductEngineering #OpenSource #MobileDevelopment #LearningInPublic`,
});
