import type { DevGraphicPost } from '../../../types/post';

const post04 = {
  template: 'v2',
  seriesName: 'Modern Android in Practice',
  projectName: 'Movie Explorer',
  projectNumber: 1,

  title: 'PROJECT\nSTRUCTURE',
  highlightWord: 'STRUCTURE',

  subtitle:
    'A feature-first organization that keeps responsibilities clear as the app grows.',

  layout: 'folderTree',

  quote:
    'A well-organized project helps developers understand the code before reading it.',

  postNumber: {
    current: 4,
    total: 8,
  },

  layoutData: {
    roots: [
      {
        name: 'app',
        children: [
          {
            name: 'feature',
            highlighted: true,
            children: [
              { name: 'home', note: 'Trending movies' },
              { name: 'search', note: 'Debounced search' },
              { name: 'favorites', note: 'Offline library' },
              { name: 'details', note: 'Movie details' },
              { name: 'settings', note: 'App preferences' },
            ],
          },
          {
            name: 'domain',
            children: [
              { name: 'model' },
              { name: 'repository' },
              { name: 'usecase' },
            ],
          },
          {
            name: 'data',
            children: [
              { name: 'remote' },
              { name: 'local' },
              { name: 'repository' },
              { name: 'mapper' },
            ],
          },
          {
            name: 'core',
            children: [
              { name: 'navigation' },
              { name: 'database' },
              { name: 'network' },
              { name: 'datastore' },
            ],
          },
          {
            name: 'di',
            note: 'Dependency Injection',
          },
        ],
      },
    ],
  },

  linkedinContent:`Project 01 • Movie Explorer • Post 4/8

One of the biggest improvements I made while building Movie Explorer wasn’t adding a new feature—it was organizing the project properly.

Instead of grouping files by type, I separated the project into clear layers and feature modules.

- feature → Screens and UI logic

- domain → Business models and use cases

- data → Repository, local, remote, and mappers

- core → Shared components and infrastructure

- di → Dependency Injection

This structure makes it easier to locate code, understand responsibilities, and add new features without affecting unrelated parts of the project.

As the application grows, maintaining clear boundaries becomes much more valuable than simply keeping the folder tree small.

In the next post, I’ll dive deeper into the Repository Pattern and explain how it coordinates data between the fake API, Room database, and the UI.

GitHub link is in the comments.


#Android #JetpackCompose #Kotlin #MVVM #CleanArchitecture #SoftwareArchitecture #AndroidDevelopment #OpenSource`
} satisfies DevGraphicPost;

export default post04;