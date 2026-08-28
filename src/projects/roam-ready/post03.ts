import { definePost } from '../../lib/factories';

// 3/4 — Sync as one transaction: fetch everything first, then one atomic
// rewrite. Plus compareAndSet as the lock and CancellationException rethrow.
export default definePost({
  title: 'FETCH EVERYTHING,\nTHEN WRITE ONCE',
  highlightWord: 'THEN WRITE ONCE',
  subtitle: 'Five cities, and the connection drops on the third. Nothing is written at all.',
  layout: 'flow',
  quote: 'Every sync has a failure shape. If you did not choose it, you still shipped one.',
  layoutData: {
    steps: [
      { label: 'compareAndSet', detail: 'Rejects a second sync without clearing the first' },
      { label: 'Check connectivity', detail: 'Throw OfflineException before any request' },
      { label: 'Fetch cities', detail: 'One call' },
      { label: 'Fetch places in parallel', detail: 'One coroutine per city, awaitAll' },
      { label: 'withTransaction', detail: 'deleteAll then upsert, both tables, atomically' },
      { label: 'Record the receipt', detail: 'Timestamp plus a SyncLog row with real counts' },
    ],
  },
  linkedinContent: `🔌 RoamReady — Fetch Everything, Then Write Once

Sync All fetches five cities and the places for each. You are on hotel wifi. It dies on the third city.

What is in your database now?

Not a trick question, but one I had never explicitly answered before this project. And you answer it whether you mean to or not — your code has a failure shape even if you never chose one.

Android RoamReady answers: nothing. The store is exactly as it was.

That falls out of the ordering. Every network call happens first. Only when all of it has arrived does syncAll open a Room transaction, wipe both tables and re-insert. Fail anywhere in the fetching and the transaction never opens. Fail inside it and Room rolls back. Observers never see a half-populated store, and every row ends up with the same cachedAt timestamp — which, as the last post covered, is the only reason its freshness metric is correct.

The iOS build does the opposite: city by city, each write committed on its own, so a failure on the third leaves two cities cached and current. I genuinely think that is the better answer for a travel guide — two cities of fresh data beats zero when you are on a bad connection precisely because you need the data. But it makes "how fresh is the cache" much harder to answer honestly, and it is where the iOS freshness bug comes from.

Two details in this one worth stealing.

The lock is one atomic, doing two jobs. isSyncing is a MutableStateFlow that is combined into the observable SyncState to drive the spinner, and it is the mutex: compareAndSet(expect = false, update = true) rejects a second concurrent sync. It sits outside the try/finally deliberately, so the rejected caller cannot clear the running sync's flag on its way out. The iOS build has no guard at all — it sets a flag nothing reads.

Cancellation is not failure. The catch block rethrows CancellationException before the catch-all Throwable. Without that, navigating away mid-sync would be caught, stamped as a failed sync, and written to the log as an error. A cancelled coroutine is not a broken one, and structured concurrency only stays structured if you let cancellation propagate.

One honest miss in the same function: the offline pre-check throws OfflineException, which the same catch-all then records as a failed sync. "We did not try" gets written down as "the sync failed."

Next: the honest limit of what this app calls offline-first.

Open source — GitHub link in the comments.

All-or-nothing, or keep what succeeded? 👇

#AndroidDev #Kotlin #Room #Coroutines #OfflineFirst #SoftwareArchitecture #OpenSource #MobileDevelopment #AndroidDeveloper #LearningInPublic`,
});
