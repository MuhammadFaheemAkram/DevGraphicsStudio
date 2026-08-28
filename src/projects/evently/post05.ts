import { definePost } from '../../lib/factories';

// 5/7 — Cross-platform pair with iOS post05 (allowed): status derived from the
// clock. Android differs honestly — it uses endTime, iOS uses startTime.
export default definePost({
  title: 'UPCOMING IS\nNOT A COLUMN',
  highlightWord: 'NOT A COLUMN',
  subtitle: 'Your ticket moves between tabs while your phone is in your pocket.',
  layout: 'comparison',
  quote: 'If nothing wrote to it, nothing should have to be updated.',
  layoutData: {
    left: {
      title: 'STORED isPast',
      body: [
        'Needs someone to set it',
        'A worker just to stay honest',
        'Wrong whenever it does not run',
        'A fake event that never happened',
      ],
    },
    right: {
      title: 'COMPUTED AT READ',
      body: [
        'endTime < now, every read',
        'Always correct, no job',
        'Nothing to keep in sync',
        'One line, one place',
      ],
    },
    centerLabel: 'VS',
    favorRight: true,
  },
  linkedinContent: `⏱️ Evently — Upcoming Is Not a Column

Here is the bug I did not write, because I thought about it first.

Tickets has two tabs: Upcoming and Past. The obvious implementation is a Boolean column — isPast — set when the event finishes.

Set by whom, though?

The app is closed. Nobody is running. The event ends, and the ticket sits in the wrong tab until something wakes up and notices. You end up scheduling a Worker whose entire purpose is to keep a derived value honest — and if it doesn't run, the UI lies.

So "past" isn't stored. It's computed on read:

isPast = event.endTime < nowMillis

The distinction worth drawing out: there are two ways a ticket leaves the Upcoming tab, and only one of them is an event in the system.

→ The user cancels. That is a real write — recorded, with a timestamp. (Last post.)
→ The event ends. That is not a write at all. Nothing happened. The clock moved.

Storing the second one means inventing an event that never occurred, then building machinery to fake it.

One genuine design question this surfaces: is an event past when it starts, or when it ends? Android Evently uses endTime — a conference you are currently sitting in still counts as Upcoming, which I think is right for an attendee. The iOS version uses startTime. Both are defensible, and the useful part is that it's one expression in one place, so changing my mind costs nothing.

Derive anything the clock alone decides. Store only what somebody actually did.

🔗 GitHub link in the comments.

Is an event "past" when it starts, or when it ends? 👇

#Android #AndroidDevelopment #Kotlin #Room #JetpackCompose #DomainModeling #SoftwareArchitecture #OpenSource #MobileDevelopment #LearningInPublic`,
});
