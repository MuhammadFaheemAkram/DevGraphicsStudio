import { definePost } from '../../lib/factories';

// 2/7 — Cross-platform pair with iOS post02 (allowed): modelling optionality.
// Android's EventLocation uses a locationType enum + nullable venue/city.
export default definePost({
  title: 'ONLINE EVENTS\nHAVE NO VENUE',
  highlightWord: 'NO VENUE',
  subtitle: 'Three shapes for the same idea, and the one I actually shipped.',
  layout: 'decisionMatrix',
  quote: 'Every nullable you add is a state someone has to remember to handle.',
  layoutData: {
    question: 'How should a location that is either online or a physical place be modelled?',
    options: [
      {
        title: 'Enum + nullables',
        pros: ['Stores flat in Room', 'One column per field'],
        cons: ['Online + venue is representable', 'Every reader null-checks'],
      },
      {
        title: 'Sealed interface',
        pros: ['Illegal states impossible', 'when() forces both cases'],
        cons: ['Needs a Room type converter'],
      },
      {
        title: 'Two separate types',
        pros: ['Maximum precision'],
        cons: ['Splits every list that mixes them'],
      },
    ],
    decision: 'Shipped the enum + nullables, with one display label that owns every combination — including the impossible one.',
  },
  linkedinContent: `📍 Evently — Online Events Have No Venue

An event is either online, or it happens somewhere. That sentence is one line of English and three different data models.

Option 1 — a location type enum plus nullable fields:

data class EventLocation(
    val locationType: EventLocationType,
    val venue: String?,
    val city: String?,
)

Option 2 — a sealed interface, so Online carries nothing and InPerson carries a venue and city.

Option 3 — two separate types entirely.

Option 2 is the "correct" answer by the usual rule: make illegal states unrepresentable. With option 1, nothing stops you constructing an online event that also has a venue. The type permits nonsense.

I shipped option 1 anyway, and the reasoning is worth more than the rule.

→ It stores flat. Room persists three simple columns with no type converter. A sealed interface needs custom conversion for something that is, in the end, two strings.
→ The nonsense state never actually arises. Locations are built in exactly one place — the DTO mapper — so there is a single spot where the invariant has to hold.
→ The cost is contained by one function. Every screen asks for the display label, which handles the combinations and returns "Online", "Moscone Center · San Francisco", or a sensible fallback. No composable null-checks a city.

That last point is the real lesson. If you accept a model that permits an invalid state, you owe the codebase one place that handles every combination — including the impossible one. What I would not accept is fifteen composables each doing their own null-check with their own idea of what a missing city means.

Make illegal states unrepresentable when you can. When you deliberately don't, make them unreachable instead — and write down where.

🔗 GitHub link in the comments.

Sealed interface, or flat columns plus a mapper? 👇

#Android #AndroidDevelopment #Kotlin #JetpackCompose #Room #DomainModeling #SoftwareArchitecture #OpenSource #MobileDevelopment #LearningInPublic`,
});
