import { definePost } from '../../lib/factories';

/**
 * A post file authors *content only*. Its number (1/N) comes from its position
 * in the project's post list, so you never hand-number posts. Override
 * `postNumber` only when already-published numbering must not shift.
 *
 * `layout` is the discriminant: change it and TypeScript will require the
 * matching `layoutData` shape. See src/lib/layoutRegistry.ts for all 16 layouts.
 */
export default definePost({
  title: 'YOUR\nHOOK HERE',
  highlightWord: 'HOOK',
  subtitle: 'One supporting line under the title.',
  layout: 'projectHero',
  quote: 'The one-sentence takeaway that anchors the post.',
  layoutData: {
    description: 'What the project is, in one or two sentences.',
    techStack: ['Jetpack Compose', 'MVVM', 'Hilt'],
    features: ['Feature one', 'Feature two', 'Feature three'],
  },
  // Ready-to-publish LinkedIn caption. Shown beside the canvas with a Copy
  // button; never part of the exported image. Plain text only — LinkedIn
  // ignores markdown, so use line breaks, emojis, and → / ✅ for structure.
  linkedinContent: `Project NN — <Project Name>

Your opening line here.

→ point one
→ point two

Closing question? 👇

#Android #AndroidDevelopment #JetpackCompose #Kotlin #LearningInPublic`,
});
