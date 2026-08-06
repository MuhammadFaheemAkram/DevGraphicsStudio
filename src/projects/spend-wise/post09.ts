import { definePost } from '../../lib/factories';

export default definePost({
  title: 'WHEN THE\nAPP IS\nCLOSED',
  highlightWord: 'CLOSED',
  subtitle:
    'Recurring transactions are the one feature that has to work while nobody is looking.',
  layout: 'timeline',
  quote:
    'Design the boundary before the behaviour, and the behaviour becomes replaceable.',
  layoutData: {
    events: [
      {
        time: 'Saved',
        title: 'Rule becomes data',
        body: 'Frequency, next run date, and an enabled flag are stored in Room.',
      },
      {
        time: 'Queued',
        title: 'Unique work enqueued',
        body: 'One request per rule, keyed by its id, delayed until the next run date.',
      },
      {
        time: 'Edited',
        title: 'Existing work replaced',
        body: 'REPLACE policy prevents four edits from becoming four reminders.',
      },
      {
        time: 'Paused',
        title: 'Work cancelled',
        body: 'Disabling a rule cancels its queued work by name.',
      },
    ],
  },
  linkedinContent: `⏰ SpendWise — Reminders for When the App Is Closed

Rent, salary, subscriptions. Recurring transactions are the one feature in a finance app that has to work while nobody is looking.

That makes it a scheduling problem before it is a UI problem.

In SpendWise, each recurring rule is data first: a frequency (weekly or monthly), a next run date, and an enabled flag. When the rule is saved, a scheduler translates that data into background work:

- One unique work request per rule, keyed by its id
- An initial delay calculated from the next run date
- ExistingWorkPolicy.REPLACE, so editing a rule replaces its pending work instead of stacking duplicates
- Disabling a rule cancels the queued work by name

That third point is the one that bites people. Without unique work names, a user who edits one reminder four times gets four reminders.

One honest note: the worker itself is deliberately a stub in this project. It returns success and sends no notification.

That was intentional. The exercise was the seam — where scheduling decisions live, how work is keyed, and how it gets cancelled. Replacing the stub with a real notification is a one-file change, and no domain code moves.

That is usually the sign that a boundary is in the right place: you can swap the implementation without touching the rules around it.

🔗 SpendWise is open source. Link in the comments.

WorkManager, AlarmManager, or server-side scheduling — what is your default for recurring work? 👇

#Android #AndroidDevelopment #Kotlin #WorkManager #BackgroundWork #CleanArchitecture #MVVM #MobileDevelopment #OpenSource #LearningInPublic`,
});
