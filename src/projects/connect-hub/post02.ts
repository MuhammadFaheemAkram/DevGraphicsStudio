import { definePost } from '../../lib/factories';

// 2/7 — NEW concept: session-driven navigation graph switching. Real code:
// ConnectHubNavHost -> authGraph / mainGraph.
export default definePost({
  title: 'TWO GRAPHS, ONE APP',
  highlightWord: 'TWO GRAPHS',
  subtitle: 'The session decides which half of the app even exists.',
  layout: 'stateMachine',
  quote: 'When one value owns the answer, no screen has to ask.',
  layoutData: {
    states: [
      { name: 'checking', detail: 'Reading the saved session from DataStore', kind: 'initial' },
      { name: 'authGraph', detail: 'Login and Sign Up only' },
      { name: 'mainGraph', detail: 'Feed, chat, profile, settings', kind: 'active' },
    ],
    transitions: [
      { from: 'checking', to: 'mainGraph', label: 'a token was found' },
      { from: 'checking', to: 'authGraph', label: 'nothing saved' },
      { from: 'authGraph', to: 'mainGraph', label: 'login succeeds' },
      { from: 'mainGraph', to: 'authGraph', label: 'logout' },
    ],
    note: 'The NavHost observes the session. Logging out anywhere rebuilds the graph — no manual popBackStack.',
  },
  linkedinContent: `🔐 ConnectHub — Two Graphs, One App

Before ConnectHub can show anything, it has to answer one question: is someone signed in?

Get it wrong and you get the classic Android bugs — a flash of the login screen for a signed-in user, or a logout that leaves the feed sitting in the back stack.

So the app has two separate navigation graphs, and the session picks between them:

→ checking — reading the saved token from DataStore, behind the splash.
→ authGraph — Login and Sign Up. Nothing else exists.
→ mainGraph — feed, chat, profile, settings.

And the transitions:

→ checking → mainGraph (a token was found)
→ checking → authGraph (nothing saved)
→ authGraph → mainGraph (login succeeds)
→ mainGraph → authGraph (logout)

Two things made this work well:

→ The NavHost observes the session as a StateFlow, not a one-time read. So logging out from deep inside Settings rebuilds the whole graph automatically — no popBackStack chains, no manual cleanup, and no chance of a stale screen surviving.

→ That "checking" state is not optional. Reading DataStore is asynchronous, so without an explicit third state you either block the first frame or flash the wrong graph. Naming the in-between state is what removes the flicker.

The wider lesson: when a question has more than two answers, a Boolean can't express it. isLoggedIn has no way to say "I don't know yet" — and "I don't know yet" is exactly where the bugs live.

Next post: the bug where a one-time event fires again every time you rotate the phone.

🔗 GitHub link in the comments.

Two graphs or one graph with conditional start destination — what do you use? 👇

#Android #AndroidDevelopment #JetpackCompose #Kotlin #NavigationCompose #StateFlow #MVVM #OpenSource #MobileDevelopment #LearningInPublic`,
});
