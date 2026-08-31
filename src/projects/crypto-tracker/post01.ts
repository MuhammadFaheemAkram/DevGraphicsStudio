import { definePost } from '../../lib/factories';

// 1/5 — Percentages are not additive. Recompute from a derived baseline.
export default definePost({
  title: 'PERCENTAGES\nDO NOT ADD UP',
  highlightWord: 'DO NOT ADD UP',
  subtitle: 'Up one percent, then up one percent, is not up two percent.',
  layout: 'pitfall',
  quote: 'A percentage of a changing base is not additive. Accumulate them and the error compounds.',
  layoutData: {
    trap: {
      title: 'The trap',
      body: 'Each tick nudges the price by a small percentage, so keep a running 24h change and add each tick to it.',
    },
    consequence: {
      title: 'What happens',
      body: 'After a few hundred ticks the badge reads plus forty percent while the price has barely moved. The drifts add up and the round trips never cancel.',
    },
    fix: {
      title: 'The fix',
      body: 'Reconstruct the price 24h ago once, from the seed. Then recompute the percentage from the live price on every tick.',
    },
    note: 'The badge can now never disagree with the number sitting next to it.',
  },
  linkedinContent: `📉 CryptoTracker — Percentages Do Not Add Up

Project 15 is the portfolio's reactive-streams showcase: a live crypto market where prices move on a timer, the list re-sorts itself, coins flash green and red, and a portfolio revalues on every tick.

The first real bug in it had nothing to do with Flow. It was arithmetic.

Every tick nudges a coin's price by a small random percentage. Each row also shows a 24-hour change badge. So the obvious move is to keep that percentage as a running total and add each tick's drift into it.

That is wrong, and it hides for a while.

Percentages are not additive when the base keeps moving. Up 1% then up 1% is up 2.01%. Worse, a round trip does not cancel: up 10% then down 10% leaves you at 99% of where you started. Adding the drifts means summing numbers that were each measured against a different base.

For the first minute it looks perfect. A few hundred ticks in the badge reports a coin up 40% while the price on the same row has barely moved. Two numbers on one line, disagreeing. That is the kind of bug users screenshot.

The fix is to stop accumulating and start deriving.

When the market is seeded, each coin knows its current price and its real 24h change, so you can reconstruct what it cost 24 hours ago exactly once:

baseline = price / (1 + change / 100)

Keep that. On every tick the percentage is recomputed from the live price against that fixed baseline. It is a pure function of two numbers, so it cannot drift, and the badge cannot contradict the price beside it — they read from the same source.

The general shape, which is not about crypto at all:

If a displayed value is a relationship between two other values, derive it. Do not maintain it. A maintained value needs every future mutation path to remember to update it. A derived value is correct by construction. The moment I found myself about to write "and also update the percentage" in a second place, the design had already gone wrong.

The iOS build hit the identical problem, independently, and documented it in almost the same words.

Next: the Flow operator that can see the previous value.

Open source — GitHub link in the comments.

What is your favourite bug that only appears after the app has been running a while? 👇

#AndroidDev #Kotlin #Flow #Coroutines #JetpackCompose #SoftwareArchitecture #OpenSource #MobileDevelopment #AndroidDeveloper #LearningInPublic`,
});
