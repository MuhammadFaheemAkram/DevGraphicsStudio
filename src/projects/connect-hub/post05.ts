import { definePost } from '../../lib/factories';

// 5/7 — NEW concept: async choreography. Real: ChatDetailViewModel drives
// isTyping then appends a delayed reply.
export default definePost({
  title: 'THE ILLUSION OF PRESENCE',
  highlightWord: 'ILLUSION',
  subtitle: 'Nobody is on the other end. It still has to feel like someone is.',
  layout: 'sequence',
  quote: 'Responsiveness is a feeling, and feelings are built out of timing.',
  layoutData: {
    actors: ['You', 'App'],
    steps: [
      { from: 'You', to: 'App', label: 'Send a message', timing: '0ms' },
      {
        from: 'App',
        to: 'You',
        label: 'It appears immediately',
        detail: 'Written locally first, so the UI never waits on anything.',
      },
      {
        from: 'App',
        to: 'You',
        label: 'Typing indicator appears',
        detail: 'isTyping flips to true — the pause is doing the work.',
        timing: '~600ms',
      },
      {
        from: 'App',
        to: 'You',
        label: 'The reply arrives',
        detail: 'A coroutine delays, appends the message, and isTyping goes false.',
        timing: '~1.8s',
      },
    ],
    note: 'None of it is real. The timing is what makes it believable.',
  },
  linkedinContent: `💬 ConnectHub — The Illusion of Presence

ConnectHub has no server. There is nobody on the other end of the chat.

It still had to feel like there was — and that turned out to be a timing problem, not a networking one.

The choreography when you send a message:

→ 0ms — you hit send. The message appears immediately, because it's written locally first. The UI never waits.

→ ~600ms — a typing indicator appears. Not instantly: an instant reply feels robotic, like a form validating rather than a person answering. The pause is doing the work.

→ ~1.8s — the reply arrives. A coroutine delays, appends the message, and flips isTyping back to false.

Three things I took from building it:

→ Delay can be a feature. My first version replied instantly and it felt fake. Adding latency made it more convincing — a strange thing to write in a craft obsessed with speed.

→ Your own actions should never be delayed. Only the other party's. That asymmetry is what separates "responsive" from "laggy": the user's input is instant, the simulated world takes its time.

→ The whole effect is one Boolean. isTyping in the UI state, flipped by a coroutine. "Presence" sounds like a hard feature and turned out to be a well-chosen pause.

The broader point: a lot of what users call "fast" or "alive" isn't raw speed. It's whether the timing matches what they expect to happen.

Next post: a feed that never ends.

🔗 GitHub link in the comments.

What's a small timing detail that made your UI feel real? 👇

#Android #AndroidDevelopment #JetpackCompose #Kotlin #Coroutines #UXEngineering #MVVM #OpenSource #MobileDevelopment #LearningInPublic`,
});
