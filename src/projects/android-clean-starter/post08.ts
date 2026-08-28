import { definePost } from '../../lib/factories';

// 8/8 — Closer. What a template refuses, and the seven-projects reflection,
// folded into one hero statement.
export default definePost({
  title: 'WHAT IS LEFT WHEN\nTHE APP IS GONE',
  highlightWord: 'THE APP IS GONE',
  subtitle: 'Seven projects in, this is the one with nothing to demo.',
  layout: 'quoteHero',
  quote: 'The best thing a starter kit can be is boring, documented, and easy to leave.',
  layoutData: {
    heroStatement: 'A template is the shape six apps had in common.',
    supportText:
      'No auth, no analytics, no networking library. Every decision made on the next developer’s behalf is one they may have to undo — so the kit ships plumbing and refuses product.',
    points: [
      'Deletability is a better metric than layer count',
      'Five Hilt modules hold everything the app is made of',
      'Refusing a feature is a design decision, not a gap',
      'Writing the removal guide found the coupling',
      'One complete slice beats ten partial ones',
    ],
  },
  linkedinContent: `🧩 AndroidCleanStarter — What Is Left When The App Is Gone

Seven projects into Modern Android in Practice, and this is the first one with nothing to demo.

Movie Explorer was about fetching and displaying. ConnectHub was about real-time state and navigation. SpendWise was about modelling money correctly. DevJourney was about progress and trees. Momentum was about the platform edges you do not own. Evently was about commitment.

Six different problems. AndroidCleanStarter is what did not change between them.

That is really all a template is: the shape your last several apps had in common, extracted before you forget why it was that shape.

The hardest part was not what to include. It was what to refuse.

Not in the kit: authentication, analytics, feature flags, onboarding, a real networking library. Every one of those is a guess about an app that does not exist yet, and guesses cost more to remove than to add. Deleting is slower than writing, because you have to understand code you did not write well enough to be sure nothing else needs it.

In the kit: the layer structure, five Hilt modules, typed navigation, a small design system, Room and DataStore, a fake API behind an interface, one vertical slice proving it all connects, 18 test files, and 11 documents.

What building it taught me:

→ Deletability is a better architecture metric than layer count. Diagrams show the arrows you meant to draw. Deletion shows the ones you wrote.

→ Five files should hold the whole graph. If a new developer cannot read di/ and know what the app is made of, the composition root has leaked.

→ Refusing a feature is a design decision, not a gap.

→ Writing the removal guide found the coupling. TaskCard sitting in core/designsystem was discovered by documenting how to delete it, not by reviewing it.

→ One complete vertical slice beats ten partial examples.

The uncomfortable part: my own kit is not perfectly clean. TaskCard is in the wrong folder. It is written in the docs and it is on the roadmap. A template that pretends to be finished is worse than one that tells you where it is rough.

The best thing a starter kit can be is boring, documented, and easy to leave.

That is the series. Next project starts soon.

Open source — GitHub link in the comments.

What is in your personal starter template? 👇

#AndroidDev #Kotlin #JetpackCompose #CleanArchitecture #SoftwareArchitecture #Hilt #OpenSource #MobileDevelopment #AndroidDeveloper #BuildInPublic`,
});
