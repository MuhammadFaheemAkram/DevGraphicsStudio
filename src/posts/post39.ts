import type { DevGraphicPost } from '../types/post';

const post39 = {
  template: 'v2',
  seriesName: 'Modern Android in Practice',
  projectName: 'Notes App',
  projectNumber: 1,
  title: 'HOW THE NOTES\nAPP IS\nORGANIZED',
  highlightWord: 'ORGANIZED',
  subtitle: 'Folders should explain ownership before you open a file.',
  layout: 'folderTree',
  quote: 'A project structure is a map of the changes you expect to make.',
  postNumber: { current: 3, total: 4 },
  layoutData: {
    roots: [
      {
        name: 'app',
        children: [
          { name: 'navigation', note: 'app graph' },
          {
            name: 'feature',
            highlighted: true,
            children: [
              { name: 'notes', note: 'screen + state' },
              { name: 'editor', note: 'screen + events' },
            ],
          },
          {
            name: 'core',
            children: [
              { name: 'database', note: 'Room' },
              { name: 'network', note: 'future remote source', collapsed: true },
              { name: 'di', note: 'bindings' },
            ],
          },
        ],
      },
    ],
  },
} satisfies DevGraphicPost;

export default post39;
