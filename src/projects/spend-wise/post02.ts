import type { DevGraphicPost } from '../../../types/post';

const post02 = {
  template: 'v2',
  seriesName: 'Modern Android in Practice',
  projectName: 'SpendWise',
  projectNumber: 3,

  title: 'BUSINESS\nLOGIC\nFIRST',
  highlightWord: 'BUSINESS',

  subtitle:
    'Financial calculations belong in the domain layer, not inside the UI.',

  layout: 'architecture',

  quote:
    'Good architecture protects business rules from UI changes.',

  postNumber: {
    current: 2,
    total: 7,
  },

  layoutData: {
    left: {
      title: 'Business Rules',
      items: [
        'Budget Progress',
        'Account Balance',
        'Income vs Expense',
        'Monthly Summary',
      ],
    },

    center: 'Repository',

    right: {
      title: 'Persistence',
      items: [
        'Room Database',
        'Fake API',
        'DataStore',
        'Flow Updates',
      ],
    },
  },

  linkedinContent: `💰 SpendWise — Business Logic Before UI

While building SpendWise, I realized something important:

A finance app is driven by business rules—not screens.

Features like budget tracking, account balances, and monthly summaries aren't UI concerns. They're domain logic.

To keep those rules maintainable, I separated responsibilities:

- The domain layer defines how financial calculations work.
- The Repository coordinates data from Room, DataStore, and the Fake API.
- The UI simply observes state and renders it.

This means a dashboard card never calculates a balance itself. It only displays the value produced by the business layer.

Keeping calculations out of the UI has several advantages:

- Business rules are easier to test.
- Screens stay simple and focused.
- Logic can be reused across multiple features.
- UI changes don't affect financial calculations.

One lesson from this project is that a well-designed architecture isn't about adding more layers—it's about putting logic in the right place.

The complete project is open source, and I'll share the GitHub repository in the comments.

#Android #AndroidDevelopment #JetpackCompose #Kotlin #MVVM #CleanArchitecture #Room #RepositoryPattern #SoftwareArchitecture #OpenSource #LearningInPublic`,
} satisfies DevGraphicPost;

export default post02;