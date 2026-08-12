import { definePost } from '../../lib/factories';

export default definePost({
  title: 'THE UNUSED\nABSTRACTION',
  highlightWord: 'UNUSED',
  subtitle:
    'I wrote a generic state wrapper on day one. Ten screens later, nothing imports it.',
  layout: 'beforeAfter',
  quote:
    'A shared shape was worth more than a shared type.',
  layoutData: {
    beforeTitle: 'What I planned',
    beforeItems: [
      'One generic UiState<T>',
      'Loading, Empty, Success, Error',
      'Every screen wraps its data',
      'Consistency by shared type',
    ],
    afterTitle: 'What shipped',
    afterItems: [
      'One state class per screen',
      'Same four questions answered',
      'The generic type unused',
      'Consistency by convention',
    ],
    transitionLabel: 'Reality',
  },
  linkedinContent: `🪤 DevJourney — The Abstraction I Wrote and Never Used

On day one of DevJourney I wrote a generic UiState wrapper: Loading, Empty, Success, Error. Every screen would wrap its data in it. It felt like the responsible, senior thing to do.

Ten screens later, not one of them imports it.

Here is what actually happened. No screen only needs "data or no data". The roadmaps screen needs a search query and a category filter next to its list. Search needs the query that produced the results, so late results can be discarded. Analytics needs several numbers at once. Settings is all toggles.

Wrapping that in Success<T> meant either stuffing everything into T, or fighting the wrapper to add one more field.

So every screen ended up with its own state class. And every one of them still answers the same four questions: is it loading, is it empty, what is the data, what went wrong.

The convention held. The abstraction did not.

That distinction is the thing I am taking from this project. What I wanted was consistency between screens — and I got it from an agreed shape, not from a shared generic type. The type was a guess about the future made before I had written a single screen.

I could delete that file today and nothing would break. Which is exactly what makes it a clean example of premature abstraction, and why I left it in the repo instead of quietly removing it.

Every codebase has one. Mine is a sealed interface with four cases and zero usages.

🔗 DevJourney is open source. Link in the comments.

What is an abstraction you built and never used? 👇

#Android #AndroidDevelopment #Kotlin #SoftwareArchitecture #CleanCode #SoftwareEngineering #JetpackCompose #MobileDevelopment #OpenSource #LearningInPublic`,
});
