import { definePost } from '../../lib/factories';

// 7/7 — Closer. reflection (last used in P04) so it does not repeat P05's
// quoteHero closer.
export default definePost({
  title: 'SIX\nPROJECTS IN',
  highlightWord: 'SIX',
  subtitle: 'The question each project asked me was different every time.',
  layout: 'reflection',
  quote: 'The framework questions get easier. The modelling questions keep getting harder.',
  layoutData: {
    statement: 'Every project so far asked one question.\nAnd never the same one twice.',
    points: [
      'Structure',
      'Scale',
      'Correctness',
      'Meaning',
      'Control',
      'Commitment',
    ],
  },
  linkedinContent: `✅ Evently — Six Projects In

Six open-source Android apps this year. Looking back, each one asked a different question — and that turned out to matter more than the features.

→ Movie Explorer — structure. Where does logic go? Composables render, ViewModels hold state, repositories hide data sources.

→ ConnectHub — scale. What breaks when an app gets big? Two navigation graphs, one-time effects instead of state, lifecycle-aware collection.

→ SpendWise — correctness. Money as a type, aggregation somewhere I can test, and never storing what I can calculate.

→ DevJourney — meaning. Catalog data versus learner data, trees built on read, one table for many types.

→ Momentum — control. Permission, channels, worker construction, timing. Put an interface at every platform edge and degrade gracefully when Android says no.

→ Evently — commitment. A promise has a shape, an artifact, a history worth keeping, and a status the clock changes without anyone writing to it.

The thread through all six, and I did not plan it: keep the stored model small, and compute everything else. Favourites, totals, percentages, streaks, reminder schedules, "upcoming" — all derived. What gets stored is the short list of things a person actually did.

Evently sharpened that further. Storing what someone did is easy. Storing what someone promised forces you to ask what changes on its own, what must be preserved exactly as it was, and what is really just a question about the current time.

None of these projects were hard because of Kotlin. They were hard because of decisions — what to model, what to compute, where policy lives, what the user should never wait for.

🔗 GitHub link in the comments.

What question is your current project actually asking you? 👇

#Android #AndroidDevelopment #Kotlin #JetpackCompose #MVVM #DomainModeling #SoftwareArchitecture #Room #OpenSource #LearningInPublic`,
});
