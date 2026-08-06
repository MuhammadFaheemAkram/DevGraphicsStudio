import type { DevGraphicPost } from '../../../types/post';

const post03 = {
  template: 'v2',
  seriesName: 'Modern Android in Practice',
  projectName: 'ConnectHub',
  projectNumber: 2,

  title: 'PROJECT\nSTRUCTURE',
  highlightWord: 'STRUCTURE',

  subtitle:
    'A clear folder structure makes a growing codebase easier to navigate and maintain.',

  layout: 'folderTree',

  quote:
    'A project structure should explain ownership before you open a single file.',

  postNumber: {
    current: 3,
    total: 10,
  },

  layoutData: {
    roots: [
      {
        name: 'app',
        children: [
          {
            name: 'core',
            note: 'shared infrastructure',
          },
          {
            name: 'data',
            note: 'repositories & data sources',
          },
          {
            name: 'domain',
            highlighted: true,
            note: 'models & use cases',
          },
          {
            name: 'feature',
            highlighted: true,
            children: [
              { name: 'feed' },
              { name: 'auth' },
              { name: 'chat' },
              { name: 'profile' },
              { name: 'settings', collapsed: true },
            ],
          },
          {
            name: 'di',
            note: 'dependency injection',
          },
        ],
      },
    ],
  },

  linkedinContent: `📁 ConnectHub — Organizing a Growing Android Project

As Android projects grow, finding the right file often becomes harder than writing it.

That's why I spent time thinking about project organization before adding more features.

Instead of grouping everything by type, ConnectHub separates responsibilities into clear layers:

- core → Shared utilities, navigation, design system, and infrastructure.
- data → Fake APIs, Room, DataStore, repositories, and mappers.
- domain → Business models, repository contracts, and use cases.
- feature → Independent feature modules like Feed, Chat, Profile, and Settings.
- di → Dependency injection configuration.

This structure has a few practical benefits:

- New features have a predictable home.
- Shared code stays in one place.
- Business logic remains independent of the UI.
- Testing becomes easier because responsibilities are isolated.
- The project scales without becoming difficult to navigate.

No folder structure is perfect, but a consistent structure reduces cognitive load every time you open the project.

In the next post, I'll explain how data moves through ConnectHub—from the UI all the way to the fake API and local database.

The complete project is open source, and I'll share the GitHub repository in the comments.

#Android #AndroidDevelopment #JetpackCompose #Kotlin #MVVM #CleanArchitecture #SoftwareArchitecture #OpenSource #MobileDevelopment #LearningInPublic`,
} satisfies DevGraphicPost;

export default post03;