import { definePost } from '../../lib/factories';

// 3/4 — Retry delegated to WorkManager. The 15-minute periodic floor surfaces
// in the public config as a require(). Library-inside-WorkManager angle.
export default definePost({
  title: 'THE PLATFORM LEAKS\nINTO YOUR API',
  highlightWord: 'INTO YOUR API',
  subtitle: 'WorkManager will not run periodic work more often than every 15 minutes. Now your users know that.',
  layout: 'code',
  quote: 'Every constraint you inherit eventually shows up in a signature someone else has to read.',
  layoutData: {
    language: 'kotlin',
    filename: 'model/TrackLiteConfig.kt',
    code: `public data class TrackLiteConfig(
    val apiKey: String,
    val batchSize: Int = 20,
    val flushIntervalMinutes: Long = 15,
    val maxRetryCount: Int = 4,
    val debugMode: Boolean = false,
) {
    init {
        require(apiKey.isNotBlank()) { "apiKey must not be blank" }
        require(batchSize > 0) { "batchSize must be greater than zero" }
        require(flushIntervalMinutes >= 15) {
            "flushIntervalMinutes must be at least 15 for WorkManager periodic work"
        }
        require(maxRetryCount > 0) { "maxRetryCount must be greater than zero" }
    }
}`,
    caption: 'A platform limit, promoted to a validation rule on a public type.',
  },
  linkedinContent: `🔗 TrackLite — The Platform Leaks Into Your API

Look at one line in this SDK's public configuration:

require(flushIntervalMinutes >= 15) {
    "flushIntervalMinutes must be at least 15 for WorkManager periodic work"
}

That is not a business rule. It is Android telling me that periodic WorkManager jobs have a fifteen-minute minimum interval — and me passing that message on to every developer who integrates this library.

I did not love writing it. It is an implementation detail escaping into a public type. But the alternatives are worse: silently rounding 5 up to 15 means the integrator's logs disagree with their config, and accepting it while WorkManager quietly ignores it is the same lie with extra steps. If your library cannot honour a value, the honest move is to refuse it at construction with the reason attached.

The wider decision underneath: this SDK does not own its retry schedule at all.

Uploads are a CoroutineWorker. The scheduler enqueues unique periodic work with ExistingPeriodicWorkPolicy.UPDATE and unique immediate work with ExistingWorkPolicy.REPLACE, both constrained to NetworkType.CONNECTED, both with setBackoffCriteria(EXPONENTIAL, 1 minute). WorkManager decides when retries happen, and it survives process death, reboots and Doze on my behalf.

Being a library changes what that costs, in a way I had not thought about before.

WorkManager is a shared, process-wide resource I do not own. Unique work names have to be namespaced — tracklite.periodic-upload, tracklite.immediate-upload — because the host app has its own jobs and a collision would silently cancel theirs or mine. The library also drags androidx.work into every consumer's build whether they use WorkManager or not. Inside an app those are non-decisions. Inside a library they are impositions.

The iOS build keeps its schedule in the database instead: each event row carries retryCount and lastAttemptAt, and the policy answers "is this due" at query time. Backoff in the scheduler versus backoff in the data — both survive a process kill, and only the iOS one lets individual events have different schedules.

One thing that did not survive contact: the SDK has its own fully written, fully tested ExponentialBackoffRetryPolicy with a delayMillisForAttempt function. Production never calls it. Grep the repo and the only callers are its own unit test. The real backoff is WorkManager's, and the constant is the only part of that class doing any work.

Neither build has jitter, either. Exact doubling from one minute, so every failing device retries in lockstep when a backend comes back. Fine at demo scale, a thundering herd at any real one.

Next: the bug I only found because I built this SDK twice.

Open source — GitHub link in the comments.

How do you namespace WorkManager jobs inside a library? 👇

#AndroidDev #Kotlin #WorkManager #SDKDevelopment #APIDesign #SoftwareArchitecture #OpenSource #MobileDevelopment #AndroidDeveloper #LearningInPublic`,
});
