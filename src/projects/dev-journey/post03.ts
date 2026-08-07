import { definePost } from '../../lib/factories';

export default definePost({
  title: 'WHO BUILDS\nTHE TREE?',
  highlightWord: 'TREE',
  subtitle:
    'Topics arrive as a flat list. Something has to turn them into a roadmap.',
  layout: 'folderTree',
  quote:
    'Shape the data before it reaches the screen, and the screen stays simple.',
  layoutData: {
    roots: [
      {
        name: 'Android Developer',
        note: '38% complete',
        children: [
          { name: 'Language foundations', highlighted: true, note: 'Kotlin Fundamentals' },
          { name: 'Async programming', note: 'Coroutines, Flow' },
          { name: 'State management', note: 'StateFlow' },
          { name: 'UI', note: 'Compose' },
          { name: 'Persistence', note: 'Room' },
        ],
      },
    ],
  },
  linkedinContent: `🌳 DevJourney — Who Builds the Tree?

The roadmap screen shows a learning path: sections you can expand, topics inside them, and a progress bar on every section.

The database does not store it that way. Topics come out as a flat list with a section name on each row.

So somebody has to build the tree. There are only two candidates.

Option 1 — the composable does it
Group the list while rendering, count completed topics per group, compute percentages inline. It works, and it puts loops and arithmetic in the middle of your UI code.

Option 2 — the data layer does it
The repository groups topics into sections, calculates each section's completion, and returns a roadmap with its sections already assembled. The screen receives a shape and renders it.

I went with option 2, and the difference is bigger than it sounds.

✅ The screen has no grouping logic — it walks a structure
✅ Section progress is a plain function, so it is testable without a device
✅ The same shaped data feeds the detail screen and the progress indicators
✅ Changing how sections are ordered or counted never touches UI code

There is a general rule hiding in here that I keep coming back to:

A composable should render a shape, not compute one.

Every time I have ignored that, the UI slowly filled up with business logic that was impossible to test and easy to break.

🔗 DevJourney is open source. Link in the comments.

Do you shape data in the repository, or let the screen do it? 👇

#Android #AndroidDevelopment #Kotlin #JetpackCompose #SoftwareArchitecture #CleanArchitecture #MobileDevelopment #OpenSource #LearningInPublic`,
});
