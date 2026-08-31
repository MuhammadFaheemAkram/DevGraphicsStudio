import { definePost } from '../../lib/factories';

// 2/5 — scan on Flow, written as an extension function so it is testable
// against a hand-written list with no ticker, clock or timer.
export default definePost({
  title: 'THE OPERATOR\nTHAT REMEMBERS',
  highlightWord: 'THAT REMEMBERS',
  subtitle: 'A price cannot tell you which way it moved. Two prices can.',
  layout: 'code',
  quote: 'scan threads an accumulator through the stream — map can only ever see one value.',
  layoutData: {
    language: 'kotlin',
    filename: 'core/prices/PriceDirections.kt',
    code: `// quotes ──{btc:67240}──{btc:67310}──{btc:67280}──▶
//               │            │            │
// scan     ──[.. FLAT]───[.. UP  ]───[.. DOWN]──▶
//            first snapshot   rose        fell

fun Flow<Map<String, Quote>>.withDirections()
    : Flow<QuoteSnapshot> =
    scan(QuoteSnapshot.Empty) { previous, quotes ->
        previous.advancedTo(quotes)
    }`,
    caption: 'An extension on Flow, so the accumulation tests against a plain list of snapshots.',
  },
  linkedinContent: `🔁 CryptoTracker — The Operator That Remembers

Rows in this app flash green when a price rises and red when it falls. It looks like styling. It is the one thing in the app that map cannot do.

map sees exactly one value: the price that just arrived. But "which way did this move" is not a fact about a price — it is a fact about two prices. The information lives in the gap between emissions, and by the time the new value lands the old one is gone.

scan is the operator for that. It threads an accumulator through the stream, so each emission is computed from the previous result and the new value — exactly the shape of "compare this tick to the last". Same idea as fold, except it emits at every step rather than only at the end.

The accumulator is a small immutable type holding the current quotes plus the direction each one just moved. Every tick it takes the incoming prices, compares them to the ones it carries, and produces a fresh snapshot.

Three decisions that made it better:

It is an extension on Flow, not a method on the ticker. withDirections() is a pure transformation from one Flow to another, so the accumulation can be tested against a hand-written list of snapshots — no ticker, no clock, no timer, no coroutine scope. Reactive code gets called untestable mostly because people bury the logic inside operator lambdas where nothing else can reach it.

A coin appearing for the first time is FLAT, not UP. There is no previous price for it to have risen from, and flashing all forty rows green the instant the market loads is a lie the user notices on every launch.

Coins that disappear are dropped, not retained. The direction map is rebuilt from the incoming snapshot each time, so it can never outlive the quote it describes — no stale green arrow next to a coin that is no longer in the list.

The generalisation worth keeping: when a requirement says changed, became, or since last, you need an operator that carries state. Reaching for map plus a var outside the flow works, and it quietly moves your logic somewhere with no ordering guarantees at all.

Next: why a screen opened between ticks still shows prices immediately.

Open source — GitHub link in the comments.

When did you last need scan rather than map? 👇

#AndroidDev #Kotlin #Flow #Coroutines #ReactiveProgramming #SoftwareArchitecture #OpenSource #MobileDevelopment #AndroidDeveloper #LearningInPublic`,
});
