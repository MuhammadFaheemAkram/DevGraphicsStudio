import { BRAND } from '../brand';
import type { AnyLayoutData, PostDraft, PostLayout, Project, RenderablePost } from '../types/post';
import type { ProjectMeta } from '../types/project';

/**
 * Identity helper for authoring a post. Using it gives you full type-checking
 * and autocompletion on the discriminated union while keeping post files tidy:
 *
 *   export default definePost({ layout: 'code', title: '…', quote: '…', layoutData: { … } });
 */
export function definePost(draft: PostDraft): PostDraft {
  return draft;
}

function padNumber(value: number): string {
  return String(value).padStart(2, '0');
}

/**
 * Merge a project's metadata into its posts.
 *
 * - `postNumber.current` defaults to the post's position (1-based).
 * - `postNumber.total` defaults to `meta.postTotal`, then to the post count.
 * - `template`, `seriesName`, and the project badge are inherited from `meta`.
 *
 * Post files therefore never repeat series/project info or manual numbering.
 */
export function defineProject(meta: ProjectMeta, drafts: PostDraft[]): Project {
  const total = meta.postTotal ?? drafts.length;
  const isV2 = meta.template === 'v2';

  const posts: RenderablePost[] = drafts.map((draft, index) => {
    const current = draft.postNumber?.current ?? index + 1;
    const resolvedTotal = draft.postNumber?.total ?? total;

    return {
      ...draft,
      id: draft.id ?? `${meta.id}-${padNumber(current)}`,
      postNumber: { current, total: resolvedTotal },
      template: meta.template,
      seriesName: meta.seriesName ?? (isV2 ? BRAND.series : BRAND.journeySeries),
      projectName: isV2 ? meta.name : undefined,
      projectNumber: isV2 ? meta.number : undefined,
      project: meta,
    } as RenderablePost;
  });

  return { meta, posts };
}

/**
 * Sensible starter content for each layout, used by the editor when you switch
 * a post's layout. Defaults lean Android/Kotlin to match the studio's identity.
 */
export function createDefaultLayoutData(layout: PostLayout): AnyLayoutData {
  switch (layout) {
    case 'comparison':
      return {
        left: { title: 'BEFORE', body: ['Tightly coupled', 'Hard to test', 'Slow to change'] },
        right: { title: 'AFTER', body: ['Clear boundary', 'Easy to test', 'Ready to evolve'] },
        centerLabel: 'VS',
      };
    case 'architecture':
      return { nodes: ['UI', 'ViewModel', 'Repository', 'Data Source'] };
    case 'flow':
      return {
        steps: [
          { label: 'State' },
          { label: 'Compose' },
          { label: 'UI' },
          { label: 'User Action' },
          { label: 'State' },
        ],
      };
    case 'code':
      return {
        language: BRAND.defaultLanguage,
        filename: 'Example.kt',
        code: 'class ExampleViewModel : ViewModel() {\n    val state = MutableStateFlow(UiState())\n}',
        caption: 'Keep state ownership explicit.',
      };
    case 'timeline':
      return {
        events: [
          { time: '2018', title: 'Started shipping', body: 'Learning by building real apps.' },
          { time: '2026', title: 'Rebuilding depth', body: 'Returning to Android with clearer architecture.' },
          { time: 'Future', title: 'Better systems', body: 'Designing code that stays understandable.' },
        ],
      };
    case 'reflection':
      return {
        statement: 'The code is only clean when the next change is easier.',
        points: ['Own the state', 'Name the boundary', 'Protect the UI'],
      };
    case 'beforeAfter':
      return {
        beforeTitle: 'Before',
        beforeItems: ['Find View', 'Update View', 'Refresh Layout'],
        afterTitle: 'After',
        afterItems: ['Describe State', 'Render UI', 'Let Compose Update'],
        transitionLabel: 'Mindset Shift',
      };
    case 'decisionMatrix':
      return {
        question: 'Should loading logic live in UI, ViewModel, or Repository?',
        options: [
          { title: 'UI', pros: ['Easy to start'], cons: ['Hard to test', 'Couples UI and logic'] },
          { title: 'ViewModel', pros: ['Owns screen state', 'Testable'], cons: ['Can become too large'] },
          { title: 'Repository', pros: ['Owns data access'], cons: ['Should not know UI state'] },
        ],
        decision: 'Use ViewModel for screen state. Use Repository for data access.',
      };
    case 'pyramid':
      return {
        levels: [
          { title: 'Fundamentals', description: 'Language, platform, lifecycle' },
          { title: 'Architecture', description: 'Boundaries and trade-offs' },
          { title: 'Judgment', description: 'Choosing what scales' },
        ],
      };
    case 'checklist':
      return {
        heading: 'Before I call a ViewModel clean:',
        items: [
          'It exposes UI state',
          'It handles user events',
          'It does not know UI widgets',
          'It delegates data work',
          'It is easy to test',
        ],
      };
    case 'metrics':
      return {
        metrics: [
          { label: 'Testing', before: 'Difficult', after: 'Focused' },
          { label: 'UI Changes', before: 'Risky', after: 'Isolated' },
          { label: 'Data Logic', before: 'Scattered', after: 'Centralized' },
        ],
      };
    case 'quoteHero':
      return {
        heroStatement: 'Being a beginner again is not a weakness.',
        supportText: 'It is a skill senior engineers need to keep practicing.',
        points: ['Curiosity', 'Humility', 'Consistency'],
      };
    case 'projectHero':
      return {
        description: 'A production-minded Android project built to make architecture visible.',
        techStack: ['Jetpack Compose', 'MVVM', 'Hilt', 'Room'],
        features: ['Clear state ownership', 'Offline-first data', 'Focused test seams'],
        githubUrl: 'https://github.com/',
        stats: { stars: 0, commits: 1, version: '1.0.0' },
      };
    case 'techStack':
      return {
        categories: [
          { title: 'UI', technologies: ['Compose', 'Material 3', 'Navigation'] },
          { title: 'Architecture', technologies: ['MVVM', 'Repository', 'Hilt'] },
          { title: 'Data', technologies: ['Room', 'Retrofit', 'Coroutines'] },
        ],
      };
    case 'folderTree':
      return {
        roots: [
          {
            name: 'app',
            children: [{ name: 'feature', highlighted: true }, { name: 'core' }, { name: 'di' }],
          },
        ],
      };
    case 'projectOverview':
      return {
        folderTree: [{ name: 'app', children: [{ name: 'feature' }, { name: 'core', highlighted: true }] }],
        architectureNodes: ['UI', 'ViewModel', 'Use Case', 'Repository', 'Remote'],
        techSummary: ['Compose', 'MVVM', 'Hilt', 'Room', 'Retrofit', 'Coroutines'],
        notes: ['Feature-first boundaries', 'UI state stays in ViewModels', 'Data sources stay replaceable'],
      };
    case 'pitfall':
      return {
        trap: { title: 'Money as Double', body: 'Storing currency in a binary floating-point type.' },
        consequence: {
          title: 'Rounding drift',
          body: '0.1 + 0.2 never equals 0.3, and the error compounds across every total.',
        },
        fix: {
          title: 'Decimal + a Money type',
          body: 'Exact base-10 arithmetic behind one value type that carries its currency.',
        },
        note: 'The compiler will not catch this one. The domain model has to.',
      };
    case 'dataModel':
      return {
        entities: [
          { name: 'Transaction', primary: true, fields: ['id: UUID', 'amount: Money', 'categoryId', 'accountId'] },
          { name: 'Category', fields: ['id: UUID', 'name: String', 'type'] },
          { name: 'Account', fields: ['id: UUID', 'name: String', 'type'] },
        ],
        relations: [
          { from: 'Transaction', to: 'Category' },
          { from: 'Transaction', to: 'Account' },
        ],
        rules: ['A category cannot be deleted while in use', 'Balances are derived, never stored'],
      };
    case 'chartShowcase':
      return {
        panels: [
          {
            kind: 'bar',
            title: 'Income vs Expense',
            unit: '$',
            points: [
              { label: 'Income', value: 4200 },
              { label: 'Expense', value: 2850 },
            ],
          },
          {
            kind: 'donut',
            title: 'By Category',
            unit: '$',
            points: [
              { label: 'Food', value: 940 },
              { label: 'Bills', value: 720 },
              { label: 'Transport', value: 610 },
              { label: 'Other', value: 580 },
            ],
          },
          {
            kind: 'line',
            title: 'Spending Trend',
            unit: '$',
            points: [
              { label: 'Jan', value: 2400 },
              { label: 'Feb', value: 2750 },
              { label: 'Mar', value: 2300 },
              { label: 'Apr', value: 2850 },
            ],
          },
        ],
        note: 'Every figure is computed from the same stored transactions.',
      };
    case 'statHighlight':
      return {
        stats: [
          { value: '13', label: 'Screens' },
          { value: '5', label: 'Fake Services' },
          { value: '40+', label: 'Use Cases' },
          { value: '22', label: 'Test Suites' },
        ],
        points: ['One architecture', 'Fully offline', 'No backend'],
      };
    case 'stateMachine':
      return {
        states: [
          { name: 'loading', detail: 'Restoring a saved session', kind: 'initial' },
          { name: 'unauthenticated', detail: 'Show the auth flow' },
          { name: 'authenticated', detail: 'Show the main app', kind: 'active' },
        ],
        transitions: [
          { from: 'loading', to: 'authenticated', label: 'a session was restored' },
          { from: 'loading', to: 'unauthenticated', label: 'no session found' },
          { from: 'unauthenticated', to: 'authenticated', label: 'sign in succeeds' },
          { from: 'authenticated', to: 'unauthenticated', label: 'log out' },
        ],
        note: 'One value decides the whole app. No screen ever checks "am I logged in?"',
      };
    case 'sequence':
      return {
        actors: ['You', 'App'],
        steps: [
          { from: 'You', to: 'App', label: 'Send a message', timing: '0ms' },
          { from: 'App', to: 'You', label: 'Message appears instantly', detail: 'Written to the local store first.' },
          { from: 'App', to: 'You', label: 'Typing indicator', timing: '600ms' },
          { from: 'App', to: 'You', label: 'Reply arrives', timing: '1.8s' },
        ],
        note: 'Nothing here is real. It is choreography — and it feels alive anyway.',
      };
    case 'calendarHeat':
      return {
        streakValue: '7',
        streakLabel: 'day streak',
        days: [
          { label: 'M', state: 'done' },
          { label: 'T', state: 'done' },
          { label: 'W', state: 'missed' },
          { label: 'T', state: 'done' },
          { label: 'F', state: 'done' },
          { label: 'S', state: 'done' },
          { label: 'S', state: 'today' },
        ],
        rules: ['One completed topic marks the day', 'Two missed days resets to zero'],
      };
    case 'hierarchyProgress':
      return {
        nodes: [
          {
            title: 'iOS Developer',
            detail: '18 / 32 topics',
            percent: 56,
            children: [
              { title: 'Swift Fundamentals', detail: '8 / 8', percent: 100 },
              { title: 'SwiftUI', detail: '6 / 10', percent: 60 },
              { title: 'Concurrency', detail: '4 / 14', percent: 29 },
            ],
          },
        ],
        note: 'Nothing is stored. Every percentage is counted from the topics beneath it.',
      };
    case 'fanOut':
      return {
        input: { title: 'One query', detail: '"concurrency"' },
        branches: [
          { title: 'Roadmaps' },
          { title: 'Topics' },
          { title: 'Notes' },
          { title: 'Resources' },
          { title: 'Challenges' },
        ],
        output: { title: 'One grouped result', detail: 'Each kind keeps its own section' },
        note: 'Five stores, one question, one read model.',
      };
    default:
      return layout satisfies never;
  }
}
