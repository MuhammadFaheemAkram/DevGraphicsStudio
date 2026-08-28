import { definePost } from '../../lib/factories';

// 1/4 — A sync API over a coroutine engine: Channel<suspend () -> Unit> as a
// serial command queue, consumed by one collector that swallows failures.
export default definePost({
  title: 'A CHANNEL,\nNOT A MUTEX',
  highlightWord: 'NOT A MUTEX',
  subtitle: 'No host app should have to launch a coroutine to log an event.',
  layout: 'flow',
  quote: 'An SDK that makes you find a CoroutineScope has moved its problem into your code.',
  layoutData: {
    steps: [
      { label: 'TrackLite.track(...)', detail: 'Plain function, returns immediately' },
      { label: 'requireManager()', detail: 'Volatile read, callable from any thread' },
      { label: 'commandQueue.trySend', detail: 'Channel of suspend lambdas, UNLIMITED' },
      { label: 'One collector, in order', detail: 'for (command in commandQueue)' },
      { label: 'try / catch around each', detail: 'An SDK failure never reaches the host' },
      { label: 'Room insert as PENDING', detail: 'Durable before any upload exists' },
    ],
  },
  linkedinContent: `⚡ TrackLite — A Channel, Not a Mutex

Project 10 is not an app. It is an analytics SDK — a Gradle library module that a sample app integrates, a small honest version of what Firebase Analytics or PostHog give you.

The first design constraint arrived before any of the interesting machinery: what does the public API look like?

Everything the SDK does internally is suspending. Room inserts, uploads, retries. The natural Kotlin signature is:

public suspend fun track(eventName: String)

And that is the wrong answer. It means every host app needs a CoroutineScope to log a button tap. From a Composable, from a click listener, from an Application.onCreate. Analytics is a side effect nobody wants to restructure their code around.

So the public surface is plain functions that return immediately. Underneath, three pieces make that safe.

A Channel is the queue, not a lock. commandQueue is a Channel of suspend lambdas with UNLIMITED capacity. track, setUserId, flush and clearUser all just offer work into it and return. No mutex is held across a suspension point, which is the thing that would otherwise bite.

One collector gives ordering for free. A single for-loop over the channel runs commands strictly in the order they were offered. That matters for one specific bug: setUserId("user_123") followed by track("purchase") must apply in that order, or the purchase is attributed to nobody. Fire-and-forget is not the same as unordered, and the difference is a data-quality bug you would never reproduce locally.

The try/catch is the host-safety boundary. Every command runs inside a catch that logs and continues, so a failure anywhere inside the SDK never propagates into the host app's coroutines. CancellationException is rethrown first, so cancellation still behaves.

One honest note on that Channel: UNLIMITED means there is no backpressure. A burst of track calls buffers without bound, and the Room events table has no cap either. At demo volume that is invisible; a real SDK caps the queue and drops the oldest events. Both of mine grow forever.

Next: what the SDK does when you call it wrong.

Open source — GitHub link in the comments.

Would you accept a suspend analytics API in your app? 👇

#AndroidDev #Kotlin #Coroutines #SDKDevelopment #APIDesign #SoftwareArchitecture #OpenSource #MobileDevelopment #AndroidDeveloper #LearningInPublic`,
});
