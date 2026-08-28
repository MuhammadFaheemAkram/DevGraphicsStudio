import { definePost } from '../../lib/factories';

// 2/4 — Integration mistakes throw; runtime faults are swallowed. Verified in
// three places: checkNotNull, check(!closed), check(trySend.isSuccess).
export default definePost({
  title: 'THE SDK THAT\nTHROWS AT YOU',
  highlightWord: 'THROWS AT YOU',
  subtitle: 'Never crash the host is a good rule. It is also two rules wearing one coat.',
  layout: 'comparison',
  quote: 'A programmer error found on your machine is a gift. The same error found in production is a missing quarter of data.',
  layoutData: {
    left: {
      title: 'Throws at you',
      body: [
        'track() before initialize()',
        'Anything after shutdown()',
        'A blank apiKey, a batchSize of 0',
        'All of it: your mistake, your machine',
      ],
    },
    right: {
      title: 'Never reaches you',
      body: [
        'A failed upload',
        'A rejected batch',
        'Any throw inside a queued command',
        'All of it: the world, not you',
      ],
    },
    centerLabel: 'two kinds of failure',
    favorRight: false,
  },
  linkedinContent: `🚨 TrackLite — The SDK That Throws at You

Everyone agrees on one rule for analytics SDKs: never crash the host app. Nobody accepts a crash in their checkout flow because a tracking library had a bad day.

Building this twice taught me that the rule is actually two rules, and collapsing them is how you get a library that is quietly useless.

There are two kinds of failure in a library.

Integration mistakes are programmer errors. Calling track before initialize. Using the SDK after shutdown. Passing a blank API key. They are deterministic, they happen on a developer machine during integration, and they are always the same bug.

Runtime faults are the world. The upload failed, the backend returned a 500, the disk is full. They happen on user devices for reasons nobody controls.

The Android build treats them oppositely, and I think that is right.

Integration mistakes throw, in three separate places. requireManager does checkNotNull with the message "TrackLite.initialize(context, config) must be called first". Anything after shutdown hits check(!closed). Even offering a command to a closed channel is a check on trySend succeeding. Call it wrong and you find out immediately, loudly, on your machine.

Runtime faults never surface. The single collector that drains the command queue wraps every command in a try/catch that logs and continues. CancellationException is rethrown first so cancellation still behaves, but everything else stops there. A failed upload cannot reach the host app's coroutines.

The iOS build of this same SDK does neither of those things — it swallows both. Call track before initialize and it silently returns. If the database fails to open, initialize logs and moves on, and since debugMode defaults to false, nothing is logged at all. The SDK is dead, silent, and discarding every event for the lifetime of the app.

That is worse than a crash. A crash gets fixed on day one. Silence gets discovered in a quarterly review when someone asks why the funnel has no data.

One honest caveat about calling this a design win: I am not certain the split was deliberate rather than idiomatic. checkNotNull and check are just what you reach for in Kotlin, the way a guard-let-return is what you reach for in Swift. The platform's defaults may have made a better decision than I did.

Which is its own lesson. Sometimes the idiom is carrying an argument you never consciously had.

Next: why this SDK does not own its own retry schedule.

Open source — GitHub link in the comments.

Should an SDK ever throw at the app that integrates it? 👇

#AndroidDev #Kotlin #SDKDevelopment #APIDesign #ErrorHandling #SoftwareArchitecture #OpenSource #MobileDevelopment #AndroidDeveloper #LearningInPublic`,
});
