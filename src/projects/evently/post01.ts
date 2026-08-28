import { definePost } from '../../lib/factories';

// 1/7 — Opener. Angle: the first project with a commitment/booking flow.
// Avoids everything spent in Android P01–P05.
export default definePost({
  title: 'EVENTLY',
  highlightWord: 'EVENTLY',
  subtitle: 'The first app I have built where the user commits to something.',
  layout: 'projectHero',
  quote: 'Browsing is cheap. The moment a user commits, your model has to be right.',
  layoutData: {
    description:
      'An event app: discover, search, RSVP, tickets, schedules, organizers. Every previous project stored what the user did. This one stores what the user promised — and a promise has a shape, a lifetime, and a status that changes without anyone touching it.',
    techStack: ['Jetpack Compose', 'MVVM', 'Room', 'Hilt', 'StateFlow', 'Coroutines'],
    features: ['Discover & Search', 'RSVP & Tickets', 'Saved Events', 'Agenda', 'Organizers', 'Fully Offline'],
  },
  linkedinContent: `🚀 Project 06 — Evently

Five projects in, I noticed something about the ones before this.

Movie Explorer stored favourites. ConnectHub stored posts. SpendWise stored transactions. DevJourney stored progress. Momentum stored completions.

All of them store what the user did. Past tense. Facts.

Evently stores something different: what the user promised. An RSVP is a commitment to be somewhere, later. And a commitment behaves unlike a fact:

→ It has a status that changes with no one touching it. Your ticket moves from "upcoming" to "past" while your phone is in your pocket.
→ It produces an artifact. Booking doesn't just set a flag — it creates a ticket that has to survive on its own.
→ It can be withdrawn, and the withdrawal is itself information worth keeping.
→ It sits on top of something you don't control: the event's own schedule.

That shifted the engineering away from platform APIs (which was Momentum's whole subject) and back into the domain model — but a harder kind of modelling than SpendWise's, because time is a participant.

Over the next posts: why online events have no venue, why cancelling is not deleting, what RSVP actually writes, why "upcoming" is not a column, and why saving an event and going to one deserve different storage.

🔗 GitHub link in the comments.

What's the hardest thing you've had to model that changes on its own? 👇

#Android #AndroidDevelopment #Kotlin #JetpackCompose #MVVM #Room #DomainModeling #SoftwareArchitecture #OpenSource #LearningInPublic`,
});
