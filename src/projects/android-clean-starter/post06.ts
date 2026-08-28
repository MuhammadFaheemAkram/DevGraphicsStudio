import { definePost } from '../../lib/factories';

// 6/8 — Delete outside-in. Straight from TEMPLATE_USAGE: the deletion order
// follows the dependency arrows backwards.
export default definePost({
  title: 'DELETE FROM\nTHE OUTSIDE IN',
  highlightWord: 'THE OUTSIDE IN',
  subtitle: 'Removal follows the dependency arrows backwards. Compile at every step.',
  layout: 'flow',
  quote: 'Delete the callers before the thing they call, and the compiler stays useful the whole way.',
  layoutData: {
    steps: [
      { label: 'Navigation', detail: 'Unwire the routes first' },
      { label: 'UI', detail: 'Screens, ViewModels, UI models' },
      { label: 'Use cases', detail: 'Now nothing calls them' },
      { label: 'Repository API', detail: 'The domain interface' },
      { label: 'Data layer', detail: 'Dao, entity, mappers, fake API' },
      { label: 'Hilt bindings', detail: 'Remove the modules last' },
      { label: 'Tests', detail: 'Delete what tested the deleted' },
    ],
  },
  linkedinContent: `🧹 AndroidCleanStarter — Delete From The Outside In

Adding a feature has a well-known order. Domain, data, DI, UI, navigation, tests. Every architecture guide covers it.

Removing one does not. And the order matters just as much.

The rule in this kit: delete from the outside inward.

1. Navigation — unwire the routes
2. UI — screens, ViewModels, UI models
3. Use cases — safe now, because nothing calls them
4. Repository interface — the domain contract
5. Data layer — DAO, entity, mappers, fake API, repository impl
6. Hilt bindings — the modules that wired it together
7. Tests — whatever tested the code that no longer exists

Compile after each boundary.

Why this order and not the reverse.

If you start at the bottom — delete the entity, the DAO, the repository — the compiler hands you a wall of errors across every layer at once. Hundreds of red lines, all symptoms of one deletion, and you are now doing archaeology to work out which are real.

Going outside-in, each step only breaks the layer you just detached from. The error list stays short and every error is genuinely about the thing you removed. You are always one clean compile away from a working project, which means you can stop halfway and still have something that builds.

The part that catches people: Hilt bindings go near the end, not the start. Pull the module first and you get dependency-graph failures from code that is still there and still asking for it. Hilt errors at compile time, which is a gift, but only if you have not created six problems at once.

And there is a diagnostic hiding in this. If deleting the navigation entry breaks something in the data layer, you have found a dependency pointing the wrong way. That is the whole clean architecture rule — dependencies point inward — and deleting outside-in is the cheapest test of whether yours actually do.

Removal order is architecture documentation. It just happens to be the kind you only read once.

Next post: what this kit deliberately refuses to include.

Open source — GitHub link in the comments.

Do you have a deletion checklist, or do you just start pulling and see what breaks? 👇

#AndroidDev #Kotlin #CleanArchitecture #SoftwareArchitecture #Refactoring #Hilt #OpenSource #MobileDevelopment #AndroidDeveloper #LearningInPublic`,
});
