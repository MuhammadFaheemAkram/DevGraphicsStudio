import { definePost } from '../../lib/factories';

// 1/4 — Deterministic bucketing: SHA-256 into 10,000 buckets. Granularity is
// the real argument; the cryptographic hash is the questionable part.
export default definePost({
  title: 'TEN THOUSAND BUCKETS,\nNOT A HUNDRED',
  highlightWord: 'NOT A HUNDRED',
  subtitle: 'One percent is a coarse unit when one percent is fifty thousand people.',
  layout: 'code',
  quote: 'A rollout percentage is a promise that the same person keeps getting the same answer.',
  layoutData: {
    language: 'kotlin',
    filename: 'internal/rollout/PercentageRolloutEvaluator.kt',
    code: `internal fun bucket(flagKey: String, userId: String): Int {
    val bytes = MessageDigest.getInstance("SHA-256")
        .digest("$flagKey:$userId".toByteArray(UTF_8))
    val unsignedPrefix =
        ((bytes[0].toLong() and 0xff) shl 24) or
        ((bytes[1].toLong() and 0xff) shl 16) or
        ((bytes[2].toLong() and 0xff) shl 8) or
        (bytes[3].toLong() and 0xff)
    return (unsignedPrefix % 10_000).toInt()
}

// included when bucket < percentage * 100`,
    caption: 'Same key, same user, same bucket — on every launch, on every device.',
  },
  linkedinContent: `🎲 FlagKit — Ten Thousand Buckets, Not a Hundred

Project 11 is a feature flag SDK: flags, remote config, staged rollouts, targeting. A small honest version of LaunchDarkly or Firebase Remote Config.

The first real problem is a ten-percent rollout.

You want ten percent of users on the new checkout. Not a random ten percent each launch — the same ten percent, until you change the number. A flag that flickers between launches is worse than no flag, because your bug reports stop being reproducible and your metrics turn into noise.

So you hash the user into a bucket. Two decisions in that one line, and I got one right and one arguable.

The right one: ten thousand buckets. Most rollout implementations use a hundred, which caps you at whole-percent steps. That is fine at ten thousand users and useless at ten million, where one percent is a hundred thousand people and "let's try 0.5% first" is exactly what you want to say. Ten thousand buckets means the smallest step is 0.01%, and a percentage is just multiplied by a hundred before the comparison.

The arguable one: SHA-256. Bucketing has no adversary. Nobody is trying to forge their way into your beta. A cryptographic hash buys nothing here and costs a full digest on every evaluation — and nothing memoizes the result, so a flag read inside a recomposition recomputes it every time. The iOS build uses FNV-1a, thirteen lines and no allocations, which is the conventional choice for exactly this job. It is the better call and I did not make it here.

What both builds get right is the property that matters most.

A user is included when their bucket is below the threshold. So raising a rollout from 10 to 25 only ever adds users — it never flips someone who already had the feature back out. Anyone who has had a feature disappear mid-session knows why that matters.

And the hash input is flagKey plus userId, not userId alone. If it were just the user, the same unlucky people would land in the bottom bucket of every experiment forever. Including the key decorrelates the flags.

There is also a strictness difference worth noting: this build validates. A blank key, a blank user id, a percentage outside 0..100 all throw. The iOS build silently clamps instead. For a library, throwing on a programmer error you can only hit during integration is the friendlier option.

Next: why one missing field in your context can turn a flag off for everybody.

Open source — GitHub link in the comments.

How many buckets does your rollout use? 👇

#AndroidDev #Kotlin #FeatureFlags #SDKDevelopment #Hashing #SoftwareArchitecture #OpenSource #MobileDevelopment #AndroidDeveloper #LearningInPublic`,
});
