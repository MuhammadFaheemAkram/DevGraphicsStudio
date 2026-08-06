import type { DevGraphicPost } from '../../../types/post';

const post01 = {
  template: 'v2',
  seriesName: 'Modern Android in Practice',
  projectName: 'ConnectHub',
  projectNumber: 2,

  title: 'CONNECT\nHUB',
  highlightWord: 'CONNECT',

  subtitle:
    'A production-inspired Android app built to explore scalable architecture.',

  layout: 'projectHero',

  quote:
    'Architecture is what allows features to grow without growing complexity.',

  postNumber: {
    current: 1,
    total: 10,
  },

  layoutData: {
    description:
      'ConnectHub is an open-source Android project that simulates a modern social platform while demonstrating scalable MVVM architecture, offline-first data flow, feature-based organization, and production-inspired engineering practices.',

    techStack: [
      'Jetpack Compose',
      'MVVM',
      'Hilt',
      'Room',
      'StateFlow',
      'DataStore',
    ],

    features: [
      'Authentication',
      'Social Feed',
      'Offline-first Data',
      'Chat System',
      'Feature Modules',
      'Testing',
    ],
  },

  linkedinContent: `🚀 Project 02 — ConnectHub

Movie Explorer taught me how to build a modern Android application.

ConnectHub challenged me to think beyond individual screens and focus on how larger applications stay maintainable as they grow.

Instead of building another demo app, I wanted to simulate the architecture of a production-style social platform.

The project includes features like authentication, social feeds, chat, notifications, bookmarks, offline caching, and settings—but those features were never the real goal.

The real objective was learning how to organize a growing codebase using:

- Jetpack Compose
- MVVM
- Repository Pattern
- Hilt
- Room
- StateFlow
- DataStore
- Fake API interfaces
- Unit & Compose UI testing

Over the next few posts, I'll share the engineering decisions behind this project—from project organization and state management to offline-first architecture, testing, and scalability.

The complete project is open source, and I'll share the GitHub repository in the comments.

If you were building a production Android app today, which engineering topic would you want to explore first?

#Android #AndroidDevelopment #JetpackCompose #Kotlin #MVVM #SoftwareArchitecture #OpenSource #MobileDevelopment #StateFlow #Room #Hilt #LearningInPublic`,
} satisfies DevGraphicPost;

export default post01;