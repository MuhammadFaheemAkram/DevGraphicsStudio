import { definePost } from '../../lib/factories';

// 4/8 — The Hilt graph in five files. @Binds vs @Provides, and the one-line
// swap from fake API to real.
export default definePost({
  title: 'THE WHOLE GRAPH\nIN FIVE FILES',
  highlightWord: 'IN FIVE FILES',
  subtitle: 'Everything the app is made of, declared in one folder.',
  layout: 'checklist',
  quote: 'If swapping the fake API for a real one touches more than one file, the seam is in the wrong place.',
  layoutData: {
    heading: 'di/ — 5 Hilt modules',
    items: [
      'DatabaseModule — @Provides the Room database and its DAO',
      'DataStoreModule — @Provides the DataStore, @Binds the source',
      'NetworkModule — @Binds FakeTaskApiService to TaskApiService',
      'RepositoryModule — @Binds both repository implementations',
      'DispatcherModule — @Provides Dispatchers.IO, so tests can replace it',
      'All five @InstallIn(SingletonComponent::class)',
    ],
  },
  linkedinContent: `🔌 AndroidCleanStarter — The Whole Graph In Five Files

Open the di/ folder and you can read the entire app in about two minutes.

DatabaseModule — @Provides the Room database, and the DAO from it
DataStoreModule — @Provides the preferences DataStore, @Binds the settings source
NetworkModule — @Binds FakeTaskApiService to the TaskApiService interface
RepositoryModule — @Binds TaskRepositoryImpl and SettingsRepositoryImpl to their interfaces
DispatcherModule — @Provides Dispatchers.IO as an injectable dependency

Five files. All @InstallIn(SingletonComponent::class). That is the whole dependency graph.

Three things I would point out to anyone structuring their own.

@Binds where you can, @Provides where you must. If Hilt can already construct the class — because it has an @Inject constructor — you only need to tell it which interface that class satisfies, and @Binds does that with an abstract function and no body. @Provides is for the things you have to build yourself: Room.databaseBuilder, the DataStore, the dispatcher. Reaching for @Provides everywhere works, but it hides which dependencies you actually own the construction of.

The fake is one line from being real. NetworkModule binds FakeTaskApiService to TaskApiService. Swapping in a Retrofit implementation means changing that one binding. Every use case, repository and ViewModel depends on the interface, so nothing else in the app can tell the difference. docs/TEMPLATE_USAGE.md has a section that walks exactly this.

Inject the dispatcher, do not call it. DispatcherModule exists so no repository ever hardcodes Dispatchers.IO. That single indirection is what makes the data layer testable — a test injects an immediate dispatcher and the coroutine runs synchronously, no delays, no flakiness. It is five lines and it changes what is testable.

The measure of a composition root: can a new developer read it and know what the app is made of? Five files, one folder, no hunting.

Next post: why the only feature in this kit is built to be deleted.

Open source — GitHub link in the comments.

@Binds or @Provides — do you think about the difference, or reach for one by habit? 👇

#AndroidDev #Kotlin #Hilt #DependencyInjection #CleanArchitecture #SoftwareArchitecture #OpenSource #MobileDevelopment #AndroidDeveloper #LearningInPublic`,
});
