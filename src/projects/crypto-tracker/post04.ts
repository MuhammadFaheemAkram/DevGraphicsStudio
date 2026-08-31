import { definePost } from '../../lib/factories';

// 4/5 — Simulation design: mean reversion + per-coin volatility from the seeded week.
export default definePost({
  title: 'A RANDOM WALK\nNEEDS AN ANCHOR',
  highlightWord: 'NEEDS AN ANCHOR',
  subtitle: 'Leave a pure random walk running overnight and Bitcoin is worth eleven dollars.',
  layout: 'flow',
  quote: 'Unbounded variance is not a bug in the maths. It is the maths.',
  layoutData: {
    steps: [
      { label: 'Seed from bundled JSON', detail: 'Real prices, real 24h moves' },
      { label: 'Keep an anchor per coin', detail: 'The seeded price, as a mean to return to' },
      { label: 'Step by a small random amount', detail: 'Scaled by that coins own volatility' },
      { label: 'Pull back toward the anchor', detail: 'Proportional to how far it has strayed' },
      { label: 'Publish one snapshot', detail: 'Every derived screen updates from it' },
    ],
  },
  linkedinContent: `🎲 CryptoTracker — A Random Walk Needs an Anchor

There is no backend here. The live market is a simulation, and making one that stays believable turned out to be more interesting than wiring a real API.

The naive version is three lines: every few seconds, multiply each price by one plus a small random number. It works beautifully for about ten minutes.

Then you leave the app running over lunch and Bitcoin is worth eleven dollars.

That is not a coding bug. It is what a pure random walk does — variance grows without bound, so given enough steps the price goes anywhere, and anywhere includes absurd. The walk has no reason to stay near where it started, because nothing tells it where it started.

So the ticker keeps an anchor: the price each coin was seeded at. Every tick, on top of the random step, it adds a small pull back toward that anchor, proportional to how far the price has strayed. Wander far and the pull strengthens; sit near the anchor and it is negligible.

That is mean reversion, and it is a handful of lines. The market still moves and still surprises you — it just wanders around a plausible number instead of away from one.

The second decision is the one I am happier with, because it is domain knowledge rather than maths.

Volatility is per coin, taken from each coin's own seeded history rather than being one figure for the whole market. A coin that genuinely moved 6% in a day steps around energetically. A stablecoin that moved 0.01% barely twitches.

Without that, USDT visibly wobbles half a percent every two seconds. Tiny detail, and it destroys the illusion instantly for anyone who knows what a stablecoin is — which is precisely the audience for a crypto app. A simulation is not believable because the maths is sound. It is believable because it does not contradict what the viewer already knows.

Two smaller guards: prices are clamped above a floor so a coin can approach zero without crossing into negative money, and seeding is idempotent — it returns early if the market already has prices, because two screens both loading the catalogue must not reset the walk.

That last one is a real difference from the iOS build, where pull-to-refresh re-seeds the ticker and snaps every price back to its starting value. Same design, and the guarantee ended up in the engine on one platform and in the caller on the other.

Next: how you write a passing test for a market that is deliberately random.

Open source — GitHub link in the comments.

Have you had to make a simulation believable rather than merely correct? 👇

#AndroidDev #Kotlin #Flow #Coroutines #Simulation #SoftwareArchitecture #OpenSource #MobileDevelopment #AndroidDeveloper #LearningInPublic`,
});
