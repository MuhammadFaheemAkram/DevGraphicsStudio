import type { ProjectMeta } from '../../types/project';

export const noteMindMeta: ProjectMeta = {
  id: 'note-mind',
  name: 'NoteMind',
  template: 'v2',
  number: 13,
  tagline: 'An AI notes app with no AI in it — and no API key either.',
  description:
    'Notes with an on-device assistant: summarize, extract action items, ask questions. The engineering subject is building the shape of an LLM integration around a fake engine, and being honest about what the fake actually computes.',
  difficulty: 'Advanced',
  platform: 'Android',
  concepts: ['Jetpack Compose', 'Flow', 'Room', 'Hilt', 'DataStore', 'AI Simulation'],
};
