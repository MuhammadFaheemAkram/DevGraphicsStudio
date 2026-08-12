import { definePost } from '../../lib/factories';

// 6/7 — NEW concept: the feed's read path. Real code is manual page-based
// paging (page, canLoadMore, isLoadingMore) — deliberately NOT Paging 3.
export default definePost({
  title: 'A FEED THAT NEVER ENDS',
  highlightWord: 'NEVER ENDS',
  subtitle: 'Infinite scroll is three states pretending to be one.',
  layout: 'flow',
  quote: 'Users never see your loading strategy. They only feel it.',
  layoutData: {
    steps: [
      { label: 'Cached posts render first', detail: 'Room, before any request' },
      { label: 'Page 1 refreshes the cache', detail: 'isRefreshing = true' },
      { label: 'Scroll reaches the end', detail: 'isLoadingMore = true' },
      { label: 'Page N appends', detail: 'canLoadMore from the returned size' },
      { label: 'Nothing blocks the user', detail: 'Scroll, like, bookmark stay local' },
    ],
  },
  linkedinContent: `📰 ConnectHub — A Feed That Never Ends

A social feed looks like the simplest screen in the app. It's a list. You scroll it.

It's actually three different loading states wearing one name, and collapsing them is where feeds go wrong.

How ConnectHub's feed works:

→ Cached posts render first, straight from Room, before any request goes out. Open the app on a plane and you still see your feed.
→ Page 1 refreshes that cache in the background.
→ When you scroll to the end, the next page is requested and appended.
→ Whether more pages exist is answered by the size of what came back.

The detail that mattered most: "am I refreshing?" and "am I loading more?" are not the same state.

Collapse them into one isLoading and you get a full-screen spinner thrown over content the user was already reading. Two flags — isRefreshing and isLoadingMore — mean the pull-to-refresh indicator and the footer spinner can each do their own job.

The second detail: you need an honest answer to "is that everything?". Guess it and you either get a footer spinner that never resolves, or a feed that stops early while more posts exist.

I deliberately did this by hand rather than reaching for Paging 3. For a fake API with a handful of pages, the library's machinery would have hidden the very thing I wanted to understand. Paging 3 is the right answer for a real backend; writing it manually once is the right answer for learning what it does.

Users never see your loading strategy. They only feel it.

Final post next.

🔗 GitHub link in the comments.

Paging 3 or hand-rolled — what do you reach for? 👇

#Android #AndroidDevelopment #JetpackCompose #Kotlin #Room #Coroutines #Performance #MVVM #OpenSource #LearningInPublic`,
});
