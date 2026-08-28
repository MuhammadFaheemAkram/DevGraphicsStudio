import { definePost } from '../../lib/factories';

// 3/5 — Feature isolation, Android flavour: lambdas resolved by the app's
// NavHost. iOS solved the same problem with an injected protocol.
export default definePost({
  title: 'FEATURES TALK\nIN LAMBDAS',
  highlightWord: 'IN LAMBDAS',
  subtitle: 'Home opens Articles without knowing the Articles module exists.',
  layout: 'sequence',
  quote: 'Decoupling is not modules being polite to each other. It is modules being unable to reach each other.',
  layoutData: {
    actors: [':feature:home', ':app', ':feature:articles'],
    steps: [
      {
        from: ':feature:home',
        to: ':app',
        label: 'onOpenArticles()',
        detail: 'A lambda parameter on homeScreen()',
      },
      {
        from: ':app',
        to: ':feature:articles',
        label: 'navigate(ARTICLES_ROUTE)',
        detail: 'The NavHost supplies the lambda',
      },
      {
        from: ':feature:articles',
        to: ':feature:articles',
        label: 'resolve id, build screen',
        detail: 'articleDetailsRoute(articleId)',
      },
    ],
    note: ':feature:home does not depend on :feature:articles. Gradle would not resolve it.',
  },
  linkedinContent: `🚧 ModularHub — Features Talk In Lambdas

The rule that shapes this project:

No feature module may depend on another feature module.

I verified it across all four. :feature:home, :feature:articles, :feature:bookmarks and :feature:settings each depend on core modules and :domain. None of them lists a sibling. That is not a guideline in a doc — it is the dependencies block, so importing a sibling does not resolve.

Which creates the obvious problem. Home has buttons that open Articles, Bookmarks and Settings. Bookmarks opens an article detail screen that belongs to Articles.

The answer: each feature exposes a NavGraphBuilder extension whose cross-feature edges are lambdas.

fun NavGraphBuilder.homeScreen(
    onOpenArticles: () -> Unit,
    onOpenBookmarks: () -> Unit,
    onOpenSettings: () -> Unit,
)

Home says "the user wants to go to Articles" and stops caring. It does not know what Articles is, where it lives, or whether it exists.

The app module's NavHost is where those lambdas get filled in — and it is the only module in the project that imports all four features. Every cross-feature edge in the app is one line there.

The one I like most: bookmarksScreen(onOpenArticle = { navController.navigate(articleDetailsRoute(it)) }). Bookmarks navigates into a screen owned by Articles, having never heard of Articles.

Note the argument is an article ID, not an Article. If routes carried domain models, the navigation surface of every feature would drag :domain along with it. IDs keep the seam thin, and the destination resolves the model itself.

Two practical wins.

Navigation policy lives in one file. Change how article detail is reached and you edit the NavHost, not four features.

And features test in isolation. :feature:home's tests pass in empty lambdas and assert which one fired. No NavHost, no other feature on the classpath.

Decoupling is not modules being careful about each other. It is modules being unable to reach each other, so care is not required.

Next: the one-word Gradle choice that decides what your consumers can see.

Open source — GitHub link in the comments.

How do your feature modules navigate to each other? 👇

#AndroidDev #Kotlin #JetpackCompose #Navigation #Modularization #Gradle #SoftwareArchitecture #OpenSource #AndroidDeveloper #LearningInPublic`,
});
