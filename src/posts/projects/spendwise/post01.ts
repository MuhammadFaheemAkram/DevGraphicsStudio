import type { DevGraphicPost } from '../../../types/post';

const post01 = {
  template: 'v2',
  seriesName: 'Modern Android in Practice',
  projectName: 'SpendWise',
  projectNumber: 3,
  title: 'SPEND\nWISE',
  highlightWord: 'WISE',
  subtitle:
    'A production-inspired finance tracker built to explore business logic, offline-first architecture, and clean Android engineering.',
  layout: 'projectHero',
  quote:
    "Great software isn't defined by its screens—it's defined by the business problems it solves.",
  postNumber: {
    current: 1,
    total: 7,
  },
  layoutData: {
    description:
      'SpendWise is an offline-first personal finance tracker that manages transactions, budgets, accounts, reports, recurring payments, and financial insights while following a modern MVVM architecture.',
    techStack: [
      'Jetpack Compose',
      'MVVM',
      'Room',
      'Hilt',
      'StateFlow',
      'WorkManager',
    ],
    features: [
      'Finance Dashboard',
      'Budget Tracking',
      'Reports & Analytics',
      'Recurring Transactions',
      'Offline Storage',
      'Unit & UI Tests',
    ],
  },
  linkedinContent: `🚀 Project 03 — SpendWise

For my third open-source Android project, I wanted to move beyond architecture and focus on something every production application eventually faces: business logic.

SpendWise is a personal finance tracker built to explore how complex domain rules can be implemented while keeping the codebase clean, testable, and maintainable.

The project includes:
- Dashboard with financial summaries
- Income & expense management
- Budget tracking
- Reports & analytics
- Account management
- Recurring transactions
- Offline-first storage
- Modern Android architecture

While building it, I practiced:
- Jetpack Compose
- MVVM Architecture
- Room Database
- Hilt Dependency Injection
- StateFlow & Coroutines
- WorkManager
- Repository Pattern
- Clean domain modeling
- Unit & Compose UI Testing

Over the next few posts, I'll share the engineering decisions behind this project—from modeling financial data to implementing business rules, offline storage, reporting, and testing.

Rather than explaining Android basics again, this series will focus on solving real product problems with clean architecture.

🔗 Source code is available on GitHub. Link in the comments.

What feature do you think is the hardest part of building a finance application?

#Android #AndroidDevelopment #JetpackCompose #Kotlin #MVVM #SoftwareArchitecture #OpenSource #Room #WorkManager #MobileDevelopment #LearningInPublic`,
} satisfies DevGraphicPost;

export default post01;