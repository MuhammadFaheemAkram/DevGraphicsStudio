import { definePost } from '../../lib/factories';

// 1/8 — Opener. The reframe the whole series hangs on: the product is the
// structure. Counts are real, taken from the repo.
export default definePost({
  title: 'A TEMPLATE\nIS NOT AN APP',
  highlightWord: 'IS NOT AN APP',
  subtitle: 'Project seven has one feature — and it is meant to be deleted.',
  layout: 'statHighlight',
  quote: 'An app is judged by what it does. A template is judged by how fast someone else can start.',
  layoutData: {
    stats: [
      { value: '60', label: 'Kotlin files' },
      { value: '18', label: 'test files' },
      { value: '11', label: 'documents' },
      { value: '5', label: 'Hilt modules' },
    ],
    points: [
      'Six projects so far shipped something a user could open',
      'This one ships the part that comes before that',
      'The only feature is Tasks, and it exists to prove the wiring',
      'Success is measured in time-to-first-real-feature',
    ],
  },
  linkedinContent: `🧱 Project 07 — AndroidCleanStarter

This one is different from the six before it.

Movie Explorer, ConnectHub, SpendWise, DevJourney, Momentum, Evently — each of those was an app. You could open it and do something.

AndroidCleanStarter is a starter kit. It has exactly one feature, a Tasks list, and that feature exists to be deleted.

What is actually in it:

→ 60 Kotlin files
→ 18 test files
→ 11 documents in docs/
→ 5 Hilt modules holding the entire dependency graph

Building it changed how I judge my own architecture.

An app is judged by what it does. You demo it. Features are the evidence.

A starter kit has no features to demo. The only honest question is: how long does it take someone else to clone this, strip it down, and start building something real?

That question is unforgiving. It punishes clever abstractions nobody asked for. It punishes a sample feature that has quietly fused itself into core. It punishes every decision you made on the next developer's behalf that they now have to undo.

And on Android it punishes one more thing that iOS mostly escapes: renaming. Package name, namespace, application ID, every package segment, test sources, Room schema paths. There is a whole post coming on that.

Over the next posts: the one vertical slice that proves every layer, the four types a single task turns into, the five files that hold the whole graph, why the sample feature has to die, the right order to delete a feature in, and what a template should deliberately refuse to include.

Open source — GitHub link in the comments.

What is the first thing you delete from a starter template? 👇

#AndroidDev #Kotlin #JetpackCompose #CleanArchitecture #SoftwareArchitecture #Hilt #OpenSource #MobileDevelopment #AndroidDeveloper #LearningInPublic`,
});
