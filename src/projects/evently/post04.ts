import { definePost } from '../../lib/factories';

// 4/7 — Cross-platform pair with iOS post04 (allowed): a write that produces an
// artifact. Android also writes an Rsvp record alongside the ticket.
export default definePost({
  title: 'RSVP PRODUCES\nA TICKET',
  highlightWord: 'A TICKET',
  subtitle: 'Some writes set a flag. This one has to leave something behind.',
  layout: 'flow',
  quote: 'A booking is not a boolean. It is a record you must be able to show someone.',
  layoutData: {
    steps: [
      { label: 'Pick a ticket type', detail: 'Free · Standard · VIP · Workshop' },
      { label: 'Validate the choice', detail: 'A type must be selected before submitting' },
      { label: 'Create the ticket', detail: 'Id, type, QR payload, createdAt' },
      { label: 'Record the RSVP', detail: 'status REGISTERED, with its own timestamps' },
      { label: 'Navigate once', detail: 'A sealed effect, not a state flag' },
    ],
  },
  linkedinContent: `🎟️ Evently — RSVP Produces a Ticket

Most writes in an app set a flag. isSaved, isCompleted, isBookmarked. One field flips and the UI catches up.

RSVP is not that, and the difference took me a moment to respect.

Booking an event has to leave something behind — a ticket, with its own id, a type, a QR payload and a creation date. Something the user can open later, at the door, offline, and show to a human.

So one user action performs two writes:

→ Create a Ticket. A new record, not a mutation of the event.
→ Record an Rsvp with status REGISTERED, carrying its own createdAt and updatedAt.

Three things I would underline:

→ The ticket is immutable. It records what was true at the moment of booking. If the event is renamed or moved later, the ticket still says what the user agreed to. That is a feature, not staleness — rewriting history to match the present is how you lose the ability to answer "what did I actually book?".

→ The two writes belong in one place. A ticket without an RSVP record means the UI shows "RSVP" for an event you already booked. An RSVP without a ticket means the Tickets screen has a phantom. They are one operation, so exactly one use case performs it.

→ The navigation afterwards is an effect, not state. Putting "go to my ticket" into UiState means it re-fires on the next configuration change. It happened once, so it goes through a sealed effect instead.

The generalisation: when a write produces an artifact the user can be asked to present, that artifact wants to be its own record with its own lifetime — not a computed view of something else.

🔗 GitHub link in the comments.

Flag, or artifact — how do you model a booking? 👇

#Android #AndroidDevelopment #Kotlin #Room #JetpackCompose #DomainModeling #SoftwareArchitecture #OpenSource #MobileDevelopment #LearningInPublic`,
});
