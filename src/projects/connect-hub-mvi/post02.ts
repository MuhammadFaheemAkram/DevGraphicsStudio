import { definePost } from '../../lib/factories';

// 2/4 — Reducer purity, verified: FeedReducer imports exactly one symbol, is a
// stateless object, every branch is state.copy(). Tests need no mocks.
export default definePost({
  title: 'A REDUCER THAT CANNOT\nREACH ANDROID',
  highlightWord: 'CANNOT REACH ANDROID',
  subtitle: 'One import. No coroutines, no context, no repository. That is the whole point.',
  layout: 'code',
  quote: 'Purity is not a style preference. It is what makes the test a table instead of a setup.',
  layoutData: {
    language: 'kotlin',
    filename: 'feature/feed/FeedReducer.kt',
    code: `import co.bitfuse.connecthubmvi.core.common.mvi.MviReducer
// …and nothing else. That is the entire import list.

object FeedReducer : MviReducer<FeedState, FeedResult> {
    override fun reduce(
        state: FeedState,
        result: FeedResult,
    ): FeedState = when (result) {
        FeedResult.RefreshStarted -> state.copy(
            isRefreshing = true,
            errorMessage = null,
        )
        is FeedResult.LoadFailed -> state.copy(
            isLoading = false,
            isRefreshing = false,
            errorMessage = result.message,
        )
        // …one branch per fact, every one a copy
    }
}`,
    caption: 'A stateless object. Same inputs, same output, every time.',
  },
  linkedinContent: `🔒 ConnectHub MVI — A Reducer That Cannot Reach Android

The base contract in this project says it plainly:

Reducers must not launch coroutines, access Android APIs, mutate state, or perform I/O.

Documentation like that is usually aspirational. So I checked what the code actually does.

FeedReducer imports exactly one symbol: the MviReducer interface it implements. Not a repository, not a use case, not a dispatcher, not android.content.Context, not kotlinx.coroutines. One import.

It is an object, not a class — no constructor, no injected anything, no field to hold state between calls. Every branch of the when returns state.copy(...). Same inputs, same output, forever.

Three things that buys, in rough order of how much I care.

The tests stop needing a harness. A reducer test is a table: here is a state, here is a result, here is the state I expect. No coroutine test rule, no MockK, no fake repository, no dispatcher swap, no advanceUntilIdle. Nine reducer test files in this project and none of them mock anything, because there is nothing to mock.

The state machine becomes readable. Every way FeedState can change is one when branch in one file. When a flag is wrong on screen, I do not go looking — I open the reducer and read the eight branches. In the MVVM edition the same flags were mutated by four different methods across a file, and finding the one responsible meant reading all of them.

Concurrency stops being able to hurt it. The reducer never suspends, so there is no interleaving inside a state transition. Whatever races exist live in the ViewModel where the coroutines are, and that is a much smaller surface to reason about.

The honest limitation: purity is a discipline the compiler does not enforce here. Nothing stops a future me from injecting a repository into that object and calling it. The interface documents the rule; it does not implement it. On the iOS build of this same project, TCA gets closer — the reducer physically cannot await, because effects are values it returns rather than work it performs. Two ways of getting to the same guarantee, and Kotlin's is the one held together by a code review.

Next: why every state change in this app has a return address.

Open source — GitHub link in the comments.

Is your reducer actually pure, or pure-ish? 👇

#AndroidDev #Kotlin #MVI #JetpackCompose #Testing #SoftwareArchitecture #OpenSource #MobileDevelopment #AndroidDeveloper #LearningInPublic`,
});
