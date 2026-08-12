import { definePost } from '../../lib/factories';

export default definePost({
  title: 'DATA\nFLOW',
  highlightWord: 'FLOW',
  subtitle:
    'Every user action follows a predictable path through the application.',
  layout: 'architecture',
  quote:
    'When data flows in one direction, debugging becomes much simpler.',
  layoutData: {
    left: {
      title: 'Presentation',
      items: [
        'Compose UI',
        'ViewModel',
      ],
    },
    right: {
      title: 'Data',
      items: [
        'Repository',
        'Fake API',
        'Room Database',
      ],
    },
    center: 'Use Case',
  },
  linkedinContent: `Project 01 • Movie Explorer • Post 5/8

One principle I tried to follow throughout Movie Explorer was making data flow predictable.

Whenever a user performs an action, the request follows the same path:

- UI sends an event.

- ViewModel processes the event.

- Use Case executes the business action.

- Repository coordinates the data.

- Fake API or Room provides the data.

- Updated state flows back to the UI.

This separation makes every layer responsible for one thing only.

The UI doesn’t know where the data comes from.

The Repository doesn’t know how the UI is built.

The ViewModel simply transforms user events into UI state.

That clear separation made the project much easier to test and reason about.

In the next post, I’ll explain why I built the app with a Fake API first and how the Repository pattern makes switching to a real backend much easier.

GitHub link is in the comments.


#Android #JetpackCompose #Kotlin #MVVM #StateFlow #RepositoryPattern #AndroidDevelopment #SoftwareArchitecture`,
});
