import { definePost } from '../../lib/factories';

// 2/5 — Convention plugins. The Android-specific answer to build-file
// duplication across 13 library modules.
export default definePost({
  title: 'THREE PLUGINS,\nTHIRTEEN BUILD FILES',
  highlightWord: 'THIRTEEN BUILD FILES',
  subtitle: 'Modularize without convention plugins and you copy the same config thirteen times.',
  layout: 'code',
  quote: 'Every module you add multiplies your build configuration. Convention plugins are how you stop that.',
  layoutData: {
    language: 'kotlin',
    filename: 'feature/home/build.gradle.kts',
    code: `plugins {
    id("modularhub.android.library.compose")
}

android {
    namespace = "com.modularhub.feature.home"
}

dependencies {
    implementation(projects.core.designsystem)
    implementation(libs.androidx.navigation.compose)
}`,
    caption: 'compileSdk, minSdk, Java version and the test runner all live in the plugin.',
  },
  linkedinContent: `⚙️ ModularHub — Three Plugins, Thirteen Build Files

Here is the tax nobody warns you about when you split an Android app into modules.

Every library module needs compileSdk. And minSdk. And sourceCompatibility, targetCompatibility, the test instrumentation runner, and the Compose setup if it has UI.

Thirteen library modules means thirteen copies of that. Bump compileSdk and you edit thirteen files. Miss one and you get a build error that points somewhere unhelpful.

The fix is build-logic — a separate included Gradle build holding convention plugins. ModularHub has three:

modularhub.android.library — an Android library: compileSdk, minSdk 24, Java 11, the AndroidJUnitRunner
modularhub.android.library.compose — the same, plus Compose
modularhub.kotlin.library — a plain Kotlin JVM module, no Android SDK at all

So a feature's whole build file becomes: one plugin id, a namespace, and its actual dependencies. Eleven lines, and every line is specific to that module.

Three things this bought me.

Upgrades became one edit. compileSdk lives in AndroidLibraryConventionPlugin. One file, every module follows.

Build files became readable as documentation. When the boilerplate is gone, what is left is the dependency list — which is the only interesting part. You can see :feature:home depends on the design system and nothing else, at a glance, because there is nothing else in the file.

And a plugin id became a statement of intent. Applying modularhub.kotlin.library to :domain is not a shortcut — it is the decision that this module has no Android SDK. The plugin choice is the architectural choice.

The cost is real: build-logic is a separate Gradle build with its own settings file, and it is genuinely confusing the first time. I would still not modularize without it. Around four or five modules the copy-paste stops being tolerable, and the number only goes up.

Next: how four features navigate to each other without importing each other.

Open source — GitHub link in the comments.

Convention plugins, or still copying build config between modules? 👇

#AndroidDev #Kotlin #Gradle #Modularization #JetpackCompose #BuildSystems #SoftwareArchitecture #OpenSource #AndroidDeveloper #LearningInPublic`,
});
