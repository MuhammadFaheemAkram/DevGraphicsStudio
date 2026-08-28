import { definePost } from '../../lib/factories';

// 3/7 — ANDROID-ONLY concept (iOS hard-deletes): cancellation as a status
// transition. Real: Rsvp has status REGISTERED|CANCELLED plus createdAt/updatedAt,
// and a cancelled ticket moves to the Past tab rather than disappearing.
export default definePost({
  title: 'CANCELLED IS\nNOT DELETED',
  highlightWord: 'NOT DELETED',
  subtitle: 'Withdrawing a commitment is a decision, and decisions are worth keeping.',
  layout: 'stateMachine',
  quote: 'Deleting a row throws away the answer to "what happened?"',
  layoutData: {
    states: [
      { name: 'REGISTERED', detail: 'A ticket exists and counts as going', kind: 'active' },
      { name: 'CANCELLED', detail: 'The record stays; the ticket moves to Past' },
      { name: '(deleted)', detail: 'What I deliberately did not do', kind: 'initial' },
    ],
    transitions: [
      { from: 'REGISTERED', to: 'CANCELLED', label: 'user withdraws — updatedAt is stamped' },
      { from: 'CANCELLED', to: 'REGISTERED', label: 'they change their mind again' },
    ],
    note: 'Nothing is removed. The row remembers both the booking and the withdrawal.',
  },
  linkedinContent: `🎫 Evently — Cancelled Is Not Deleted

When a user cancels an RSVP, the obvious implementation is a DELETE. The booking is off, so remove the row.

I modelled it as a status transition instead:

enum class RsvpStatus { REGISTERED, CANCELLED }

data class Rsvp(
    val eventId: String,
    val ticketId: String,
    val ticketType: TicketType,
    val status: RsvpStatus,
    val createdAt: Long,
    val updatedAt: Long,
)

Cancelling flips the status and stamps updatedAt. Nothing is removed.

Why that is worth an extra column:

→ A cancellation is itself information. "Booked and cancelled" is a completely different fact from "never booked", and DELETE erases the difference. Any future feature that cares — reminding someone they backed out, warning an organizer about drop-off, letting a user undo — needs a row that still exists.

→ Re-registering is now a transition, not a resurrection. The user changes their mind again and the same record flips back, keeping its original createdAt. With a delete, you invent a brand-new booking and quietly lose when they first said yes.

→ It composes with the tabs. A cancelled ticket doesn't vanish from the UI — it moves to Past, alongside events that have already happened. Both mean "not something you are going to", which is exactly what that tab is for.

The trade-off is real and worth naming: soft-deleted rows accumulate, and every query now has to say which statuses it wants. Forget that filter and cancelled bookings show up as active. That is the actual danger — not storage, but a query that forgets the new dimension.

I took the trade because this is a domain where history has value. For something genuinely disposable — a dismissed banner, a cache entry — DELETE is the right call and soft-deleting is hoarding.

The question I now ask before writing DELETE: would anyone ever want to know that this used to exist?

🔗 GitHub link in the comments.

Soft delete or hard delete — where do you draw the line? 👇

#Android #AndroidDevelopment #Kotlin #Room #DomainModeling #SoftwareArchitecture #JetpackCompose #OpenSource #MobileDevelopment #LearningInPublic`,
});
