import { definePost } from '../../lib/factories';

// 5/9 — Graphics pass: was the two-column `architecture` layout, which showed
// five sources and one result as two lists. fanOut draws the actual shape —
// one query spreading across five stores and converging on one read model.
export default definePost({
  title: 'SEARCH IS A\nDOMAIN JOB',
  highlightWord: 'DOMAIN',
  subtitle:
    'A search that spans five features cannot belong to one screen.',
  layout: 'fanOut',
  quote:
    'When a feature touches five others, it belongs to the domain — not to a screen.',
  layoutData: {
    input: { title: 'One query', detail: 'A single debounced search field' },
    branches: [
      { title: 'Roadmaps' },
      { title: 'Topics' },
      { title: 'Notes' },
      { title: 'Resources' },
      { title: 'Challenges' },
    ],
    output: {
      title: 'One grouped result',
      detail: 'Grouped by type, counted once, and knows when it is empty',
    },
    note: 'Five DAOs queried in parallel, composed by one use case — never by a composable.',
  },
  linkedinContent: `🔍 DevJourney — Global Search Is a Domain Concern

DevJourney has one search field that searches everything: roadmaps, topics, notes, resources and challenges.

The tempting place to build that is the search screen. It is where the field lives, after all.

I think that is the wrong home, for a simple reason: the screen would then depend on five repositories and own the rules for what counts as a match in each of them. A UI component quietly becomes the most business-heavy class in the app.

So a single use case owns the whole thing. It fans out across the five sources, applies the matching rules, and returns one result object grouped by type with a total count.

The search screen's job shrinks to rendering sections and an empty state.

What that bought me:

✅ Matching rules live in one testable place instead of five
✅ Typing is debounced once, at the top, instead of per source
✅ Adding a sixth searchable type touches one file
✅ The screen has no idea how many repositories exist

There is a heuristic in here I now use deliberately:

Look at a feature's blast radius. The number of things it needs to know about tells you which layer it belongs to. One source — the screen can own it. Five — it is a domain concern wearing a UI costume.

🔗 DevJourney is open source. Link in the comments.

Where does global search live in your architecture? 👇

#Android #AndroidDevelopment #Kotlin #KotlinFlow #CleanArchitecture #SoftwareArchitecture #JetpackCompose #MobileDevelopment #OpenSource #LearningInPublic`,
});
