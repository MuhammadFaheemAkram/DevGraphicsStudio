import { definePost } from '../../lib/factories';

// 3/4 — Two arrival patterns, two bounding tools. Pair with iOS.
export default definePost({
  title: 'TWO ARRIVAL PATTERNS,\nTWO TOOLS',
  highlightWord: 'TWO TOOLS',
  subtitle: 'Scope-with-async or semaphore is not a style question. It is about who starts the work.',
  layout: 'comparison',
  quote: 'A coroutineScope bounds work when one call site owns the whole batch. Nothing else does.',
  layoutData: {
    left: {
      title: 'One caller owns the list',
      body: [
        'Batch-process a whole album',
        'coroutineScope with a sliding window',
        'Launch N, add one as each finishes',
        'Never creates more than N coroutines',
        'Cancelling the scope reaches every child',
      ],
    },
    right: {
      title: 'Work arrives independently',
      body: [
        'One coroutine per grid cell, on composition',
        'No single place to prime a window',
        'A shared gate is the choke point',
        'The ceiling holds however many cells appear',
        'Each caller cancels only its own',
      ],
    },
    centerLabel: 'same limit',
  },
  linkedinContent: `🔀 PhotoGallery — Two Arrival Patterns, Two Tools

"Should I bound this with a coroutineScope or a semaphore?" usually gets answered as a preference. It is not one. The answer falls out of a single question: does one call site own the whole batch?

This app has both shapes doing the same job, and they needed different tools.

Batch processing an album is the owned case. One button, one list of photos, one caller responsible for all of it. That is a scope with a sliding window: launch exactly maxParallel children, then start one more each time a child finishes. The window never grows, cancelling the scope reaches every child through structured concurrency, and the summary can report a partial count if the user stopped it halfway.

There is a second reason to prefer the window that I had not appreciated. It never creates more than maxParallel coroutines. Launching all 104 up front would still bound execution if they all shared a semaphore — but you have allocated 104 coroutines and 104 continuations to run four at a time. The window allocates four.

Thumbnail loading is the unowned case, and no scope fits it. Compose starts a coroutine per cell, whenever that cell enters composition. There is no moment where anyone holds the list. There is no place to prime a window, because the work is not a batch — it is a stream of independent arrivals from call sites that know nothing about each other.

So the ceiling has to live somewhere shared. The gate is a choke point every load passes through: take a permit, render, return it. However many cells appear at once, the limit holds, because the limit is not a property of any caller.

The test I use now:

If you can point at the line that knows the whole list, use structured concurrency. You get bounded creation, cancellation that propagates for free, and a natural place to collect results.

If work arrives from places that do not know about each other, you need a shared gate. No amount of structure at any one call site can bound what the other call sites are doing.

Getting it wrong is not a crash. It is a limit that quietly does not apply — twenty cells rendering at once because each obeyed a limit of four that only it could see.

Next: the closer.

Open source — GitHub link in the comments.

Scope or semaphore — do you decide by who owns the list? 👇

#AndroidDev #Kotlin #Coroutines #StructuredConcurrency #JetpackCompose #SoftwareArchitecture #OpenSource #MobileDevelopment #AndroidDeveloper #LearningInPublic`,
});
