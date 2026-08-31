import { definePost } from '../../lib/factories';

// 5/5 — Closer: determinism via injected Random/clock/dispatcher, plus the
// one-stream architecture payoff.
export default definePost({
  title: 'ONE STREAM,\nZERO TIMERS',
  highlightWord: 'ZERO TIMERS',
  subtitle: 'Four screens show live prices. None of them owns a clock.',
  layout: 'quoteHero',
  quote: 'There is no second place a price can change. That is the whole architecture.',
  layoutData: {
    heroStatement: 'A seeded Random makes a random market reproducible.',
    supportText:
      'The clock, the dispatcher and the Random are all injected, so a test asserts an exact price instead of "it changed" — and the suite never sleeps.',
    points: [
      'Derive, do not maintain — a cache has one invalidation path per input',
      'scan when the requirement says changed or since last',
      'StateFlow for state, Channel for events',
      'Inject every source of nondeterminism, then test the pure middle',
    ],
  },
  linkedinContent: `📡 CryptoTracker — One Stream, Zero Timers

Closing the reactive-streams project with the two things I would carry to the next one.

First: four screens show live prices — the market list, the watchlist, a coin's detail chart, and the portfolio total with profit and loss. Not one of them owns a timer. Not one has a refresh call. None can disagree with another about what Bitcoin costs, because there is no second place a price can change.

They are all functions of one StateFlow.

Star a coin and the watchlist fills in, because starred-ness is an input to the derivation rather than something the list gets told about. Change currency in Settings and every price on every screen reformats. Enter a holding and the portfolio total starts moving on the next tick, because a position is just an amount times whatever the stream currently says. None of that required broadcasting an event to anyone.

Second: a market that is random on purpose is still testable, if you stop hiding the randomness.

A price ticker is close to the worst-case shape for a test — random by design, only acts when a timer fires, output is an infinite stream. The tempting test is "wait three seconds, assert something changed". That passes when the code is broken in most of the interesting ways and costs you three seconds per run.

Three things are injected here: the clock, the dispatcher, and the Random itself. With a seeded Random the walk is reproducible, so a test asserts an exact price rather than a direction. With an injected clock and dispatcher, time advances when the test says so and nothing sleeps.

And the parts worth testing most were pushed out of the stream entirely. The direction accumulator is a pure function on an immutable snapshot, tested against a hand-written list with no flow involved. The 24h percentage is arithmetic against a fixed baseline. Push the nondeterminism to the edges and what is left in the middle is arithmetic and comparisons — which is also where all the real bugs turned out to be.

The tell that you got it right: no test in the suite contains a delay, and none assert "greater than zero" where they could assert a number.

Fifteen projects in. This is the one I would show first.

Open source — GitHub link in the comments.

What is the single source of truth in your app, and can you name it in one sentence? 👇

#AndroidDev #Kotlin #Flow #StateFlow #Coroutines #Testing #SoftwareArchitecture #OpenSource #AndroidDeveloper #LearningInPublic`,
});
