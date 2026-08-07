import { definePost } from '../../lib/factories';

export default definePost({
  title: 'ONE TABLE\nMANY TYPES',
  highlightWord: 'ONE',
  subtitle:
    'Topics and resources can both be bookmarked. That does not mean it needs two designs.',
  layout: 'decisionMatrix',
  quote:
    'A bookmark is a relationship, not a property of the thing bookmarked.',
  layoutData: {
    question: 'Where should "bookmarked" live?',
    options: [
      {
        title: 'Boolean column',
        pros: ['Trivial to read'],
        cons: ['Repeated on every table', 'Learner data inside content'],
      },
      {
        title: 'Table per type',
        pros: ['Explicit and safe'],
        cons: ['New type means new table', 'Same logic written twice'],
      },
      {
        title: 'One shared table',
        pros: ['Any type, no migration', 'One rule, one place'],
        cons: ['No foreign key safety'],
      },
    ],
    decision: 'One bookmarks table, keyed by target id plus target type.',
  },
  linkedinContent: `🔖 DevJourney — One Bookmarks Table for Everything

DevJourney lets you bookmark topics and resources. Later it will probably be challenges and notes too.

The obvious move is an isBookmarked column on each table. I have shipped that before. It has two problems.

First, it puts learner data inside content rows — the exact thing I split apart everywhere else in this schema.

Second, it does not scale by type. Every new bookmarkable thing means another column, another migration, and another copy of the same toggle logic.

So bookmarking got its own table instead. One row means "this person bookmarked this thing", identified by a target id and a target type. Topics and resources use it today. Adding challenges tomorrow is zero schema changes and zero new logic.

The reframe that made this obvious:

A bookmark is not a property of a topic. It is a relationship between a person and a thing. Relationships belong in their own table.

And the trade-off, stated plainly: a generic target id cannot have a foreign key, so the database can no longer guarantee the bookmarked thing exists. That guarantee moves into code.

For this app that is a fine trade — a stale bookmark is harmless. In a system where orphaned rows cause real damage, I would take the stricter design and accept the extra tables.

Same question, different answer depending on what failure costs. That is usually how these go.

🔗 DevJourney is open source. Link in the comments.

Polymorphic table, or a column per type? Where do you land? 👇

#Android #AndroidDevelopment #Kotlin #Room #DatabaseDesign #DataModeling #SoftwareArchitecture #MobileDevelopment #OpenSource #LearningInPublic`,
});
