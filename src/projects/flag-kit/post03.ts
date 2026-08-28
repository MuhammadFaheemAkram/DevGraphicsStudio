import { definePost } from '../../lib/factories';

// 3/4 — The default-value contract, and this build gets it wrong: not-eligible
// falls through to the caller's defaultValue, so default=true bypasses rollout.
export default definePost({
  title: 'WHEN YOUR DEFAULT\nBYPASSES THE ROLLOUT',
  highlightWord: 'BYPASSES THE ROLLOUT',
  subtitle: 'Not in the rollout is an answer. This build treats it as the absence of one.',
  layout: 'pitfall',
  quote: 'A default is what you get when the system has nothing to say — not when it says no.',
  layoutData: {
    trap: {
      title: 'The trap',
      body: 'One fallback parameter covering two different situations: the SDK does not know, and the SDK says no.',
    },
    consequence: {
      title: 'What happens',
      body: 'The userId guard sits above the 0 and 100 cases. So a 100% flag is OFF for anonymous users, and a 0% kill switch returns your default — pass true and it will not kill anything.',
    },
    fix: {
      title: 'The fix',
      body: 'Separate them. A default answers "unknown". An exclusion is a computed no and must return false.',
    },
    note: 'iOS checks 0 and 100 before it looks for a userId. Same spec, opposite order.',
  },
  linkedinContent: `⚖️ FlagKit — When Your Default Bypasses the Rollout

Every feature flag read takes a default:

FlagKit.isEnabled("new_checkout", defaultValue = false)

It looks like the least interesting parameter in the API. It is the one I got wrong, and I only saw it because I built this SDK twice and the two builds disagreed.

There are two completely different situations where a flag read cannot hand back a plain yes.

The SDK has nothing to say. The key does not exist. The stored flag is a STRING and you asked for a boolean. The value will not parse. Nothing has been fetched yet. In all of these the SDK genuinely does not know, and your default is exactly the right answer.

The SDK has an answer, and it is no. A targeting rule did not match. Your bucket falls outside a 10% rollout. These are not gaps in knowledge — they are decisions, correctly computed.

Here is this build's evaluator:

return if (evaluationEngine.isEligible(flag, context)) value else defaultValue

One line, both cases. Not eligible falls straight through to the caller's default.

Which is fine until somebody writes this, and it is a perfectly reasonable thing to write:

FlagKit.isEnabled("new_checkout", defaultValue = true)

You want the new checkout on unless something says otherwise. A user outside your 10% rollout is not eligible, so the call returns your default: true. Your 10% rollout is a 100% rollout.

And it gets worse, because of an ordering mistake one level down. The eligibility check reads:

val percentage = flag.rolloutPercentage ?: return true
val userId = context?.userId ?: return false
return rolloutEvaluator.isIncluded(flag.key, userId, percentage)

The userId guard sits ABOVE the code that handles 0 and 100 — those live inside isIncluded, which never gets called without a userId. Two consequences follow, and both are bugs:

A flag at 100% is OFF for anonymous users. Fully rolled out, shipped to everyone, and any user without an id falls through to the default.

A flag at 0% does not kill anything. Zero percent is what you set when a feature is on fire. It returns false from isIncluded, which makes the flag not eligible, which returns the caller's default — so every call site that passed true keeps the burning feature switched on.

The iOS build checks 0 and 100 before it looks for a userId, so its kill switch works and its full rollout reaches anonymous users. Same spec, same fortnight, opposite order, opposite behaviour.

The fix is small: return false on exclusion, keep defaultValue for the genuinely unknown cases. The lesson is bigger than flags. Any API with a fallback parameter has to be explicit about whether that fallback covers only "I do not know" or also "no". Conflating them turns a safety hatch into a bypass.

Credit where it is due — one thing this build does better than iOS: reads are type-gated. Ask getInt for a flag declared STRING and you get your default rather than a hopeful parse, because the flag carries its declared type and the lookup checks it. That is the same instinct applied correctly one layer up.

Next: the five ways these two SDKs disagreed about the same flag.

Open source — GitHub link in the comments.

Does your default mean "unknown", or "no"? 👇

#AndroidDev #Kotlin #FeatureFlags #SDKDevelopment #APIDesign #SoftwareArchitecture #OpenSource #MobileDevelopment #AndroidDeveloper #LearningInPublic`,
});
