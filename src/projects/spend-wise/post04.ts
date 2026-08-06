import { definePost } from '../../lib/factories';

export default definePost({
  title: 'DERIVED\nNOT\nSTORED',
  highlightWord: 'DERIVED',
  subtitle:
    'A budget does not know how much you spent. The transactions do.',
  layout: 'decisionMatrix',
  quote:
    'Stored copies of calculated data drift. Calculations cannot.',
  layoutData: {
    question: 'Where should a budget’s "spent" amount live?',
    options: [
      {
        title: 'Stored column',
        pros: ['Fast to read'],
        cons: ['Goes stale on every edit', 'Two sources of truth'],
      },
      {
        title: 'Updated on write',
        pros: ['Fresh in theory'],
        cons: ['Every write path must remember', 'One missed path corrupts it'],
      },
      {
        title: 'Derived on read',
        pros: ['Cannot drift', 'Pure and testable'],
        cons: ['Recomputed on each emission'],
      },
    ],
    decision: 'Derive it from transactions. Account balances follow the same rule.',
  },
  linkedinContent: `📊 SpendWise — Never Store What You Can Calculate

Every budget screen has to answer one question: how much has been spent this month?

There are three ways to answer it, and I have got this wrong before.

Option 1 — Store "spent" in the budgets table
Fast to read. But the moment a transaction is edited, deleted, or recategorized, that number becomes a lie.

Option 2 — Update "spent" on every write
Correct in theory. In practice every future write path has to remember to update it. One forgotten path and the data drifts silently.

Option 3 — Derive it from transactions
Transactions become the single source of truth. Budget progress is calculated, never stored.

I chose option 3.

CalculateBudgetProgressUseCase takes budgets, categories, and transactions, then returns spent, remaining, progress, and an over-budget flag. Account balances work the same way: starting balance plus income minus expenses.

The trade-off is real. Those values are recomputed instead of read. For a personal finance dataset that costs microseconds.

What I get in return:

✅ Numbers that cannot disagree with each other
✅ One place to change a rule
✅ Pure functions, so a single unit test covers the whole calculation
✅ No data migration when the rule changes

Stored copies of derived data are one of the most common sources of bugs that look impossible in production.

🔗 SpendWise is open source. Link in the comments.

Where do you draw the line between deriving and caching? 👇

#Android #AndroidDevelopment #Kotlin #CleanArchitecture #SoftwareArchitecture #DomainModeling #MobileDevelopment #OpenSource #LearningInPublic`,
});
