import type { DevGraphicPost } from '../../../types/post';

const post02 = {
  template: 'v2',
  seriesName: 'Modern Android in Practice',
  projectName: 'Movie Explorer',
  projectNumber: 1,

  title: 'THE\nTECH\nSTACK',
  highlightWord: 'STACK',

  subtitle:
    'Every technology was chosen to solve a specific engineering problem.',

  layout: 'techStack',

  quote:
    'A good tech stack is not about using the newest tools. It is about giving every tool a clear responsibility.',

  postNumber: {
    current: 2,
    total: 8,
  },

  layoutData: {
    categories: [
      {
        title: 'UI',
        technologies: [
          'Jetpack Compose',
          'Material 3',
          'Navigation Compose',
        ],
      },
      {
        title: 'Architecture',
        technologies: [
          'MVVM',
          'Repository Pattern',
          'Use Cases',
        ],
      },
      {
        title: 'State',
        technologies: [
          'StateFlow',
          'Coroutines',
        ],
      },
      {
        title: 'Persistence',
        technologies: [
          'Room',
          'DataStore',
        ],
      },
      {
        title: 'Dependency Injection',
        technologies: [
          'Hilt',
        ],
      },
      {
        title: 'Quality',
        technologies: [
          'JUnit',
          'Compose UI Tests',
        ],
      },
    ],
  },
  linkedinContent:`Project 01 • Movie Explorer • Post 2/8

When I started building Movie Explorer, I didn’t want to add technologies just because they’re popular.

I wanted every tool to have a clear responsibility.

Here’s the stack I used:

🎨 UI
- Jetpack Compose
- Material 3
- Navigation Compose

🏗️ Architecture
- MVVM
- Repository Pattern
- Use Cases

⚡ State Management
- StateFlow
- Kotlin Coroutines

💾 Persistence
- Room
- DataStore

🧩 Dependency Injection
- Hilt

✅ Quality
- JUnit
- Compose UI Testing

One decision I’m particularly happy with is keeping business logic inside the domain and repository layers, while the UI remains focused on rendering state and forwarding user events.

In the next post, I’ll walk through the overall architecture and show how data flows through the app—from the UI down to the fake API and local database.

🔗 Source code is available on GitHub (link in the comments).


#Android #AndroidDevelopment #JetpackCompose #Kotlin #MVVM #SoftwareArchitecture #Hilt #Room #StateFlow #AndroidDevelopment #OpenSource`
} satisfies DevGraphicPost;

export default post02;