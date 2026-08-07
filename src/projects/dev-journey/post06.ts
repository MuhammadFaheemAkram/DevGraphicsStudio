import { definePost } from '../../lib/factories';

export default definePost({
  title: 'THREE LEVELS\nOF STATE',
  highlightWord: 'THREE',
  subtitle:
    'Not every value deserves the same lifetime. Ask how long it has to survive.',
  layout: 'pyramid',
  quote:
    'How long must this value survive? That answers where it lives.',
  layoutData: {
    // PyramidLayout renders the first level as the widest bar at the bottom, so
    // this list is ordered shortest-lived first to read top-down as app → screen → transient.
    levels: [
      {
        title: 'Transient state',
        description: 'Snackbars and scroll position — born and forgotten in the composable',
      },
      {
        title: 'Screen state',
        description: 'One immutable object per ViewModel, including which sections are expanded',
      },
      {
        title: 'App state',
        description: 'Theme and settings — read once, above the navigation graph',
      },
    ],
  },
  linkedinContent: `🧠 DevJourney — Where Should This Value Live?

It is the question I ask most often while building a screen, and DevJourney answers it with lifetime rather than convenience.

Three levels.

App state
Theme and settings affect every screen, so they are read once at the app root, above the navigation graph. Eleven screens do not each need their own copy of "is dark mode on".

Screen state
One immutable object per ViewModel. Nothing surprising — except one thing I moved deliberately.

Transient state
Snackbars, scroll positions. Born in the composable, forgotten when it leaves. Nobody misses them.

The interesting decision is the middle one.

Which roadmap sections are expanded lives in screen state, not in remember. That looks like over-engineering until you rotate the phone and every section you opened snaps shut. Or you tap into a topic, come back, and the path you were reading is collapsed again.

"Expanded" feels like a UI detail. It is actually part of what the screen is, and the user notices immediately when it does not survive.

My rule now: if losing a value would annoy the user, it is not view state. Ask how long it must survive before deciding where to put it.

🔗 DevJourney is open source. Link in the comments.

Is "expanded" screen state or view state in your codebase? 👇

#Android #AndroidDevelopment #Kotlin #JetpackCompose #StateFlow #MVVM #StateManagement #MobileDevelopment #OpenSource #LearningInPublic`,
});
