import { definePost } from '../../lib/factories';

// 3/4 — Tracing one intent end to end; the real payoff is debuggability, plus
// pendingPostIds as per-item in-flight state inside one immutable snapshot.
export default definePost({
  title: 'EVERY STATE CHANGE HAS\nA RETURN ADDRESS',
  highlightWord: 'A RETURN ADDRESS',
  subtitle: 'One tap, six hops, and not one of them can change state on the way past.',
  layout: 'sequence',
  quote: 'The question stopped being what changed my state, and became which result did this.',
  layoutData: {
    actors: ['Screen', 'ViewModel', 'Reducer'],
    steps: [
      {
        from: 'Screen',
        to: 'ViewModel',
        label: 'FeedIntent.LikePost(id)',
        detail: 'The only thing the UI is allowed to do',
      },
      {
        from: 'ViewModel',
        to: 'Reducer',
        label: 'PostActionStarted(id)',
        detail: 'Before the call: this post is now pending',
      },
      {
        from: 'ViewModel',
        to: 'Reducer',
        label: 'PostUpdated(post)',
        detail: 'After the use case returns: fold in the fact',
      },
      {
        from: 'Reducer',
        to: 'Screen',
        label: 'new FeedState',
        detail: 'One immutable snapshot, via StateFlow',
      },
    ],
    note: 'PostActionFailed clears the same pending id and sets a message. Same door.',
  },
  linkedinContent: `📮 ConnectHub MVI — Every State Change Has a Return Address

Tapping like on a post in this app takes six hops. That sounds like a downgrade until you have debugged the MVVM version.

The screen sends FeedIntent.LikePost(postId). That is the only thing a composable is allowed to do — it cannot call a use case, cannot touch a repository, cannot set a flag.

The ViewModel receives it and emits FeedResult.PostActionStarted(postId) before doing anything else. The reducer folds that in by adding the id to a set called pendingPostIds. That set is how one specific post's like button shows a spinner while the rest of the list stays interactive — per-item loading state living inside the same immutable snapshot as everything else, rather than a second map hanging off the side of a view model.

Then the use case runs. Whatever comes back is a fact: PostUpdated with the new post, or PostActionFailed with the id and a message. Both go through the reducer. Both remove the id from pendingPostIds. Same door in.

Six hops for one tap. Here is what it bought.

When a flag is wrong on screen, there is exactly one question to ask: which Result produced this? Not which method, not which coroutine, not whether two things raced. The reducer is a single when over eight cases, and the answer is one of them.

That is a genuinely different debugging experience from the MVVM edition, where isLoading, isRefreshing, the posts list and the error were mutated by four separate methods and the honest answer to "what set this" was to read all of them and think carefully.

Two things I want to be fair about.

Six hops is not free to write, and it is not free to read the first time. A new developer tracing one tap has four files open. That is a real onboarding cost and it does not go away.

And the wins are not distributed evenly. This shape earns its keep on the feed, where many actions touch overlapping state. On the settings screen — three toggles, no shared state, nothing racing — the intent, result and reducer are pure ceremony around what a view model does in a line.

The lesson I am keeping is not "use MVI". It is that unidirectional flow is a tool for state that many things mutate, and most screens are not that.

Next: what the rewrite cost, in files and lines.

Open source — GitHub link in the comments.

How do you find out what set a flag in your app? 👇

#AndroidDev #Kotlin #MVI #JetpackCompose #StateFlow #SoftwareArchitecture #OpenSource #MobileDevelopment #AndroidDeveloper #LearningInPublic`,
});
