import { definePost } from '../../lib/factories';

export default definePost({
  title: 'TEN FEATURES\nSIX RULES',
  highlightWord: 'RULES',
  subtitle:
    'The features are what users see. These rules are what I carry into the next project.',
  layout: 'checklist',
  quote:
    'Features ship once. The rules you learn keep shipping.',
  layoutData: {
    heading: 'What SpendWise taught me:',
    items: [
      'Money is a type, not a Double',
      'Never store what you can derive',
      'Aggregate where you can test it',
      'One immutable state per screen',
      'Validation is a rule, not a widget',
      'Name the trade-off, then choose',
    ],
  },
  linkedinContent: `✅ SpendWise — Ten Features, Six Rules

SpendWise is finished: dashboard, transactions, add/edit/delete, budgets, categories, accounts, reports, recurring transactions, settings, and about. Offline-first, tested, documented, open source.

But the features are not what I will carry into the next project. These six rules are.

1. Money is a type, not a Double
A ten-line domain type removed an entire category of currency bugs.

2. Never store what you can derive
Budget spend and account balances are calculated from transactions. Stored copies drift; calculations cannot.

3. Aggregate where you can test it
Pure Kotlin functions over domain models beat clever SQL when the rules matter more than the row count.

4. One immutable state per screen
Eleven inputs combined into a single state object is simpler than eleven variables kept in sync by hand.

5. Validation is a rule, not a widget
If it cannot be tested outside the UI, it is not finished.

6. Name the trade-off, then choose
Every rule above has a case where it is wrong. Knowing which case is the actual skill.

Three open-source projects in, here is the pattern I keep noticing: the architecture questions get easier, and the domain questions get harder. That feels like the right direction.

Movie Explorer taught me structure. ConnectHub taught me scale. SpendWise taught me that most of the difficulty in real apps is not Android at all — it is deciding what the rules are and where they belong.

🔗 SpendWise is open source. Link in the comments.

Which of these six would you argue with? Genuinely curious. 👇

#Android #AndroidDevelopment #Kotlin #JetpackCompose #CleanArchitecture #SoftwareArchitecture #DomainModeling #MobileDevelopment #OpenSource #LearningInPublic`,
});
