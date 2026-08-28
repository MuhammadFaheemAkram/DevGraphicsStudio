import { definePost } from '../../lib/factories';

// 2/4 — Freshness metric and merge strategy are one decision. Android's MAX()
// is only safe because its refresh is delete-then-insert.
export default definePost({
  title: 'THE SAME 24 HOURS,\nTWICE AS LONG',
  highlightWord: 'TWICE AS LONG',
  subtitle: 'Two builds, one settings picker, and two different meanings of Fresh.',
  layout: 'pitfall',
  quote: 'Your freshness metric and your merge strategy are not two decisions. They are one.',
  layoutData: {
    trap: {
      title: 'The trap',
      body: 'Decide how you measure cache freshness and how a refresh merges data as if they were unrelated problems.',
    },
    consequence: {
      title: 'What happens',
      body: 'Both builds ship a "24 hours" option. Android calls data Fresh for 24h and Expired after 48. iOS calls it Stale at 12h and Expired at 24. Same label, same enum, half the window.',
    },
    fix: {
      title: 'The fix',
      body: 'Pick the pair together. Android reads MAX(lastUpdated) — safe only because every sync rewrites every row.',
    },
    note: 'Read the other build and you find the bugs the tests agree with.',
  },
  linkedinContent: `🕰️ RoamReady — The Same 24 Hours, Twice As Long

RoamReady models cache freshness as a real value: FRESH, STALE, EXPIRED, EMPTY. There is a CachePolicy data class with one knob, a 24-hour default, and a pure function turning a timestamp into a status. It has its own unit test. I was pleased with it.

Then I built the same app on iOS and compared them, and found two things I could not have found on one platform alone.

First: the same setting means different things.

Android: FRESH up to the expiration, STALE up to twice it, EXPIRED beyond. Pick 24 hours and your data is Fresh all day and does not expire until 48.

iOS: FRESH until half the expiration, STALE until the expiration, EXPIRED after. Pick 24 hours and it is Stale by lunchtime and Expired at midnight.

Same four states. Same picker. Same number. Twice the window. Both have passing tests, because each test encodes its own build's assumption.

Second, and more interesting: the two builds aggregate differently.

Android computes freshness from MAX(lastUpdated) — the newest row across cities and places. iOS uses the OLDEST city timestamp.

The iOS question is the better one. Your cache is only as trustworthy as its most out-of-date part, and reporting Fresh because you touched one row a minute ago is optimistic to the point of dishonest.

And yet the Android one is the one that works — because of a decision made somewhere else entirely.

Android's refresh is not an upsert. It is deleteAll then insert, inside a Room transaction. Every row is rewritten on every sync, so every timestamp is identical, so newest and oldest are the same number. The loose metric is safe precisely because the merge strategy is strict.

iOS upserts and never prunes. A city withdrawn from the feed keeps its old timestamp forever, becomes permanently the oldest row, and pins the status to Expired for good.

So one build picked the careful metric and the merge strategy that undermines it; the other picked the loose metric and the merge strategy that rescues it. Neither pairing was reasoned about. Both shipped.

The lesson I am keeping: how you measure freshness and how you merge data are a single decision. Make them in two files, months apart, and you will not notice which one you actually made.

Next: what a sync should leave behind when it fails halfway.

Open source — GitHub link in the comments.

Oldest row, newest row, or last successful sync — how do you measure it? 👇

#AndroidDev #Kotlin #Room #OfflineFirst #Caching #SoftwareArchitecture #OpenSource #MobileDevelopment #AndroidDeveloper #LearningInPublic`,
});
