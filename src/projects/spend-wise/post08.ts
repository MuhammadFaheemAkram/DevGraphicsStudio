import { definePost } from '../../lib/factories';

export default definePost({
  title: 'FORMS ARE\nBUSINESS\nRULES',
  highlightWord: 'RULES',
  subtitle:
    '"Amount must be greater than zero" is a business rule that happens to be typed on a screen.',
  layout: 'metrics',
  quote:
    'If your validation cannot be unit tested, it is not a rule yet. It is a hope.',
  layoutData: {
    metrics: [
      { label: 'Validation', before: 'Inline in the composable', after: 'One injected class' },
      { label: 'Field errors', before: 'A toast on save', after: 'Part of UI state' },
      { label: 'Navigation', before: 'Fired in recomposition', after: 'One-time sealed effect' },
      { label: 'Rotation', before: 'Errors disappear', after: 'State survives' },
    ],
  },
  linkedinContent: `✍️ SpendWise — A Form Is Business Rules, Not UI

"Amount must be greater than zero" is not a UI detail. It is a business rule that happens to be typed on a screen.

So in the Add Transaction flow, I pulled validation out of the composable entirely.

TransactionFormValidator is a small injected class. It takes the form state and returns one error per field: title, amount, category, account. Those errors then live in UI state — not in a toast, not in a local variable.

What changed compared to how I used to build forms:

Validation: inline in the composable → one testable class
Field errors: shown once on save → part of UI state
Navigation after save: triggered during recomposition → a one-time sealed effect
Rotation: errors vanish → state survives, because it lives in the ViewModel

That third line deserves attention. "Navigate back after saving" is not state. It must happen exactly once, so it is modelled explicitly:

sealed interface AddTransactionEffect {
  data object NavigateBack : AddTransactionEffect
  data class ShowSnackbar(val message: String) : AddTransactionEffect
}

State describes what the screen shows.
Effects describe what happens once.

Mixing the two is how you end up navigating twice, or showing the same snackbar after every recomposition.

The practical payoff: form validation is now covered by unit tests that never launch an Activity, and the composable's only job is to render errors it was handed.

🔗 SpendWise is open source. Link in the comments.

Where does form validation live in your projects — the screen, the ViewModel, or the domain? 👇

#Android #AndroidDevelopment #Kotlin #JetpackCompose #MVVM #CleanArchitecture #Testing #MobileDevelopment #OpenSource #LearningInPublic`,
});
