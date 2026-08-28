import { definePost } from '../../lib/factories';

// 1/5 — The graph. New vs P07: boundaries the build enforces. Sharpest fact is
// domain being a Kotlin JVM module, so android.* is not on its classpath.
export default definePost({
  title: 'FOURTEEN MODULES,\nONE APP',
  highlightWord: 'ONE APP',
  subtitle: 'In a package structure, a rule is a promise. In a Gradle graph, it is a build failure.',
  layout: 'folderTree',
  quote: 'Architecture you can violate by typing an import is not architecture. It is a naming convention.',
  layoutData: {
    roots: [
      {
        name: ':domain',
        note: 'A Kotlin JVM module. android.* is not on its classpath.',
        highlighted: true,
      },
      {
        name: ':core',
        children: [
          { name: 'model, common', note: 'Types and errors' },
          { name: 'designsystem, ui', note: 'Theme and components' },
          { name: 'network, database, datastore', note: 'Data sources' },
          { name: 'testing', note: 'Fakes, shipped as a module' },
        ],
      },
      {
        name: ':feature',
        children: [
          { name: 'home, articles', note: 'No feature depends on a feature' },
          { name: 'bookmarks, settings', note: 'No feature depends on a feature' },
        ],
      },
      { name: ':app', note: 'The only module that imports all four features.', highlighted: true },
    ],
  },
  linkedinContent: `🧱 ModularHub — Fourteen Modules, One App

Project 07 was a starter kit with clean layers. Every layer was a package, and every rule about those packages was a promise I made to myself.

Project 08 asks a harder question: what if Gradle enforces the rules instead?

ModularHub is a knowledge hub — browse articles, read one, bookmark it, change a setting. Deliberately small features. The subject is the module graph.

14 Gradle modules. 84 Kotlin files. One app module that is the only place importing all four features.

The sharpest boundary in the project is :domain.

It does not use the Android library plugin. It uses a plain Kotlin JVM convention plugin, which means the Android SDK is not on its classpath at all. You cannot import android.content.Context into the domain layer of this app. Not "you should not" — the symbol does not resolve.

That is a different category of guarantee than a folder called domain/. It also means :domain tests are plain JUnit that run on the JVM in milliseconds, with no Robolectric and no device.

The same mechanism does the rest of the work. No feature module lists another feature module in its dependencies — I checked all four. :feature:home depends on :core:designsystem and navigation-compose. That is it. Eleven lines of build file.

An honest finding: :core:ui contains a build.gradle.kts and zero Kotlin files, and nothing depends on it. I created it because the plan said there would be shared UI helpers, and so far everything has fitted in :core:designsystem. An empty module still costs you Gradle configuration time and a file to maintain. Modularization is not free, and I would rather show you the module that has not earned its place than pretend the graph is perfect.

Next: how 13 library modules avoid 13 copies of the same build configuration.

Open source — GitHub link in the comments.

How many modules is too many? 👇

#AndroidDev #Kotlin #Gradle #Modularization #JetpackCompose #SoftwareArchitecture #OpenSource #MobileDevelopment #AndroidDeveloper #LearningInPublic`,
});
