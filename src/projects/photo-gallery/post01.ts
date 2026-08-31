import { definePost } from '../../lib/factories';

// 1/4 — Kotlin gives half of this free: Deferred.await() IS cancellable, but the
// shared scope outlives callers, and Mutex.lock() refuses inside a cancelled coroutine.
export default definePost({
  title: 'KOTLIN GIVES YOU\nHALF OF THIS',
  highlightWord: 'HALF OF THIS',
  subtitle: 'await is cancellable. The shared work behind it is not.',
  layout: 'pitfall',
  quote: 'Shared work cannot be cancelled by any one of the people waiting for it.',
  layoutData: {
    trap: {
      title: 'The trap',
      body: 'A dozen cells compose in one frame and three want the same photo. Share one Deferred so the render happens once.',
    },
    consequence: {
      title: 'What Kotlin gives you',
      body: 'Deferred.await() IS cancellable — a cell that scrolls away throws out of its own await without touching the shared render. That is the free half.',
    },
    fix: {
      title: 'What it does not',
      body: 'The render runs on a scope outliving every caller, so nothing stops it when they all leave. Count waiters, and cancel when the last one goes.',
    },
    note: 'Mutex.lock() refuses to suspend in a cancelled coroutine — so the release must be NonCancellable.',
  },
  linkedinContent: `⛓️ PhotoGallery — Kotlin Gives You Half of This

Project 16 is the structured-concurrency showcase. A photo grid where Compose starts a coroutine per cell, thumbnails render off the main thread, and scrolling away actually stops the work.

The hardest part is a problem that only appears once you fix the easy one.

Twelve cells compose in a frame and three want the same photo. So you deduplicate: keep a map of in-flight Deferreds, and if a render is already running, hand back the existing one.

Kotlin gives you exactly half of what happens next, for free.

The free half: Deferred.await() is cancellable. A cell that scrolls away throws CancellationException out of its own await and never touches the shared render. The other two cells carry on and get their image. That is genuinely better than the Swift equivalent, where awaiting another task's value does not throw on cancellation at all and you have to install a handler to even notice.

The half you have to build: the shared render runs on a scope that outlives every caller — it has to, or the first caller navigating away would cancel the work the others are waiting for. So when all three cells leave, nothing stops it. It renders an image for an empty room.

Scope inheritance cannot decide this, because the whole point was to escape scope inheritance. So the cache counts waiters: each caller increments on join, decrements on leave, and the shared job is cancelled when the count hits zero.

Two Kotlin specifics that cost me time:

The release has to be NonCancellable. It lives in a finally, which does run on cancellation — but Mutex.lock() refuses to suspend inside a cancelled coroutine. So the cleanup silently does not happen on exactly the path that matters most, and the waiter count leaks. Wrapping it in withContext(NonCancellable) is the fix, and it is the sort of thing you find at 11pm.

Starting the render while holding the lock is safe, but only because async schedules rather than runs. The body's own mutex.withLock cannot execute until the caller has released the lock, so there is no self-deadlock. Swap async for a direct call and it hangs.

Next: why the semaphore Kotlin ships was not quite enough.

Open source — GitHub link in the comments.

Have you shared a Deferred between callers? What cancelled the work? 👇

#AndroidDev #Kotlin #Coroutines #StructuredConcurrency #JetpackCompose #SoftwareArchitecture #OpenSource #MobileDevelopment #AndroidDeveloper #LearningInPublic`,
});
