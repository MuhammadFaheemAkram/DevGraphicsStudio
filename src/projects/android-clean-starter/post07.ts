import { definePost } from '../../lib/factories';

// 7/8 — Android-specific: renaming is the real onboarding cost. Straight from
// the rename checklist in TEMPLATE_USAGE.
export default definePost({
  title: 'RENAMING IS\nTHE REAL COST',
  highlightWord: 'THE REAL COST',
  subtitle: 'On Android the package name is not a label. It is the filesystem.',
  layout: 'comparison',
  quote: 'A template you cannot rename confidently is a template nobody uses twice.',
  layoutData: {
    left: {
      title: 'What you expect',
      body: [
        'Change the app name',
        'Swap the launcher icon',
        'Start building',
      ],
    },
    right: {
      title: 'What it touches',
      body: [
        'rootProject.name and app_name',
        'namespace and applicationId',
        'Every package segment, refactored',
        'main, test and androidTest sources',
        'The Application class and the theme',
        'Room schema output directory',
      ],
    },
    centerLabel: 'one rename',
    favorRight: true,
  },
  linkedinContent: `🏷️ AndroidCleanStarter — Renaming Is The Real Cost

Here is the step every starter kit skips, and the one that decides whether people use yours a second time.

Renaming it.

On iOS this is mostly cosmetic — a bundle identifier and a handful of symbols. On Android the package name is not a label. It is the directory structure, the applicationId, the namespace, and it is baked into generated code.

The full list, from the kit's own docs:

→ rootProject.name in settings.gradle.kts
→ app_name in strings.xml
→ namespace in app/build.gradle.kts
→ applicationId in app/build.gradle.kts
→ every package segment, via Refactor and Rename — not by dragging files
→ package declarations in src/test and src/androidTest, which the IDE sometimes misses
→ the Application class and the theme
→ launcher icons, About screen content, README and license attribution
→ the Room schema output directory, which is named after the database class

Three things I learned writing that down.

Disable Compact Middle Packages first. With it on, Android Studio shows co.bitfuse.androidcleanstarter as one row and renaming it renames a single directory instead of the segment you meant. Turn it off, rename each segment individually.

Never move the files by hand. It looks equivalent and it is not. Refactor and Rename updates every import and every package declaration; dragging directories leaves you with source files whose package line disagrees with where they live.

Room schemas are the one people miss. Schema JSON paths include the database class name. Rename the database and Room generates a fresh schema directory, and your starter migration history is orphaned. Not a crash — just a decision you should make on purpose rather than discover later.

The kit ends with a rename checklist you can tick off, finishing with the two that matter: CI passes, and the app launches with tests green.

A template you cannot rename confidently is a template nobody uses twice.

Next post: seven projects in, what this one taught me that the other six could not.

Open source — GitHub link in the comments.

How long does renaming an Android project actually take you? 👇

#AndroidDev #Kotlin #Gradle #AndroidStudio #Room #DeveloperExperience #OpenSource #MobileDevelopment #AndroidDeveloper #LearningInPublic`,
});
