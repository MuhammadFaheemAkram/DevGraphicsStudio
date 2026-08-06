import type { DevGraphicPost } from '../../../types/post';

const post10 = {
  template: 'v2',
  seriesName: 'Modern Android in Practice',
  projectName: 'ConnectHub',
  projectNumber: 2,

  title: 'PROJECT\nCOMPLETE',
  highlightWord: 'COMPLETE',

  subtitle:
    'ConnectHub became more than a social app—it became a practical exercise in modern Android engineering.',

      layout: 'projectHero',

  quote:
    'Projects end, but the lessons they teach become the foundation for the next one.',

  postNumber: {
    current: 10,
    total: 10,
  },

  layoutData: {
    description:
      'A production-inspired Android social application built to practice scalable architecture, state management, offline persistence, and testing using modern Android technologies.',

    techStack: [
      'Jetpack Compose',
      'MVVM',
      'Hilt',
      'Room',
      'StateFlow',
      'DataStore',
    ],

    features: [
      'Social Feed',
      'Authentication',
      'Chat',
      'Offline Cache',
      'Testing',
      'Open Source',
    ],
  },
  linkedinContent: `🎉 ConnectHub — Project Complete

Over the last 10 posts, I've shared the engineering decisions behind ConnectHub.

The objective wasn't to build another social media application.

It was to create a project that demonstrates how a modern Android application can be structured using current best practices.

Throughout this project I explored:

- Jetpack Compose UI
- MVVM Architecture
- StateFlow and Coroutines
- Repository Pattern
- Hilt Dependency Injection
- Room Database
- DataStore Preferences
- Fake API Layer
- Offline-first thinking
- Unit and Compose UI Testing

More importantly, I learned how these technologies work together rather than as isolated concepts.

Building projects from scratch continues to be one of the best ways for me to understand architecture, improve engineering decisions, and prepare for real production work.

ConnectHub is completely open source, and I'll share the GitHub repository in the comments if you'd like to explore the code.

This is only the second project in my "Modern Android in Practice" series.

Next, I'll start building another Android application that focuses on a different real-world problem and introduces new architectural challenges.

Thanks to everyone who has followed this journey so far. I hope these posts have been useful for anyone learning modern Android development.

#Android #AndroidDevelopment #JetpackCompose #Kotlin #MVVM #SoftwareArchitecture #OpenSource #LearningInPublic #MobileDevelopment`,

} satisfies DevGraphicPost;

export default post10;