import { definePost } from '../../lib/factories';

// 4/5 — api vs implementation. Gradle-specific, genuinely load-bearing in a
// 14-module graph. Real evidence: domain/build.gradle.kts uses both.
export default definePost({
  title: 'API VERSUS\nIMPLEMENTATION',
  highlightWord: 'IMPLEMENTATION',
  subtitle: 'One keyword decides whether your dependency becomes everyone else’s dependency.',
  layout: 'comparison',
  quote: 'Use api everywhere and you have one module wearing fourteen names.',
  layoutData: {
    left: {
      title: 'api(...)',
      body: [
        'Leaks to whoever depends on you',
        'For types in your public signatures',
        ':domain uses it for :core:model',
        'A use case returns those types',
        'Changing it rebuilds your consumers',
      ],
    },
    right: {
      title: 'implementation(...)',
      body: [
        'Stops at your module boundary',
        'For what you use internally',
        ':domain uses it for Dagger',
        'No consumer needs to see it',
        'Changing it rebuilds only you',
      ],
    },
    centerLabel: 'one keyword',
    favorRight: true,
  },
  linkedinContent: `🔑 ModularHub — api Versus implementation

The smallest decision in a multi-module Gradle build, and one of the most consequential.

Every dependency you declare is either api or implementation.

api means the dependency leaks. Anyone who depends on your module also gets it, transitively, whether they asked or not.

implementation means it stops at your boundary. You can use it; your consumers cannot see it.

Here is :domain in ModularHub:

api(projects.core.common)
api(projects.core.model)
api(libs.kotlinx.coroutines.core)
implementation(libs.dagger)

The api entries are deliberate. A use case in :domain returns an Article, which lives in :core:model, and returns a Flow, which comes from coroutines. Those types appear in :domain's public signatures — so anyone consuming :domain has to be able to name them. Hiding them behind implementation would give features a use case whose return type they cannot express.

Dagger is implementation. :domain uses it for constructor injection internally. No consumer of :domain needs to know it exists.

Two reasons this matters more than it looks.

Build times. Change something in an api dependency and Gradle rebuilds every module downstream. Change an implementation dependency and it rebuilds only that module. In a 14-module graph that is the difference between a fast loop and a slow one.

Coupling you did not choose. Mark everything api and every module transitively sees every other module's dependencies. Your build graph still looks modular in the diagram, and in practice a feature can reach Room because :core:database leaked it three hops up. You get the module count without the isolation.

The rule I settled on: api only for types that appear in your public API. Everything else is implementation. If you are not sure, use implementation — the compiler will tell you immediately when a consumer genuinely needed it, and that error is far cheaper than the coupling.

Next: where repository implementations live when features are modules — and why the iOS build of this project answered differently.

Open source — GitHub link in the comments.

Do you audit api versus implementation, or default to one? 👇

#AndroidDev #Kotlin #Gradle #Modularization #BuildSystems #SoftwareArchitecture #OpenSource #MobileDevelopment #AndroidDeveloper #LearningInPublic`,
});
