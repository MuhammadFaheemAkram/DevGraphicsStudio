import { definePost } from '../../lib/factories';

// 3/5 — StateFlow vs SharedFlow: replay AND conflation. Conflation is right for
// state and wrong for events — the Android-specific half of this idea.
export default definePost({
  title: 'STATEFLOW CONFLATES,\nAND THAT IS THE POINT',
  highlightWord: 'AND THAT IS THE POINT',
  subtitle: 'A slow collector should see the newest price, not a queue of stale ones.',
  layout: 'comparison',
  quote: 'Ask what a collector should see if it falls behind. For prices it is the latest. For events it is all of them.',
  layoutData: {
    left: {
      title: 'SharedFlow',
      body: [
        'Replay is whatever you configure',
        'Buffers, so nothing is lost',
        'A slow collector drains a backlog',
        'Right for events that each matter',
      ],
    },
    right: {
      title: 'StateFlow',
      body: [
        'Always replays the latest value',
        'Conflates — skips what was missed',
        'A slow collector sees only now',
        'Right for state that always exists',
      ],
    },
    centerLabel: 'same stream',
    favorRight: true,
  },
  linkedinContent: `⏱️ CryptoTracker — StateFlow Conflates, and That Is the Point

The whole app hangs off one flow. Prices tick every few seconds, and the market list, the watchlist, coin detail and the portfolio total are all functions of it.

That raised two questions I had not had to answer before.

What does a screen see if it opens one millisecond after a tick?

With a plain SharedFlow and no replay, nothing — until the next tick. Open Coin Detail just after a tick and the header has no price for up to five seconds, on a screen whose entire job is showing a number. StateFlow always replays its current value to a new collector, so the screen renders immediately and then keeps up.

What happens if a collector falls behind?

This is the part I had not thought about carefully before, and it is where StateFlow earns its place rather than just being convenient.

StateFlow conflates. If three ticks happen while a collector is busy recomposing, it does not receive three emissions — it receives the newest snapshot and the two it missed are simply gone.

For prices that is exactly right. A price you missed two seconds ago is not information, it is history, and rendering it would be wrong. You want the market as it is now, and you want the UI to skip rather than queue.

For events it would be a disaster. A conflated event stream silently drops things that each mattered — three notifications become one, two navigation requests become one. That is why one-time events belong on a Channel or a SharedFlow with buffering, and never here.

So the rule I would give: pick by asking what a late or slow collector deserves.

State always has a current value and only the current value matters — a price, a settings snapshot, a connection status. Replay it, conflate it, StateFlow.

Events happen once and each one counts. Do not replay them to latecomers, do not drop them under load.

Getting it backwards is subtle in both directions. Prices in a non-replaying flow means blank screens. Navigation in a StateFlow means a screen that pushes again on rotation, because the new collector faithfully replays the navigation that already happened.

Next: why a random walk needs somewhere to walk back to.

Open source — GitHub link in the comments.

State or event — do you decide that before picking the flow type? 👇

#AndroidDev #Kotlin #Flow #StateFlow #Coroutines #ReactiveProgramming #SoftwareArchitecture #OpenSource #AndroidDeveloper #LearningInPublic`,
});
