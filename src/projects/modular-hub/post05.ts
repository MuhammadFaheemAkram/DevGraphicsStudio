import { definePost } from '../../lib/factories';

// 5/5 — Repository location. Android chose in-feature (the NiA pattern); iOS
// chose a separate data module. Same project, two calls.
export default definePost({
  title: 'WHERE DOES THE\nREPOSITORY LIVE',
  highlightWord: 'REPOSITORY LIVE',
  subtitle: 'Domain owns the interface. Someone still has to own the implementation.',
  layout: 'decisionMatrix',
  quote: 'Cohesion and isolation pull in opposite directions here. There is no answer that gets both.',
  layoutData: {
    question: 'Where do repository implementations belong in a modular app?',
    options: [
      {
        title: 'Inside the feature',
        pros: ['One feature, one module', 'No shared data module to coordinate', 'The pattern Google samples use'],
        cons: ['The feature imports Room and the API', 'Two features sharing data must duplicate'],
      },
      {
        title: 'In the app module',
        pros: ['Features stay clean'],
        cons: ['The app becomes a junk drawer', 'Untestable without building the app'],
      },
      {
        title: 'Its own data module',
        pros: ['Features cannot reach the database', 'Shared data has one home'],
        cons: ['Another module in the graph', 'Splits one feature across two places'],
      },
    ],
    decision: 'Inside the feature. :feature:articles owns DefaultArticlesRepository — and imports Room to do it.',
  },
  linkedinContent: `🗄️ ModularHub — Where Does The Repository Live

Clean architecture tells you :domain owns the repository interface. It is quieter about where the implementation goes once your features are Gradle modules.

ModularHub puts it in the feature. :feature:articles contains DefaultArticlesRepository, and its build file declares :core:database and :core:network to make that work.

That is the Now in Android pattern, and the case for it is cohesion. Everything about Articles is in one module — the screen, the view model, the repository, the mapping from entity to domain model. You open one directory and the feature is all there. No hunting across a shared data module for the half of the feature that reads from disk.

I want to be straight about the cost, because it is real.

It means a view model in :feature:articles is two imports away from an ArticleDao. Nothing in the build graph prevents that. The discipline that keeps presentation code out of the database is code review, not the compiler.

And it means shared data needs a decision. :feature:bookmarks also depends on :core:database, because bookmarks live in the same table articles do. Two features, one table, two modules that know about it.

The alternative is a separate data module. Features would then depend only on :domain interfaces and could not import Room at all — not "should not", could not. That is what the iOS build of ModularHub does: a DataRepositories target is the only place that sees Domain, networking and persistence together, and FeatureArticles has no persistence dependency whatsoever.

Same project, same week, two platforms, two different calls. I did not do that to be clever — I did it because I wanted to feel both.

Having built both: the extra module buys a guarantee, and costs you a feature split across two places. On Android, where the community pattern is feature-owned data and the tooling assumes it, I would keep it in the feature. On iOS, where I was already paying for a fine-grained package graph, the extra target was nearly free.

Cohesion and isolation pull in opposite directions here. Anyone who tells you one answer is correct has only built it one way.

That is ModularHub. Five posts, five things I had not built before.

Open source — GitHub link in the comments.

Feature-owned repositories or a shared data module? 👇

#AndroidDev #Kotlin #CleanArchitecture #Modularization #Gradle #JetpackCompose #SoftwareArchitecture #OpenSource #AndroidDeveloper #LearningInPublic`,
});
