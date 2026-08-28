import { definePost } from '../../lib/factories';

// 1/4 — The Result type. Most MVI tutorials show reduce(state, intent), which
// cannot be pure. The fourth type is what makes purity possible.
export default definePost({
  title: 'THE TYPE MVI TUTORIALS\nLEAVE OUT',
  highlightWord: 'LEAVE OUT',
  subtitle: 'Intents are requests. Results are facts. A reducer can only be pure if it sees facts.',
  layout: 'flow',
  quote: 'Feed intents to your reducer and it has to go and do something. Feed it results and it only has to decide.',
  layoutData: {
    steps: [
      { label: 'FeedIntent.LikePost', detail: 'A request. The user tapped something.' },
      { label: 'ViewModel', detail: 'The only place allowed to launch a coroutine' },
      { label: 'LikePostUseCase', detail: 'The actual work' },
      { label: 'FeedResult.PostUpdated', detail: 'A fact. It already happened.' },
      { label: 'FeedReducer.reduce', detail: 'Pure: (state, result) -> state' },
      { label: 'StateFlow', detail: 'One immutable snapshot to render' },
    ],
  },
  linkedinContent: `🧩 ConnectHub MVI — The Type Tutorials Leave Out

Project 12 is not a new app. It is ConnectHub — the social feed I built in project 2 — rebuilt in MVI, so I could compare two architectures doing the same job instead of reading arguments about them.

Almost every MVI tutorial shows three types: Intent, State, Effect. And a reducer shaped like this:

fun reduce(state: State, intent: Intent): State

Try to write a real feature with that signature and you hit the wall immediately. FeedIntent.LikePost arrives. To produce the new state you need to call the API. But a reducer that calls an API is not pure, and a reducer that is not pure is just a ViewModel method with extra ceremony.

There is a fourth type, and it is the one that makes the whole thing work:

fun interface MviReducer<State : MviState, Result : MviResult> {
    fun reduce(state: State, result: Result): State
}

The reducer takes a Result, not an Intent.

The distinction is the entire idea. Intents are requests — LoadFeed, LikePost, RefreshFeed. Things a user would like to happen. Results are facts — InitialLoadStarted, FeedLoaded, PostUpdated, LoadFailed. Things that already happened.

So one tap produces two events, not one. The Intent goes to the ViewModel, which is the only place allowed to launch a coroutine. The use case runs. What comes back is a Result, and the reducer folds that fact into state without ever needing to know where it came from.

Look at the Results in the feed and you can read the state machine straight off them: InitialLoadStarted, RefreshStarted, FeedLoaded, LoadFailed, PostActionStarted, PostUpdated, PostActionFailed, ErrorDismissed. Every one is past tense. Every one is a thing the reducer can act on with no I/O.

That naming discipline turned out to matter more than the types. When I catch myself writing a Result that sounds like a command, it means logic is about to leak into the reducer.

Next: what it means for a reducer to be unable to reach Android at all.

Open source — GitHub link in the comments.

Does your reducer take intents, or results? 👇

#AndroidDev #Kotlin #MVI #JetpackCompose #SoftwareArchitecture #CleanArchitecture #OpenSource #MobileDevelopment #AndroidDeveloper #LearningInPublic`,
});
