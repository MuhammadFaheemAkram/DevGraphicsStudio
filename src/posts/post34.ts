import type { DevGraphicPost } from '../types/post';

const post34 = {
  title: 'A CLEAN API\nREQUEST\nPATH',
  highlightWord: 'API',
  subtitle: 'Backend code becomes easier when each step has one job.',
  layout: 'flow',
  quote: 'Reliable systems are built from boring, explicit paths.',
  postNumber: { current: 34, total: 36 },
  layoutData: {
    steps: [
      { label: 'Route', detail: 'Accept the request' },
      { label: 'Validate', detail: 'Reject bad input early' },
      { label: 'Use Case', detail: 'Run business rules' },
      { label: 'Repository', detail: 'Read and write data' },
      { label: 'Response', detail: 'Return a stable contract' },
    ],
  },
} satisfies DevGraphicPost;

export default post34;
