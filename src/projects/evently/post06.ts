import { definePost } from '../../lib/factories';

// 6/7 — Cross-platform pair with iOS post06 (allowed): two levels of intent.
export default definePost({
  title: 'SAVED IS\nNOT GOING',
  highlightWord: 'NOT GOING',
  subtitle: 'Two buttons that look alike and mean completely different things.',
  layout: 'beforeAfter',
  quote: 'Interest is reversible and private. A commitment is neither.',
  layoutData: {
    beforeTitle: 'Saved',
    beforeItems: [
      'A private bookmark',
      'Costs the user nothing',
      'Toggle it forever',
      'One flag, no history',
    ],
    afterTitle: 'Going',
    afterItems: [
      'A public commitment',
      'Counts toward attendance',
      'Cancelling is recorded',
      'Produces a ticket',
    ],
    transitionLabel: 'Different lifetimes',
  },
  linkedinContent: `🔖 Evently — Saved Is Not Going

Two buttons sit next to each other on an event: a bookmark and an RSVP. Visually they are siblings. In the model they have almost nothing in common.

Saving is interest. It is private, free, and infinitely reversible. Nobody else is affected, nobody is counting, and toggling it fifty times is meaningless. One Boolean is the correct amount of machinery.

Going is a commitment. Someone is expecting you. It counts toward an attendee number. It produces a ticket you may need at a door. And withdrawing it is not "unsetting a flag" — it is a second decision, with its own moment in time.

The temptation is to unify them. Both are "user is interested in event", both a toggle on a card, both offline-first. One table, one enum, done.

I kept them apart, and the reason is that they have different lifetimes:

→ A save has no history worth keeping. Nobody asks when you bookmarked something.
→ An RSVP has history that matters. When did you book? Which ticket type? Did you cancel, and when?

Once you notice that, the shapes stop looking similar. Saved is a flag on the event. Going is a relationship with a record behind it — which is exactly why cancelling it is a status change rather than a delete.

The broader rule I took from this: before merging two things that look alike, ask whether they need the same history. Two features can share an icon, a screen, even a data source — and still deserve separate models, because one of them needs to remember and the other genuinely does not.

Cheap interest and expensive commitment are different domain concepts wearing the same icon.

🔗 GitHub link in the comments.

Have you merged two "similar" features and regretted it? 👇

#Android #AndroidDevelopment #Kotlin #Room #JetpackCompose #DomainModeling #ProductEngineering #SoftwareArchitecture #OpenSource #LearningInPublic`,
});
