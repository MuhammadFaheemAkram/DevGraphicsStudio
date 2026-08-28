import { definePost } from '../../lib/factories';

// 3/8 — One task, four types. Honest: three of them are field-identical today.
// The point is the seam, not the difference.
export default definePost({
  title: 'ONE TASK,\nFOUR TYPES',
  highlightWord: 'FOUR TYPES',
  subtitle: 'Three of them are identical today. That is not the argument for them.',
  layout: 'dataModel',
  quote: 'You do not add a boundary because the types differ. You add it so they are allowed to.',
  layoutData: {
    entities: [
      { name: 'TaskDto', fields: ['id: String', 'title: String', 'isCompleted: Boolean', 'createdAt: Long'] },
      { name: 'TaskEntity', fields: ['@PrimaryKey id', 'title: String', 'isCompleted: Boolean', 'createdAt: Long'] },
      { name: 'Task', fields: ['id: String', 'title: String', 'isCompleted: Boolean', 'createdAt: Long'], primary: true },
      { name: 'TaskUiModel', fields: ['id: String', 'title: String', 'isCompleted: Boolean', 'createdDate: String'] },
    ],
    relations: [
      { from: 'TaskDto', to: 'TaskEntity', label: 'toEntity()' },
      { from: 'TaskEntity', to: 'Task', label: 'toDomain()' },
      { from: 'Task', to: 'TaskUiModel', label: 'formatted' },
    ],
    rules: [
      'Only the repository sees TaskDto and TaskEntity',
      'Only the domain layer sees Task',
      'Only the UI sees TaskUiModel',
      'The one real difference today: createdAt: Long becomes createdDate: String',
    ],
  },
  linkedinContent: `🔁 AndroidCleanStarter — One Task, Four Types

A single task in this project exists as four different Kotlin types.

TaskDto — what the API returns
TaskEntity — what Room stores
Task — what the domain layer reasons about
TaskUiModel — what the screen renders

Here is the part most posts about clean architecture leave out.

Three of those four are field-for-field identical right now. Same id, title, description, isCompleted, createdAt. The mapping functions between them are almost pure ceremony.

Only TaskUiModel actually differs, and by one field: createdAt: Long becomes createdDate: String, because formatting a date is a UI concern and the domain has no business knowing your locale.

So is the rest of it over-engineering?

In a product app that never grows — probably. In a starter kit — no, and the reason is worth being precise about.

You do not add a boundary because the types differ. You add it so they are allowed to.

The moment the backend renames a field, the entire cost of that change is one mapper. Not a rename that ripples through every screen. The moment Room needs a column the domain should never see, it goes in TaskEntity and stops there. And the UI formatting split has already paid for itself — it is the one difference that exists today, and it exists because it was easy to put in the right place.

The rules the template enforces:

→ Only the repository ever touches TaskDto and TaskEntity
→ Only the domain layer touches Task
→ Only the UI touches TaskUiModel

I am flagging this openly because a starter kit is the one place where showing the seam early beats the lines it costs. If you copy this structure into a small app and decide two of those types are enough, that is a reasonable call — but make it deliberately, not by accident.

Next post: the five files that hold this entire dependency graph.

Open source — GitHub link in the comments.

Where do you draw the line — how many representations does one entity deserve? 👇

#AndroidDev #Kotlin #CleanArchitecture #Room #SoftwareArchitecture #DomainModelling #OpenSource #MobileDevelopment #AndroidDeveloper #LearningInPublic`,
});
