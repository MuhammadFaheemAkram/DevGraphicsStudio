import { definePost } from '../../lib/factories';

// 4/4 — Closer: the five verified divergences. Consistency is the product, and
// two independent builds of one spec produced two products.
export default definePost({
  title: 'THE SAME FLAG,\nTWO ANSWERS',
  highlightWord: 'TWO ANSWERS',
  subtitle: 'I built the same SDK twice and found five ways it disagrees with itself.',
  layout: 'checklist',
  quote: 'Consistency is the entire product. I shipped two versions of it that do not agree.',
  layoutData: {
    heading: 'Same flag, same user, same config',
    items: [
      'Bucketing — user123 lands in bucket 6780 of 10,000 here, 81 of 100 on iOS',
      'No user id — Android excludes, iOS falls back to the base value',
      'A 0% kill switch — Android returns your default, iOS returns false',
      'Malformed version — Android refuses to match, iOS coerces to zero',
      'Country equals US — insensitive on Android, case-sensitive on iOS',
      'Operators — three here, seven on iOS',
    ],
  },
  linkedinContent: `🔀 FlagKit — The Same Flag, Two Answers

The entire promise of a feature flag system is that the same user gets the same answer. Same person, same flag, same rollout, wherever they open your app.

I built this SDK twice — Android and iOS, same spec, same fortnight — and then diffed the two evaluation paths.

They disagree in five ways. All verified in the code, none caught by either test suite, because each suite only ever tests its own assumptions.

Bucketing. Android hashes with SHA-256 into 10,000 buckets. iOS hashes with FNV-1a into 100. Both hash the identical string, "flagKey:userId" — same separator, no salt — and produce completely uncorrelated results.

Concretely: for flag new_checkout and user user123, this build computes bucket 6780 of 10,000 — a value pinned in a committed test. iOS computes 81 of 100. That user is inside a 75% rollout here and outside it there. Across ten thousand synthetic ids at a 50% rollout, almost exactly half get opposite answers, which is what two unrelated hashes of the same string will always give you.

One person with your app on a phone and a tablet can see two different products.

The anonymous user. Partial rollout, no user id to bucket with. Android returns false. iOS falls back to the flag's base value, usually true. So a 10% rollout is 0% for anonymous Android users and 100% for anonymous iOS users.

Exclusion versus absence. Outside the rollout, Android returns the caller's default — so defaultValue = true silently re-enables the feature it just excluded you from. And because the user-id guard sits above the 0 and 100 cases here, a 100% flag is off for anonymous users and a 0% kill switch does not kill anything. iOS checks those boundaries first and gets both right.

Malformed versions. Rule: app version at least 2.4.0. Context: "2.4.0-beta". Android's parser rejects non-digits and the rule does not match. iOS coerces the bad component to zero, reads it as 2.4.0, and matches.

Country casing. Rule: country equals US. Context: "us". Android matches. iOS does not.

And a sixth, less a bug than a trap: Android has three operators, iOS has seven. A rule using notEquals or contains works on one platform and is unrepresentable on the other.

Two things I take from this.

Every one of these is individually defensible. Nobody wrote anything stupid. They are small local judgement calls, each fine in isolation, that add up to two different products.

And this is exactly what the vendors sell. I used to think LaunchDarkly and Statsig were selling a dashboard. They are selling one evaluation engine with one definition of a bucket, shared by every SDK they ship, plus a written spec pinning down what happens with a missing user id and a malformed version string. That is the product. The dashboard is the demo.

If I were continuing this, the fix is not to pick a winner per difference. It is to write the evaluation spec once with test vectors — this key, this user, this percentage, this expected bucket — and make both SDKs pass the same file. Shared behaviour needs a shared test suite, not two teams reading the same paragraph.

That is FlagKit. Eleven projects in, and the first one where building it twice did not just produce better posts. It produced a bug report.

Open source — GitHub link in the comments.

If you run flags across platforms, have you ever diffed the bucketing? 👇

#AndroidDev #Kotlin #FeatureFlags #SDKDevelopment #CrossPlatform #SoftwareArchitecture #OpenSource #MobileDevelopment #AndroidDeveloper #LearningInPublic`,
});
