import { definePost } from '../../lib/factories';

export default definePost({
  title: 'TWO KINDS\nOF DATA',
  highlightWord: 'TWO',
  subtitle:
    'One of these you can download again. The other one you cannot.',
  layout: 'comparison',
  quote:
    'Data you can refetch and data you can never recover deserve different tables.',
  layoutData: {
    left: {
      title: 'CATALOG DATA',
      body: ['Roadmaps', 'Topics', 'Resources', 'Ships with the app', 'Replaceable'],
    },
    right: {
      title: 'LEARNER DATA',
      body: ['Progress', 'Bookmarks', 'Notes', 'Created by the user', 'Irreplaceable'],
    },
    centerLabel: 'VS',
  },
  linkedinContent: `🗂️ DevJourney — A Learning App Holds Two Kinds of Data

This was the first design decision in DevJourney, and it shaped everything after it.

A learning app stores two things that look similar and behave nothing alike:

Catalog data — roadmaps, topics, resources. The app ships it. It can be refreshed, corrected, or replaced whenever.

Learner data — progress, bookmarks, notes. The person created it. If it disappears, it is gone.

Treating those the same is how apps lose people's work.

So the schema keeps them apart. Topics live in one table. Completion lives in a separate progress table, keyed by topic. Marking a topic complete never touches the topic itself — it writes a row that says "this person finished this, at this time."

The two are joined back together when the screen asks for them. The UI receives one Topic object with isCompleted on it and never knows there were two tables.

That gives me a clean rule: the catalog can be rewritten without risking a single thing the learner produced.

Now the honest part.

I applied that rule to topics and broke it for coding challenges. A challenge row carries its own status and solution notes — content and learner data sharing one row. It works today, and it is the one place in the schema where those lifecycles are still tangled.

I would rather name that than pretend the design is uniform. Knowing where your own rule is broken is worth more than believing it is not.

🔗 DevJourney is open source. Link in the comments.

How do you separate shipped content from user-generated state in your apps? 👇

#Android #AndroidDevelopment #Kotlin #Room #DataModeling #SoftwareArchitecture #DomainModeling #MobileDevelopment #OpenSource #LearningInPublic`,
});
