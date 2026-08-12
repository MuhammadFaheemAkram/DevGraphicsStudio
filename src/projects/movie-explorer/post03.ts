import { definePost } from '../../lib/factories';

export default definePost({
  title: 'PROJECT\nARCHITECTURE',
  highlightWord: 'ARCHITECTURE',
  subtitle:
    'A simple architecture where every layer has a clear responsibility.',
  layout: 'projectOverview',
  quote:
    "Good architecture makes future changes easier, not today's code longer.",
  layoutData: {
    folderTree: [
      {
        name: 'feature',
        highlighted: true,
        children: [
          { name: 'home' },
          { name: 'search' },
          { name: 'favorites' },
          { name: 'details' },
          { name: 'settings' },
        ],
      },
    ],

    architectureNodes: [
      'Compose UI',
      'ViewModel',
      'Use Case',
      'Repository',
      'Fake API',
      'Room',
    ],

    techSummary: [
      'Compose',
      'MVVM',
      'StateFlow',
      'Repository',
      'Hilt',
      'Room',
    ],

    notes: [
      'UI only observes state',
      'Repository coordinates local and remote data',
      'Business logic stays outside composables',
    ],
  },
  linkedinContent: `Project 01 • Movie Explorer • Post 3/8

Before writing features, I wanted a project structure that would still make sense after the app grows.

Movie Explorer follows a layered architecture where every layer has one responsibility.

- Compose UI renders state.

- ViewModels manage UI state.

- Use Cases contain business actions.

- Repository coordinates data.

- Fake API simulates a real backend.

- Room provides offline persistence.

One thing I learned while building this project is that architecture is less about adding layers and more about defining clear ownership.

When every class has a single responsibility, the project becomes easier to test, maintain, and extend.

In the next post, I’ll show how I organized the folders so new features can be added without creating a messy project structure.

GitHub link is in the comments.

#Android #AndroidDevelopment #JetpackCompose #Kotlin #MVVM #SoftwareArchitecture #Room #Hilt #AndroidDevelopment`,
});
