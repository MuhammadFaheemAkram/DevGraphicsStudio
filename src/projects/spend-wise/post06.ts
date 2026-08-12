import { definePost } from '../../lib/factories';

export default definePost({
  title: 'SQL OR\nKOTLIN?',
  highlightWord: 'KOTLIN',
  subtitle:
    'A finance app is mostly aggregation. Where that math runs is an architecture decision.',
  layout: 'comparison',
  quote:
    'Business rules deserve to live somewhere you can test without a device.',
  layoutData: {
    left: {
      title: 'SUM() IN SQL',
      body: [
        'Fast on large tables',
        'Rules hide in query strings',
        'Needs a device to test',
        'Hard to reuse across screens',
      ],
    },
    right: {
      title: 'AGGREGATE IN KOTLIN',
      body: [
        'Pure functions, plain JUnit',
        'Rules readable in one file',
        'Milliseconds, no emulator',
        'Same math feeds every screen',
      ],
    },
    centerLabel: 'VS',
    favorRight: true,
  },
  linkedinContent: `🧮 SpendWise — Should Aggregation Live in SQL or Kotlin?

A finance app is mostly aggregation: monthly totals, spending by category, income versus expense, top category, highest transaction.

Room can do all of that in SQL:

SELECT SUM(amount) FROM transactions
WHERE type = 'EXPENSE' GROUP BY categoryId

That is efficient, and on large datasets it is the right answer.

I still chose to aggregate in Kotlin. Here is the reasoning.

Aggregating in SQL:
- Efficient on large tables
- But the business rule lives inside a query string
- And verifying it requires an instrumented test on a device

Aggregating in Kotlin:
- Pure functions over domain models
- Runs in a plain JUnit test in milliseconds
- Reusable — the same function feeds the dashboard and the reports screen
- Readable by anyone who knows Kotlin, not only SQL

So the DAOs in SpendWise stay deliberately boring. They return rows as Flows. One file, FinanceAggregation.kt, turns those rows into a dashboard summary or a monthly report.

The honest trade-off: with hundreds of thousands of rows this decision flips and SQL wins. For a personal finance app it never gets close to mattering, so testability wins.

Naming the trade-off is the part that matters to me. "It depends" is not an answer. "Here is what I optimized for, and here is when I would change my mind" is.

🔗 SpendWise is open source. Link in the comments.

Do you aggregate in the query or in the code? 👇

#Android #AndroidDevelopment #Kotlin #Room #SoftwareArchitecture #Testing #CleanCode #MobileDevelopment #OpenSource #LearningInPublic`,
});
