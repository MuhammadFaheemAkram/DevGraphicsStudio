import { definePost } from '../../lib/factories';

export default definePost({
  title: 'ONE WRITE\nFIVE\nSCREENS',
  highlightWord: 'FIVE',
  subtitle:
    'Saving one transaction updates the dashboard, budgets, reports, and accounts — with no refresh calls.',
  layout: 'flow',
  quote:
    'When the database announces changes, no screen has to ask twice.',
  layoutData: {
    steps: [
      { label: 'Save transaction', detail: 'One insert into Room' },
      { label: 'Room re-emits', detail: 'Every DAO query returns a Flow' },
      { label: 'combine()', detail: 'Transactions + budgets + categories' },
      { label: 'Recalculate', detail: 'Totals, budget progress, balances' },
      { label: 'Screens update', detail: 'Collectors receive new state' },
    ],
  },
  linkedinContent: `🔄 SpendWise — One Write, Five Screens

Adding a single transaction to a finance app invalidates a lot of things:

→ the dashboard balance
→ the category breakdown
→ budget progress
→ account balances
→ the monthly report

The naive fix is to tell every screen to reload after saving. That is exactly how you end up with stale cards and refresh bugs.

SpendWise never does that. The write goes to Room, and Room announces the change.

Every DAO query returns a Flow, and the repository combines them:

combine(
  transactionDao.observeTransactions(),
  budgetDao.observeBudgetsForMonth(month),
  categoryDao.observeCategories(),
) { transactions, budgets, categories ->
  buildDashboardSummary(...)
}

So the chain becomes:

insert → Room re-emits → combine re-runs → totals recalculate → collectors receive new state

No event bus. No manual refresh. No screen asking whether something changed.

The database is the source of truth, and every derived screen is simply a subscriber to it.

This is the part of modern Android that took me longest to internalize after coming back from eight years in other frameworks. You don't push updates into the UI. You describe what the UI is made of, and let the data layer emit.

🔗 SpendWise is open source. Link in the comments.

Reactive streams or explicit refresh calls — which is your default? 👇

#Android #AndroidDevelopment #Kotlin #Coroutines #KotlinFlow #Room #JetpackCompose #MVVM #OpenSource #LearningInPublic`,
});
