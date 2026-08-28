import { definePost } from '../../lib/factories';

// 4/4 — Honest scoping closer. Verified by grep: no outbox, dirty flag, retry
// queue or pending-sync anywhere in either codebase.
export default definePost({
  title: 'OFFLINE-FIRST READS,\nNOT WRITES',
  highlightWord: 'NOT WRITES',
  subtitle: 'Data moves one direction in this app. That is half the problem, and I solved half.',
  layout: 'quoteHero',
  quote: 'Reading offline is a caching problem. Writing offline is a distributed systems problem.',
  layoutData: {
    heroStatement: 'There is no outbox in this codebase.',
    supportText:
      'No queue, no dirty flag, no retry-on-reconnect. Every user write — saving a place, building an itinerary — is local and stays local. Nothing ever has to travel back.',
    points: [
      'Remote to local is the only direction data moves',
      'A failed refresh leaves the cache untouched',
      'Freshness is computed, never pushed',
      'Sync conflicts cannot happen, because nothing syncs up',
    ],
  },
  linkedinContent: `🧭 RoamReady — Offline-First Reads, Not Writes

Closing this project with the thing I would want said first if someone showed me their offline-first app.

RoamReady is offline-first for reading. It is not offline-first for writing, and those are different problems with different costs.

The honest shape: data moves in exactly one direction, remote to local. The UI observes Room and nothing else — grep the feature package for the API service and you get zero hits. A refresh writes into the store or fails and leaves it alone. Every write the user makes — saving a place, adding a stop to an itinerary, marking it visited — is local and stays local.

I searched both codebases before writing this. No outbox. No pending queue. No dirty flag. No retry-on-reconnect. Not on Android, not on iOS.

That is the correct scope for a travel guide whose content is read-only. But it means the hardest parts of offline-first never came up, and I would rather name them than let the label imply I solved them:

→ A queue of local writes waiting for connectivity
→ What happens when the server changed the same record you did
→ Merge rules, or last-write-wins, and being able to defend the choice
→ Telling a user their change exists only on this phone
→ Retry with backoff that does not duplicate writes when the process dies mid-flight

None of that is here, because none of it was needed.

The read-only half still had more edges than I expected. Freshness has to be a modelled value, and its definition is coupled to your merge strategy in a way that is easy to get wrong in two separate files. Sync has to decide what a half-finished job leaves behind. And offline cannot be one of your loading states, because it overlaps with all of them.

Two more admissions, since this is the closer.

Neither build monitors real connectivity. Android never wrote a ConnectivityManager monitor — the manifest does not even request ACCESS_NETWORK_STATE. iOS wrote a complete NWPathMonitor implementation and then never instantiated it. Offline here is a simulated flag, not a device state.

And on Android that flag is never flipped: FakeNetworkMonitor.setOnline has no callers anywhere in the project. So the OfflineException guards, the six OfflineBanner call sites and the failed-sync path are all correct code that has never executed. The lesson is not "I wrote a bug" — it is that a path you cannot reach is a path you have not tested, and I built a whole offline story without a way to turn offline on.

WorkManager-backed periodic sync is deferred and documented as such in the roadmap, not pretended into the README.

Nine projects in. This one taught me the most per line since ConnectHub.

Open source — GitHub link in the comments.

Has anyone here shipped a real outbox? I want to hear how the conflict rules went. 👇

#AndroidDev #Kotlin #Room #OfflineFirst #SoftwareArchitecture #DistributedSystems #OpenSource #MobileDevelopment #AndroidDeveloper #LearningInPublic`,
});
