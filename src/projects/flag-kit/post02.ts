import { definePost } from '../../lib/factories';

// 2/4 — Targeting: AND across rules, absent attribute fails, null context
// fails, case-insensitive country, strict version parsing (refuse malformed).
export default definePost({
  title: 'AN ABSENT ATTRIBUTE\nIS NOT A WILDCARD',
  highlightWord: 'IS NOT A WILDCARD',
  subtitle: 'Forget to set country, and every country-targeted flag is off. For everyone.',
  layout: 'decisionMatrix',
  quote: 'A rule the context cannot answer is not skipped. It fails.',
  layoutData: {
    question: 'A rule targets country. The context has no country. Now what?',
    options: [
      {
        title: 'Skip the rule',
        pros: ['The flag still works', 'Forgiving of incomplete context'],
        cons: ['A targeted flag silently becomes untargeted', 'Ships to people you excluded on purpose'],
      },
      {
        title: 'Fail the rule',
        pros: ['Never ships to an unverified audience', 'A missing field looks like a flag that does nothing'],
        cons: ['One forgotten field disables the flag for everybody'],
      },
      {
        title: 'Throw',
        pros: ['Impossible to miss'],
        cons: ['A library that crashes the host over a config mismatch'],
      },
    ],
    decision: 'Fail the rule — and fail a null context too. Rules combine with AND.',
  },
  linkedinContent: `🎯 FlagKit — An Absent Attribute Is Not a Wildcard

Targeting is the half of a feature flag system that looks trivial and is not.

A rule is three things: an attribute, an operator, a value. Country equals DE. App version at least 2.4.0. User id ends with @internal.

Three decisions define the semantics here.

Rules combine with AND. Every rule must match. A flag with no rules matches everybody. Adding a rule can only narrow an audience, never widen it — the same monotonicity idea as the rollout percentage.

A null context fails. If there are rules and no context at all, nothing matches. Not a pass, not a crash — no.

And a rule whose attribute is missing from the context does not match.

That last one is the footgun. If you have a country rule and you never set country on the evaluation context, the rule cannot be satisfied. Combined with AND, the flag is off — not for some users, for all of them, permanently, until somebody notices.

I still think failing closed is right. The alternative treats an unanswerable rule as a pass, which means a flag you carefully limited to Germany quietly ships worldwide the moment your context is incomplete. Failing closed makes the bug look like a feature that does nothing. Failing open makes it look like an incident.

The principle generalises past flags: when a system cannot evaluate a condition, "unknown" must not collapse into "yes".

Two details in this build I would keep.

Country comparison is case-insensitive; everything else is exact. Locale APIs hand you "US" or "us" depending on where you got it, and nobody authoring a rule means for that to matter. It is a deliberate exception rather than a blanket ignoreCase, which would have made user-id matching sloppy.

The version comparator refuses malformed input rather than guessing. Parse "2.4.0-beta" and it returns null, so the rule does not match. The iOS build coerces the unparseable component to zero, reads it as 2.4.0, and matches. Refusing is the safer failure: a rule that quietly matches on data you could not parse is worse than one that quietly does not.

One thing I would change: three operators is thin. EQUALS, VERSION_GREATER_THAN_OR_EQUAL, ENDS_WITH. The iOS build has seven, so a rule written with notEquals or contains is expressible there and meaningless here — which is its own problem, and the subject of the last post.

Next: what a default value actually promises — and why this build gets it wrong.

Open source — GitHub link in the comments.

Fail open or fail closed on an unanswerable rule? 👇

#AndroidDev #Kotlin #FeatureFlags #SDKDevelopment #APIDesign #SoftwareArchitecture #OpenSource #MobileDevelopment #AndroidDeveloper #LearningInPublic`,
});
