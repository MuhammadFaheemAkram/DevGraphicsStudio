import type { DevGraphicPost } from '../../../types/post';

const post01 = {
  template: 'v2',
  seriesName: 'Modern Android in Practice',
  projectName: 'Movie Explorer',
  projectNumber: 1,
  title: 'MOVIE\nEXPLORER',
  highlightWord: 'EXPLORER',
  subtitle:
    'A production-inspired Android project built to practice modern app architecture.',
  layout: 'projectHero',
  quote:
    'The best learning projects teach engineering, not just implementation.',
  postNumber: {
    current: 1,
    total: 8,
  },
  layoutData: {
    description:
      'Movie Explorer is a fully offline-capable learning project featuring trending movies, search, favorites, settings, fake networking, local persistence, and a complete MVVM architecture.',
    techStack: [
      'Jetpack Compose',
      'MVVM',
      'Hilt',
      'Room',
      'StateFlow',
      'DataStore',
    ],
    features: [
      'Trending & Search',
      'Movie Details',
      'Offline Favorites',
      'Dark mode',
      'Fake API',
      'Unit & UI Tests',
    ],

  },
  linkedinContent:`🚀 Project 01 — Movie Explorer

After completing my 24-post Android Comeback Journey, I wanted to apply those concepts in a real project.

So I built Movie Explorer—a production-inspired Android application designed to practice modern Android development, not just create another movie app.

The focus wasn’t on complex features. It was on building with clean architecture and understanding how different layers work together.

Some of the concepts explored in this project include:
 ✅ Jetpack Compose
 ✅ MVVM Architecture
 ✅ Hilt Dependency Injection
 ✅ Repository Pattern
 ✅ Room Database
 ✅ DataStore Preferences
 ✅ Kotlin Coroutines & StateFlow
 ✅ Navigation Compose
 ✅ Fake API Layer for realistic architecture
 ✅ Unit & UI Testing

Over the next few posts, I’ll break down this project and explain the architectural decisions behind it—from folder structure and data flow to testing and offline support.

I hope these posts help anyone learning modern Android development.

🔗 Source code is available on GitHub. Link in the comments

What topic would you like me to cover first—architecture, testing, or state management?


#Android #AndroidDevelopment #JetpackCompose #Kotlin #MVVM #SoftwareArchitecture #OpenSource #MobileDevelopment #Hilt #Room #StateFlow #LearningInPublic`
} satisfies DevGraphicPost;

export default post01;