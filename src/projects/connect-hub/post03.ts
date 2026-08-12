import { definePost } from '../../lib/factories';

// 3/7 — The standout Android concept: one-time events vs state. Real code uses
// `sealed interface *Effect` + Channel in 5 view models.
export default definePost({
  title: 'EVENTS ARE NOT STATE',
  highlightWord: 'NOT STATE',
  subtitle: 'Put a snackbar in your UI state and it fires again every rotation.',
  layout: 'pitfall',
  quote: 'State is what the screen is. An event is something that happened once.',
  layoutData: {
    trap: {
      title: 'errorMessage in UiState',
      body: 'Navigation and snackbars modelled as fields on the same StateFlow as everything else.',
    },
    consequence: {
      title: 'It replays forever',
      body: 'Rotate the phone and the view model re-emits its last state — so the snackbar shows again, and the navigation fires twice.',
    },
    fix: {
      title: 'A Channel of Effects',
      body: 'sealed interface LoginEffect sent through a Channel. Consumed exactly once, never replayed.',
    },
    note: 'StateFlow is a value you can re-read. A one-time effect must not be.',
  },
  linkedinContent: `⚡ ConnectHub — Events Are Not State

This is the Android bug almost everyone writes once.

You have a login screen. On success you want to navigate; on failure you want a snackbar. The obvious move is to put them in your UI state:

data class LoginUiState(
  val generalError: String? = null,
  val navigateToHome: Boolean = false
)

It works. Until someone rotates the phone.

StateFlow holds a value and replays it to every new collector. A configuration change creates a new collector — so the last state comes straight back. The snackbar shows again. The navigation fires a second time. And you end up writing "consumed" flags to paper over it.

The real problem is a category error: you modelled something that happened *once* as something that *is*.

The fix in ConnectHub is a separate channel for one-time effects:

sealed interface LoginEffect {
  data object NavigateToHome : LoginEffect
  data class ShowSnackbar(val message: String) : LoginEffect
}

The view model sends effects through a Channel; the UI collects them in a LaunchedEffect. A Channel delivers each item to exactly one collector and does not replay — which is precisely the semantics a one-time event needs.

Five view models in the app use this pattern, and the rule is easy to apply:

→ Can the user see it right now, and should it survive rotation? That's state.
→ Did it happen once and should never repeat? That's an effect.

"Navigate", "show a snackbar", "scroll to bottom", "dismiss the sheet" are all effects. The list of posts is state.

Getting that distinction right removed a whole class of ghost bugs from the app.

🔗 GitHub link in the comments.

Channel, SharedFlow, or a consumed-flag — how do you handle one-time events? 👇

#Android #AndroidDevelopment #JetpackCompose #Kotlin #Coroutines #StateFlow #MVVM #SoftwareArchitecture #OpenSource #LearningInPublic`,
});
