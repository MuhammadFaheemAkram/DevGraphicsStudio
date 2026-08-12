import { definePost } from '../../lib/factories';

// 7/10 — New post. Uses the calendarHeat layout. Grounded in the real
// calculateLearningStreak(): epoch-day bucketing by integer division, `now` as a
// default parameter, and a walk backwards from today that stops at the first gap.
export default definePost({
  title: 'WHAT COUNTS\nAS A STREAK?',
  highlightWord: 'STREAK',
  subtitle: 'A number everyone understands, until you have to define it in code.',
  layout: 'calendarHeat',
  quote: 'Every streak counter is a product decision wearing a number.',
  layoutData: {
    streakValue: '4',
    streakLabel: 'day streak',
    days: [
      { label: 'M', state: 'done' },
      { label: 'T', state: 'done' },
      { label: 'W', state: 'missed' },
      { label: 'T', state: 'done' },
      { label: 'F', state: 'done' },
      { label: 'S', state: 'done' },
      { label: 'S', state: 'today' },
    ],
    rules: [
      'One completed topic is enough to mark the day',
      'Days are epoch buckets — millis / dayMillis, no Calendar',
      'Walk backwards from today, stop at the first gap',
      'Miss today and it resets — this version does not forgive',
    ],
  },
  linkedinContent: `🔥 DevJourney — What Counts as a Streak?

"4 day streak." Everyone understands it instantly.

Then you try to implement it and discover it's a pile of product decisions wearing a number.

Here is the whole calculation in DevJourney:

fun calculateLearningStreak(
    completedAtValues: List<Long>,
    now: Long = System.currentTimeMillis(),
): Int {
    val dayMillis = TimeUnit.DAYS.toMillis(1)
    val completedDays = completedAtValues.map { it / dayMillis }.toSet()
    var cursorDay = now / dayMillis
    var streak = 0
    while (cursorDay in completedDays) { streak++; cursorDay-- }
    return streak
}

Three things in there are worth more than they look:

→ Integer division does the bucketing. millis / dayMillis turns any timestamp into a day number, so 9am and 11:58pm on the same date collapse to the same value. No Calendar, no date maths, and a Set makes the lookup O(1).

→ now is a default parameter. That one detail is what makes this testable. Tests pass a fixed timestamp and can check a 30-day streak, a single missed day, or a year boundary instantly — no waiting for real time, no changing the device clock. In Kotlin you get that for free; you don't need a whole Clock abstraction to make time injectable.

→ The walk stops at the first gap. Start at today, step back while each day is present. Simple, and it means the rule is readable in one line rather than buried in conditionals.

And one honest trade-off: dividing epoch millis buckets days in UTC, not the user's timezone. For a learner in UTC+13 the day rolls over at 11am local. It's a deliberate simplification for a demo — the fix is bucketing with the user's zone — but it's the kind of thing worth naming rather than pretending isn't there.

The decision I'd still argue about: this version resets if you haven't studied *today*. Should a streak break at midnight, or forgive the current day until it ends? Both are defensible. It's a product call, not a technical one — which is exactly my point.

🔗 GitHub link in the comments.

Should a streak break at midnight, or forgive the current day? 👇

#Android #AndroidDevelopment #Kotlin #JetpackCompose #MVVM #SoftwareArchitecture #ProductEngineering #OpenSource #MobileDevelopment #LearningInPublic`,
});
