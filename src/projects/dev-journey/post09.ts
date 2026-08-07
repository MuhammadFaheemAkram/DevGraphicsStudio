import { definePost } from '../../lib/factories';

export default definePost({
  title: 'FOUR\nPROJECTS IN',
  highlightWord: 'FOUR',
  subtitle:
    'Movie Explorer, ConnectHub, SpendWise, DevJourney — and the question keeps changing.',
  layout: 'reflection',
  quote:
    'Every project should change the question you are trying to answer.',
  layoutData: {
    statement: 'The Android questions got easier.\nThe modelling questions got harder.',
    points: ['Structure', 'Scale', 'Rules', 'Ownership'],
  },
  linkedinContent: `🧭 DevJourney — Four Projects In

DevJourney is my fourth open-source Android project this year. Looking back, each one answered a different question.

Movie Explorer — how do I structure an app?
Layers, boundaries, and where each responsibility belongs.

ConnectHub — does that structure survive scale?
What happens to those boundaries when features start multiplying.

SpendWise — where do business rules belong?
Calculations, derived values, and naming trade-offs instead of hiding them.

DevJourney — who owns which data?
Shipped content versus the learner's own progress, and what that split changes.

The Android part got easier every time. Compose, Hilt, Room, Flow, StateFlow — somewhere in project two those stopped being the hard bit.

What got harder is deciding what the app actually is. Which data is replaceable. What belongs in the domain and what belongs on a screen. When an abstraction is earning its place, and when it is just a file nobody imports.

That is a trade I would take every time. Framework knowledge has a shelf life. Modelling judgement compounds.

Four projects, four questions, and a much better sense of which question to ask first.

Next project is already picked. Different domain, new problem I have not solved before.

🔗 All four projects are open source. Links in the comments.

Which of your own projects taught you the most, and what question did it answer? 👇

#Android #AndroidDevelopment #Kotlin #JetpackCompose #SoftwareArchitecture #DomainModeling #CleanArchitecture #MobileDevelopment #OpenSource #LearningInPublic`,
});
