import type { DevGraphicPost } from '../../../types/post';

const post06 = {
  template: 'v2',
  seriesName: 'Modern Android in Practice',
  projectName: 'Movie Explorer',
  projectNumber: 1,

  title: 'FAKE API\nREAL\nARCHITECTURE',
  highlightWord: 'ARCHITECTURE',

  subtitle:
    'A fake backend helped me focus on architecture before integrating real network calls.',

  layout: 'comparison',

  quote:
    'Build the architecture first. Replace the data source later.',

  postNumber: {
    current: 6,
    total: 8,
  },

  layoutData: {
    left: {
      title: 'Fake API',
      body: [
        'Predictable responses',
        'No API key required',
        'Easy error simulation',
        'Faster development',
      ],
    },
    right: {
      title: 'Repository Layer',
      body: [
        'Single data source',
        'Switches providers',
        'Coordinates Room',
        'Keeps UI unchanged',
      ],
    },
    centerLabel: '→',
  },

  linkedinContent:`Project 01 • Movie Explorer • Post 6/8

One of my goals with Movie Explorer was to go beyond building screens and spend time testing the architecture.

Instead of testing everything, I focused on the layers that matter most.

- Unit tests for use cases

- ViewModel tests using fake repositories

- Compose UI tests for screen behavior

- Coroutine testing with deterministic execution

Using fake repositories made the ViewModels easy to test because they didn’t depend on the network or the database.

That reinforced one of the biggest lessons from this project:

Good architecture naturally leads to easier testing.

I’m still learning Android testing, but building these tests helped me better understand state management, dependency injection, and separation of concerns.

The final post in this series will be a reflection on what I learned while building Movie Explorer and what I’d improve next.

GitHub link is in the comments.


#Android #JetpackCompose #Kotlin #Testing #JUnit #ComposeTesting #MVVM #SoftwareArchitecture #AndroidDevelopment`
} satisfies DevGraphicPost;

export default post06;