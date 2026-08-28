import { definePost } from '../../lib/factories';

// 5/8 — Signature idea. Deletability as the coupling test, with the honest
// audit: TaskCard sits in core/designsystem.
export default definePost({
  title: 'THE SAMPLE FEATURE\nHAS TO DIE',
  highlightWord: 'HAS TO DIE',
  subtitle: 'Whatever you cannot delete cleanly was never really separate.',
  layout: 'pitfall',
  quote: 'Coupling is invisible until you try to remove something.',
  layoutData: {
    trap: {
      title: 'The trap',
      body: 'Ship a sample feature to prove the architecture works, and let it settle wherever it is convenient.',
    },
    consequence: {
      title: 'What happens',
      body: 'It fuses to the kit. AppDatabase lists TaskEntity. AppRoute names task destinations. And TaskCard is sitting in core/designsystem, shared with everything.',
    },
    fix: {
      title: 'The fix',
      body: 'Treat deletion as the test. Try removing it, write down every place that breaks, and ship that list as documentation.',
    },
    note: 'TaskCard takes only primitives — no domain import. Disciplined, and still the wrong folder.',
  },
  linkedinContent: `🪓 AndroidCleanStarter — The Sample Feature Has To Die

Every starter kit ships a sample feature. Mine is a Tasks list.

The mistake is treating that feature as a demo. It is not a demo. It is a test — and the test only runs when you try to delete it.

So I did. Here is the honest audit of my own project.

The clean part. These come out as whole folders:

→ feature/tasks, feature/addtask
→ domain/model/Task, domain/repository/TaskRepository
→ the six task use cases
→ data/task — dao, entity, mappers, the fake API, the repository impl

Scoping the data sources under data/task instead of a shared core/network folder was the single best structural decision in the project. It means the sample feature's data layer is one directory, and one directory is easy to delete.

The part I did not get right:

→ AppDatabase declares entities = [TaskEntity::class] and abstract fun taskDao(). Room will not compile without editing it.
→ AppRoute names task destinations, and StarterApp wires them.
→ TaskCard lives in core/designsystem/component, next to StarterButton and StarterTextField.

That last one is the interesting failure, because on the surface it looks fine.

TaskCard takes only primitives. title, description, isCompleted, createdDate, completionLabel, deleteLabel, and two callbacks. It imports nothing from the domain layer. By the usual rule — no domain types in the design system — it passes.

It still does not belong there. Its name and its entire parameter list were shaped by one feature. Delete Tasks and it is an orphan sitting in shared code that nothing shares. The coupling is not in the imports, it is in the vocabulary, and no dependency rule catches that.

Two conclusions.

Deletability is the real architecture metric. Not layer count, not folder names. Diagrams show the arrows you meant to draw. Deletion shows the ones you actually wrote.

And the leftovers belong in the docs. docs/TEMPLATE_USAGE.md lists what to remove and what needs adjusting afterwards, because pretending the rough edges are not there just makes them someone else's surprise at 11pm.

A sample feature that cannot be deleted is not a sample. It is the app.

Next post: there is a correct order to delete a feature in, and it is not the one you would guess.

Open source — GitHub link in the comments.

Have you ever tried deleting a feature and found out how much was holding on to it? 👇

#AndroidDev #Kotlin #JetpackCompose #CleanArchitecture #SoftwareArchitecture #TechnicalDebt #OpenSource #MobileDevelopment #AndroidDeveloper #LearningInPublic`,
});
