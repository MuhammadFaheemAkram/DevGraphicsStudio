import { definePost } from '../../lib/factories';

// 1/4 — Offline and stale COMPOSE with data; they are not alternatives to it.
// Verified: ExploreUiState is a flat data class, not a sealed interface.
export default definePost({
  title: 'OFFLINE IS\nNOT A STATE',
  highlightWord: 'NOT A STATE',
  subtitle: 'You can be offline, stale, showing data and carrying an error — all at once.',
  layout: 'beforeAfter',
  quote: 'A sealed interface makes your cases exclusive. Offline-first needs them to overlap.',
  layoutData: {
    beforeTitle: 'The reflex',
    beforeItems: [
      'sealed interface UiState',
      'Loading / Success / Error / Offline',
      'One case at a time',
      'Going offline replaces the screen',
    ],
    afterTitle: 'What shipped',
    afterItems: [
      'One data class, orthogonal fields',
      'isLoading, isRefreshing, cities',
      'isOnline, cacheStatus, lastSyncText',
      'Every city carries its own freshness',
    ],
    transitionLabel: 'they compose',
  },
  linkedinContent: `🧩 RoamReady — Offline Is Not a State

My reflex for screen state in Compose is a sealed interface. Loading, Success, Error. The when block is exhaustive, the compiler has your back, and it reads beautifully.

It is wrong for offline-first, and building RoamReady is where I understood why.

Add Offline as a fourth case and you have just declared that being offline is an alternative to having data. It is not. The whole point of the app is that you are offline AND you have data. That is not an error state, that is the feature.

Here is the honest list of what can be true at the same instant:

→ You are offline
→ Your cached cities are three days old
→ You are looking at those cities right now
→ The refresh you triggered ninety seconds ago failed

A sealed interface forces you to elect one of those as "the" state and demote the rest. Every option is a lie.

So ExploreUiState is a flat data class of orthogonal facts: isLoading, isRefreshing, cities, isOnline, cacheStatus, lastSyncText, errorMessage. Nothing excludes anything. The screen decides what to render: the list, a banner above it, a staleness chip, and the error inline rather than as a full-screen takeover — because a failed refresh when you already have cached cities is not worth losing the screen over.

The detail I like most: freshness is per city. CityUiModel carries its own cacheStatus and lastUpdatedText, because a city you opened this morning and one cached last week are not equally trustworthy.

The rule I took away: exclusive states for things that genuinely exclude each other, flags for things that overlap. Connectivity, staleness and data availability all overlap.

One thing I have to be straight about, and it is not flattering. FakeNetworkMonitor exposes setOnline, and I never wired it to anything — no toggle, no debug menu, not even a test. isOnline is a MutableStateFlow(true) that nothing in the app ever mutates. So the OfflineBanner I put on six screens has never actually appeared, and the offline branch of this state model has never run outside my head. The model is right. It is also unexercised, and those are different claims.

Next: the cache-freshness rule that means 24 hours here and 48 there.

Open source — GitHub link in the comments.

Sealed interface or a flat data class — where do you land? 👇

#AndroidDev #Kotlin #JetpackCompose #OfflineFirst #StateManagement #SoftwareArchitecture #OpenSource #MobileDevelopment #AndroidDeveloper #LearningInPublic`,
});
