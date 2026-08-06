import type { DevGraphicPost } from '../../../types/post';

const post05 = {
  template: 'v2',
  seriesName: 'Modern Android in Practice',
  projectName: 'ConnectHub',
  projectNumber: 2,

  title: 'WHY A\nFAKE\nAPI?',
  highlightWord: 'API',

  subtitle:
    'A production-style architecture without depending on a real backend.',

  layout: 'comparison',

  quote:
    'A learning project should teach architecture, not API integration problems.',

  postNumber: {
    current: 5,
    total: 10,
  },

  layoutData: {
    left: {
      title: 'Direct API Integration',
      body: [
        'Requires backend availability',
        'Changing responses affect development',
        'Harder to test edge cases',
        'Network issues interrupt learning',
      ],
    },

    right: {
      title: 'Fake API Layer',
      body: [
        'Same repository contracts',
        'Predictable responses',
        'Easy error simulation',
        'Fully offline development',
      ],
    },

    centerLabel: 'VS',
  },

  linkedinContent: `🌐 ConnectHub — Why I Used a Fake API

One question I often get is:

"If the app is open source, why not just connect it to a real backend?"

The answer is simple.

The goal of ConnectHub was to practice Android architecture—not backend development.

Instead of calling a real server, I created Retrofit-style interfaces with fake implementations that simulate real network behavior.

This approach provided several benefits:

- The project runs completely offline.
- Network delays can be simulated consistently.
- Error states are easy to reproduce and test.
- Repository logic remains identical to a production application.
- A real backend could be added later without changing the UI layer.

The ViewModels and repositories don't know whether data comes from a fake service or a real server.

They only depend on abstractions.

That separation is one of the biggest advantages of the Repository Pattern.

For a learning project, this removed unnecessary complexity while still allowing me to practice production-inspired architecture.

In the next post, I'll show how ConnectHub combines local storage and remote data to create an offline-first experience.

The complete project is open source, and I'll share the GitHub repository in the comments.

#Android #AndroidDevelopment #JetpackCompose #Kotlin #MVVM #RepositoryPattern #SoftwareArchitecture #OpenSource #LearningInPublic`,
} satisfies DevGraphicPost;

export default post05;