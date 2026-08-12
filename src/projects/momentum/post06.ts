import { definePost } from '../../lib/factories';

// 6/7 — NEW concept: rules as a pure function + idempotency, which is what makes
// them safe for a background Worker. Real: EvaluateAchievementRulesUseCase
// returns Set<String> of satisfied ids; AchievementCheckWorker runs it.
export default definePost({
  title: 'ACHIEVEMENTS ARE\nPURE FUNCTIONS',
  highlightWord: 'PURE',
  subtitle: 'The badge is data. The rule is a function. Neither knows the other exists.',
  layout: 'checklist',
  quote: 'Anything a Worker runs must be safe to run twice, or a hundred times.',
  layoutData: {
    heading: 'What makes the achievement engine safe:',
    items: [
      'One use case takes habits, completions and a score',
      'It returns a Set of satisfied ids — no side effects',
      'No repository writes, no notifications, no clock',
      'Unlocking is idempotent: already unlocked is a no-op',
      'So AchievementCheckWorker can re-run it any time',
    ],
  },
  linkedinContent: `🏅 Momentum — Achievements Are Pure Functions

Achievements look like a small feature and turn into a mess quickly, because the natural instinct is to check them where they happen.

Complete a habit → check if that was the 100th. Streak hits 7 → check the 7-day badge. Consistency updates → check productivity master. Now unlock logic is smeared across every mutation in the app, and each one has to remember which badges it might have affected.

Momentum inverts it. There is no "check on write". There is one use case that takes the world and returns what's true about it:

operator fun invoke(
    habits: List<Habit>,
    completions: List<HabitCompletion>,
    consistencyScore: Float,
): Set<String>

It counts completions, finds the best streak across habits, compares against thresholds, and returns the set of satisfied achievement ids. That's all. No repository writes, no notifications, no clock, no knowledge of what triggered it.

Three properties fall out, and the third is the one that matters:

→ Data and logic are separate. Room owns titles, descriptions and unlocked state; the rules own only the conditions. Adding a badge without a rule just means it never auto-unlocks — a safe default rather than a crash.

→ It's trivially testable. Build three lists, assert a Set. No database, no coroutine test rule, no mocking.

→ Unlocking is idempotent. Already unlocked is a no-op. That single property is what makes the whole thing safe to run from a Worker — AchievementCheckWorker can re-evaluate every rule on every run, and nothing double-fires or re-notifies.

That's the connection back to background work. A Worker might run twice, late, or not at all — retries and constraints are part of the deal. The only work that's comfortable there is work that's safe to repeat.

Idempotency isn't a purity exercise. It's what lets you stop caring exactly when your code runs.

🔗 GitHub link in the comments.

Where do you evaluate rules like this — on write, or on read? 👇

#Android #AndroidDevelopment #Kotlin #WorkManager #DomainModeling #SoftwareArchitecture #Testing #OpenSource #MobileDevelopment #LearningInPublic`,
});
