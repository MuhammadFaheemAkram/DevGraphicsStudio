import { definePost } from '../../lib/factories';

// 5/7 — NEW concept: "what time is 8am?" — computing an initial delay across
// midnight and time zones. Real: ReminderDelayCalculator. Distinct from P03's
// WorkManager post, which was about unique work + REPLACE policy.
export default definePost({
  title: 'WHAT TIME\nIS 8 AM?',
  highlightWord: '8 AM',
  subtitle: 'WorkManager takes a delay, not a time. Something has to do the conversion.',
  layout: 'flow',
  quote: 'Every scheduling API speaks in durations. Users think in clock times.',
  layoutData: {
    steps: [
      { label: 'User picks 8:00', detail: 'A wall-clock time, not a duration' },
      { label: 'Build today at 8:00', detail: 'In the device time zone' },
      { label: 'Already passed?', detail: 'Then move to tomorrow' },
      { label: 'target − now', detail: 'The initial delay, in millis' },
      { label: 'Enqueue with that delay', detail: 'WorkManager finally understands' },
    ],
  },
  linkedinContent: `⏰ Momentum — What Time Is 8 AM?

A user sets a habit reminder for 8:00. WorkManager has no idea what that means.

Scheduling APIs take a duration — "run this in N milliseconds". Users think in clock times — "remind me at 8". Converting between them sounds like one line and is quietly full of edge cases.

Momentum has a small ReminderDelayCalculator that does exactly this:

→ Build a Calendar for today at 8:00, in the device's time zone.
→ If that instant has already passed, add a day.
→ Return target − now as the initial delay.

Three things make it worth its own class:

→ The "already passed" branch is the whole feature. Set a reminder at 9am for 8am and a naive calculation produces a negative delay. WorkManager treats that as "run immediately", so the user gets an instant notification for a habit they haven't missed yet. That's the bug this exists to prevent.

→ Time zone is a parameter, not an assumption. It defaults to TimeZone.getDefault(), but taking it as an argument means a test can pin it. Same for "now". Two default parameters turn untestable clock code into a pure function — no mocking framework, no injection ceremony.

→ It returns a number, not a side effect. It doesn't enqueue anything. That makes the tricky part — the arithmetic — testable on its own, with the scheduling handled elsewhere.

That last split is the habit I keep applying: separate deciding from doing. The decision (what delay?) is pure and heavily tested. The action (enqueue it) is thin and boring.

An honest limitation worth naming: this computes the delay once, at scheduling time. If the user flies across time zones, the pending reminder still fires at the originally computed instant. Handling that properly means recomputing on time-zone change — a real feature, deliberately out of scope here.

🔗 GitHub link in the comments.

Clock times vs durations — where has that conversion bitten you? 👇

#Android #AndroidDevelopment #Kotlin #WorkManager #Testing #JetpackCompose #SoftwareArchitecture #OpenSource #MobileDevelopment #LearningInPublic`,
});
