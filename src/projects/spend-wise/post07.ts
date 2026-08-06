import { definePost } from '../../lib/factories';

export default definePost({
  title: 'ELEVEN FLOWS\nONE STATE',
  highlightWord: 'ONE',
  subtitle:
    'A search field, five filters and four sort options — combined into a single immutable state object.',
  layout: 'code',
  quote:
    'Stop writing code that updates the list. Write code that describes it.',
  layoutData: {
    language: 'kotlin',
    filename: 'TransactionsViewModel.kt',
    code: `val uiState = combine(
    observeTransactionsUseCase(),
    observeCategoriesUseCase(),
    observeAccountsUseCase(),
    searchQuery,
    selectedType,
    selectedCategoryId,
    selectedAccountId,
    selectedDateRange,
    sortOption,
    isRefreshing,
    errorMessage,
) { /* search → filter → sort */ }`,
    caption: 'Every selection is a flow. The visible list is derived, never mutated.',
  },
  linkedinContent: `🧩 SpendWise — Eleven Flows, One State Object

The transactions screen has a search field, five filters, four sort options, pull to refresh, and error handling.

That is a lot of moving parts. The way I would have built it years ago: a handful of mutable variables plus a filtered list I keep in sync by hand.

Instead, every selection is its own small flow, and the screen state is derived from all of them at once.

Inside that combine, the visible list is produced by three pure use cases, chained:

search → filter → sort

Each takes a list and returns a list. No internal state. Each testable on its own.

What this buys me:

✅ The visible list can never disagree with the filters
✅ Adding a filter is one flow plus one argument — not a schema change
✅ The UI holds zero business logic; it renders one immutable state
✅ Every combination is reproducible in a unit test

There is a detail worth stealing here: the filter selections are MutableStateFlow, but the list is not stored anywhere. It only exists as a function of the inputs. There is no second copy to keep correct.

The mental shift is small but total. I stopped writing code that updates the list, and started writing code that describes what the list is.

🔗 SpendWise is open source. Link in the comments.

How do you handle screens with many filters — one state object, or separate pieces of state? 👇

#Android #AndroidDevelopment #Kotlin #KotlinFlow #StateFlow #JetpackCompose #MVVM #MobileDevelopment #OpenSource #LearningInPublic`,
});
