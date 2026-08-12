import { definePost } from '../../lib/factories';

// 4/7 — NEW concept: lifecycle-aware collection. Real: collectAsStateWithLifecycle
// used across 16 files.
export default definePost({
  title: 'COLLECT WITH LIFECYCLE',
  highlightWord: 'LIFECYCLE',
  subtitle: 'One word longer, and your app stops working while nobody is looking.',
  layout: 'comparison',
  quote: 'A screen the user cannot see should not be doing work.',
  layoutData: {
    left: {
      title: 'collectAsState',
      body: [
        'Collects while backgrounded',
        'Room queries keep running',
        'Recomposition off-screen',
        'Battery drain nobody sees',
      ],
    },
    right: {
      title: 'collectAsStateWithLifecycle',
      body: [
        'Stops below STARTED',
        'Resumes automatically',
        'Upstream Flow cancels',
        'The default on Android',
      ],
    },
    centerLabel: 'VS',
    favorRight: true,
  },
  linkedinContent: `🔋 ConnectHub — Collect With Lifecycle

Two functions, nine characters apart, and only one of them is correct on Android:

collectAsState()
collectAsStateWithLifecycle()

They look interchangeable. They are not.

collectAsState collects for as long as the composable is in composition. But "in composition" is not the same as "visible". Put your app in the background and that collection keeps going — Room queries keep firing, upstream Flows keep emitting, and recomposition keeps happening for a screen nobody is looking at.

On a feed with a live database query, that's real battery for zero benefit.

collectAsStateWithLifecycle ties collection to the lifecycle instead. Below STARTED it stops collecting and cancels upstream; when the user comes back it resumes automatically.

Why this matters more on Android than elsewhere: our apps are constantly backgrounded. A phone call, a notification, switching apps — the UI stays in composition but is completely invisible. That gap between "composed" and "visible" is where the waste lives.

Every one of the 16 screens in ConnectHub that collects a Flow uses the lifecycle-aware version. It's not an optimisation I went back and added; it's the default I now start from.

The general principle, which outlives the specific API: work should be scoped to the thing that needs it. A screen the user can't see shouldn't be querying a database.

If you're writing collectAsState today, that's the one habit worth changing this week.

🔗 GitHub link in the comments.

Did you switch to collectAsStateWithLifecycle, or is it still on the list? 👇

#Android #AndroidDevelopment #JetpackCompose #Kotlin #Coroutines #StateFlow #Performance #MVVM #OpenSource #LearningInPublic`,
});
