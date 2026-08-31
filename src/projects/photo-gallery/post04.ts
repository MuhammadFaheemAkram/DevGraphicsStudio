import { definePost } from '../../lib/factories';

// 4/4 — Closer: cancellation is a feature you build.
export default definePost({
  title: 'CANCELLATION\nIS NOT FREE',
  highlightWord: 'IS NOT FREE',
  subtitle: 'Coroutines give you the mechanism. Every place it has to reach is yours to wire.',
  layout: 'quoteHero',
  quote: 'Cooperative cancellation is cooperative. Nothing stops unless something checks.',
  layoutData: {
    heroStatement: 'A cancel button that does not stop paying is a spinner with extra steps.',
    supportText:
      'delay() throws on cancellation, and that is where the free part ends. A shared Deferred, a queued permit, a suspending cleanup and a half-written cache entry each need a decision.',
    points: [
      'A shared job on an outer scope ignores every caller leaving',
      'Mutex.lock() will not suspend inside a cancelled coroutine',
      'Cancelling a scope reaches children; nothing reaches a sibling call site',
      'Cancelled work may still be worth keeping — the answer never is',
    ],
  },
  linkedinContent: `🛑 PhotoGallery — Cancellation Is Not Free

Closing the structured-concurrency project with the thing I most misunderstood going in.

I thought cancellation was mostly free in coroutines. Cancel a scope, children die, delay throws, everything unwinds. The first ten minutes of building this app confirmed it.

Then the grid got real, and every one of those assumptions needed work.

A shared job does not belong to any caller. Deduplication means the render runs on a scope that outlives the cells waiting on it — otherwise the first one to scroll away kills the work the others need. Which means all of them can leave and the render carries on, for nobody. Waiter counting is what stops it, and there is no framework feature that does this for you.

Cleanup that suspends will not run when you need it most. The waiter decrement lives in a finally, which does execute on cancellation — but Mutex.lock() refuses to suspend inside a cancelled coroutine. So the release silently does not happen on exactly the path it exists for. withContext(NonCancellable) is the fix.

Cancelling a scope reaches children and nothing else. It is excellent for the batch processor, where one scope owns all the work. It does nothing for the thumbnail path, where every cell has its own coroutine started from its own composition.

And cancelled work is not automatically worthless. A render that finished for two other cells should still be cached — the next cell to scroll in gets it free. What must never happen is the cancelled caller receiving it, because "cancelled" has to mean one thing at every call site.

None of that is a shortcoming in coroutines. Cooperative cancellation is cooperative — the runtime sets a flag, throws at suspension points, and everything past that is a decision only your code can make. The mechanism is free. The policy is not.

What I would tell myself before starting: write down every place work can be started, and every place it can be abandoned. In this app those were different lists, and the gap between them is where all four bugs lived. Then for each one ask: who notices, what stops, and what gets kept.

Sixteen projects in, and this is the one whose twenty hardest lines I would put in front of an interviewer first.

Open source — GitHub link in the comments.

What did you assume cancellation gave you for free? 👇

#AndroidDev #Kotlin #Coroutines #StructuredConcurrency #Cancellation #SoftwareArchitecture #OpenSource #MobileDevelopment #AndroidDeveloper #LearningInPublic`,
});
