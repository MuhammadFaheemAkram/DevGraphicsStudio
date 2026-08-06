import type { DevGraphicPost } from '../types/post';

const post22 = {
  title: 'FROM\nCODING TO\nENGINEERING',
  highlightWord: 'ENGINEERING',
  subtitle: 'Writing code is the beginning. Designing systems is the next step.',
  layout: 'pyramid',
  quote:
    'Frameworks change. Engineering principles continue to create value.',
  postNumber: { current: 22, total: 24 },
  layoutData: {
    levels: [
      {
        title: 'Code',
        description: 'Syntax • APIs • Features',
      },
      {
        title: 'Architecture',
        description: 'Responsibilities • Boundaries • Maintainability',
      },
      {
        title: 'Engineering',
        description: 'Trade-offs • Scalability • Long-term Thinking',
      },
    ],
  },
} satisfies DevGraphicPost;

export default post22;