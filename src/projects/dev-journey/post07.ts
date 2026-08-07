import { definePost } from '../../lib/factories';

export default definePost({
  title: 'HALF THE\nFILES',
  highlightWord: 'HALF',
  subtitle:
    'Same scope as my previous project. Half as many files. Kotlin allowed it all along.',
  layout: 'metrics',
  quote:
    'One class per file is a Java habit, not a Kotlin rule.',
  layoutData: {
    metrics: [
      { label: 'Domain models', before: '16 files', after: '1 file' },
      { label: 'Use cases', before: '43 files', after: '9 files' },
      { label: 'Entities + DAOs', before: '10 files', after: '2 files' },
      { label: 'Whole project', before: '162 files', after: '75 files' },
    ],
  },
  linkedinContent: `🗃️ DevJourney — Same App, Half the Files

DevJourney and SpendWise are comparable projects: similar screen count, similar architecture, similar amount of logic.

SpendWise is 162 source files. DevJourney is 75.

Nothing was cut. I just stopped writing one declaration per file.

All eight Room entities live in Entities.kt. All the DAOs in Daos.kt. Every domain model in LearningModels.kt. Repository interfaces in Repositories.kt. Use cases grouped per feature instead of one file each.

Kotlin has allowed this from day one. I was following a Java rule that the language does not have.

Why it is better here:

✅ Things that change together now open together
✅ Adding a field to a model no longer means hunting through a folder of 16 one-line files
✅ Reviewing the data model is one file, not a directory tour
✅ Related declarations sit next to the code that gives them meaning

And the limit, because there is one:

This works while a file stays cohesive and readable. A 300-line Entities.kt describing eight tables is easy to navigate. A 2,000-line file holding everything vaguely related is not, and "grouping by cohesion" is not an excuse for building one.

The test I use: could someone guess what is in this file from its name, and is everything in it there for the same reason? If yes, it can stay together.

🔗 DevJourney is open source. Link in the comments.

One class per file, or grouped by cohesion? I suspect this one splits the room. 👇

#Android #AndroidDevelopment #Kotlin #CleanCode #CodeOrganization #SoftwareEngineering #MobileDevelopment #OpenSource #LearningInPublic`,
});
