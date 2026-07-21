import type { DevGraphicPost } from '../types/post';

const project01Post01 = {
  template: 'v2',
  seriesName: 'Modern Android in Practice',
  projectName: 'Notes App',
  projectNumber: 1,
  title: 'BUILDING A\nNOTES APP\nTHAT LASTS',
  highlightWord: 'LASTS',
  subtitle: 'The first project is where architecture becomes practical.',
  layout: 'checklist',
  quote: 'A small app is the best place to practice the habits that scale.',
  postNumber: { current: 1, total: 4 },
  layoutData: {
    heading: 'Project 01 goals:',
    items: [
      'State has one clear owner',
      'User events are explicit',
      'UI stays independent of data',
      'Storage has a narrow boundary',
      'Previews make iteration faster',
    ],
  },
} satisfies DevGraphicPost;

export default project01Post01;
