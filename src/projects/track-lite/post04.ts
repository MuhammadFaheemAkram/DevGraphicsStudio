import { definePost } from '../../lib/factories';

// 4/4 — The cross-platform find: Android recovers SENDING on every worker run
// (tested twice); iOS never does. Android is the one that got it right.
export default definePost({
  title: 'THE STATE\nYOU DIE IN',
  highlightWord: 'YOU DIE IN',
  subtitle: 'Every in-flight status is a promise that something will finish.',
  layout: 'stateMachine',
  quote: 'An intermediate state without a recovery path is not a state. It is a leak.',
  layoutData: {
    states: [
      { name: 'PENDING', detail: 'Written by track(). The uploader selects this.', kind: 'initial' },
      { name: 'SENDING', detail: 'Claimed for upload — recovered on every worker run.', kind: 'active' },
      { name: 'SENT', detail: 'Upload accepted' },
      { name: 'FAILED', detail: 'Retryable until maxRetryCount' },
    ],
    transitions: [
      { from: 'PENDING', to: 'SENDING', label: 'batch claimed' },
      { from: 'SENDING', to: 'SENT', label: 'accepted' },
      { from: 'SENDING', to: 'FAILED', label: 'rejected' },
      { from: 'SENDING', to: 'PENDING', label: 'recoverSendingEvents()' },
    ],
    note: 'UploadWorker calls it first thing, before it does anything else.',
  },
  linkedinContent: `💀 TrackLite — The State You Die In

I built this SDK twice, Android and iOS, and the comparison found a bug. Not in this build — in the other one.

The upload path marks a batch as SENDING before the network call. That instinct is right: you persist that work is in flight so you do not double-send it.

Then one of two things happens. Accepted, and the rows become SENT. Rejected, and they become FAILED with a retry count, ready to be picked up again.

There is a third thing that happens on real devices constantly. The process dies. Backgrounded and killed for memory, force-stopped, crashed, updated — somewhere between "marked SENDING" and either outcome.

Android handles it. UploadWorker calls repository.recoverSendingEvents() as the very first thing it does on every run, returning interrupted work to PENDING. There is a Room DAO test and a repository unit test covering it.

The iOS build does not. It marks events sending before the network call, and nothing anywhere resets them. Its uploader queries only pending; its retry path queries only failed. I grepped the entire Swift package to be sure, and the only match for anything recovery-shaped is a doc comment. Events caught by a process kill mid-upload are orphaned permanently — never uploaded, never cleaned up, invisible for as long as the app is installed.

Same author. Same fortnight. One build thought about process death and the other did not.

What I want to keep from this is the general shape, not the specific fix.

PENDING, SENT and FAILED are facts about the world. SENDING is different — it is a claim that some process is working on this right now. That claim is only true while that process exists, and on mobile the process is the least durable thing in the system.

So the rule: for every intermediate status in a workflow, write down what recovers it. If the answer is "nothing", either add the sweep or do not persist the state at all — keep the claim in memory, where it dies honestly along with the process that made it.

And the meta-lesson, which is really why I build these twice: I did not find this by reviewing the code. I found it by writing the same state machine on a second platform and noticing one of them had a transition the other did not. Diffing two honest attempts finds things that reading one attempt carefully does not.

That is TrackLite. Four posts, and this one was worth the whole project.

Open source — GitHub link in the comments.

Do your in-flight states have a recovery path? Worth checking today. 👇

#AndroidDev #Kotlin #Room #WorkManager #Reliability #SoftwareArchitecture #OpenSource #MobileDevelopment #AndroidDeveloper #LearningInPublic`,
});
