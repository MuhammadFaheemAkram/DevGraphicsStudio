import { definePost } from '../../lib/factories';

export default definePost({
  title: 'DEV\nJOURNEY',
  highlightWord: 'JOURNEY',
  subtitle:
    'A learning platform built to practise modelling content and progress as two different things.',
  layout: 'projectHero',
  quote:
    'The hardest part of an app is rarely the screens. It is deciding who owns which data.',
  layoutData: {
    description:
      'DevJourney is an offline-first learning hub — roadmaps, topic progress, notes, goals, coding challenges, resources, and analytics — where the catalog is shipped content and everything else belongs to the learner.',
    techStack: [
      'Jetpack Compose',
      'MVVM',
      'Hilt',
      'Room',
      'StateFlow',
      'WorkManager',
    ],
    features: [
      'Learning Roadmaps',
      'Progress Tracking',
      'Notes & Goals',
      'Global Search',
      'Analytics & Streaks',
      'Offline Storage',
    ],
  },
  linkedinContent: `📚 Project 04 — DevJourney

For my fourth open-source Android project I wanted a different kind of problem.

Movie Explorer was about structure. ConnectHub was about scale. SpendWise was about business rules. DevJourney is about data ownership.

It is a personal learning platform — somewhere between roadmap.sh and Notion:

- Learning roadmaps with sections and topics
- Topic progress and completion tracking
- Notes attached to what you are learning
- Daily, weekly and monthly goals
- Coding challenges with status
- Bookmarked resources
- Global search across everything
- Streaks and learning analytics
- Fully offline, with a fake API for the catalog

The interesting problem showed up on day one. A learning app holds two completely different kinds of data: the catalog, which the app ships and can replace at any time, and your progress, which is yours and can never be recovered.

Almost every design decision in this project came from taking that split seriously.

Over the next few posts I will walk through those decisions — how the two data types are separated, who builds the roadmap tree, how bookmarking works across different entities, where global search belongs, and one abstraction I wrote and never used.

I will not be re-explaining Compose, MVVM or Room. Earlier series covered those. This one is about the modelling decisions.

🔗 DevJourney is open source. GitHub link in the comments.

If you built a learning tracker for yourself, what would you actually want it to track? 👇

#Android #AndroidDevelopment #JetpackCompose #Kotlin #MVVM #SoftwareArchitecture #DomainModeling #OpenSource #MobileDevelopment #LearningInPublic`,
});
