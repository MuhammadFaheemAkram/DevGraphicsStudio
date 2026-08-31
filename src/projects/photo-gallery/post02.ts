import { definePost } from '../../lib/factories';

// 2/4 — kotlinx Semaphore is suspending (good) but permits are fixed at
// construction. Hold back the surplus. And lowering the ceiling has to wait.
export default definePost({
  title: 'THE SEMAPHORE SHIPS,\nAND STILL WAS NOT ENOUGH',
  highlightWord: 'AND STILL WAS NOT ENOUGH',
  subtitle: 'Kotlin gives you a suspending semaphore. Its permit count is fixed forever.',
  layout: 'code',
  quote: 'A ceiling of two cannot un-start the four renders already running.',
  layoutData: {
    language: 'kotlin',
    filename: 'core/imaging/ConcurrencyGate.kt',
    code: `// One semaphore at MAX permits, holding back the
// surplus above the current limit.
private val semaphore = Semaphore(
    permits = ConcurrencyLimit.MAX,
    acquiredPermits = ConcurrencyLimit.MAX - clamp(initialLimit),
)

suspend fun setLimit(newLimit: Int) = limitMutex.withLock {
    when {
        // Lowering WAITS — permits come back as work finishes.
        clamped < current -> repeat(current - clamped) {
            semaphore.acquire()
        }
        clamped > current -> repeat(clamped - current) {
            semaphore.release()
        }
    }
}`,
    caption: 'The permit count never changes. Only how many the gate keeps to itself.',
  },
  linkedinContent: `🚦 PhotoGallery — The Semaphore Ships, and Still Was Not Enough

The app has a setting: max parallel tasks. A grid can bring twenty cells into composition at once, and the user should be able to say only four render at a time.

Kotlin already solves the hard part of this. kotlinx.coroutines.sync.Semaphore suspends rather than blocks, which is the thing that actually matters — java.util.concurrent.Semaphore.acquire() blocks the calling thread, and Dispatchers.Default has roughly as many threads as the device has cores. Block a handful waiting for permits and the pool has nothing left to run the work that would release them. The app stops making progress.

So the suspending semaphore is right. It just could not be used directly, for a reason I did not anticipate: its permit count is fixed at construction.

The limit here is a user setting. It changes at runtime. And you cannot swap in a new Semaphore, because work already in flight holds permits from the old one — those holders would release into an object nobody is using any more, and the new instance's count would drift away from reality.

The fix is nicer than the problem deserved. Build one semaphore with the maximum permits the app will ever allow, and have the gate hold back the ones above the current limit. Lowering the ceiling means the gate acquires the difference for itself. Raising it means releasing them back. The permit count never changes — only how many the gate is keeping.

The consequence is the part I want to highlight, because it made me change the API.

Lowering the limit has to wait. If four renders are running and the user drops the ceiling to two, those permits do not exist yet — they come back as the work finishes. So the gate's acquire suspends until it has reclaimed them.

Which means setLimit is a suspend function that genuinely takes time. The honest alternative was a function that returns immediately and quietly is not true yet, and a settings screen showing a limit the app is currently violating. A ceiling of two cannot un-start the four renders already running; the API should say so rather than pretend.

The Swift build of this app hand-rolls the whole semaphore from CheckedContinuation, because Swift ships nothing suspending. Its setLimit returns immediately and only handles the raise — lowering just sets the number and lets reality catch up. Same design, and one of them tells you the truth about when it took effect.

Next: when to use a gate at all, versus a scope with an async per item.

Open source — GitHub link in the comments.

Have you had to make a concurrency limit adjustable at runtime? 👇

#AndroidDev #Kotlin #Coroutines #StructuredConcurrency #Semaphore #SoftwareArchitecture #OpenSource #MobileDevelopment #AndroidDeveloper #LearningInPublic`,
});
