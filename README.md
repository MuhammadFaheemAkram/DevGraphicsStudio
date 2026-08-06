# DevGraphics Studio

[![License: MIT](https://img.shields.io/badge/license-MIT-3DDC84.svg)](LICENSE)
[![React](https://img.shields.io/badge/React-19-61DAFB.svg)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6.svg)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-38BDF8.svg)](https://tailwindcss.com/)
[![Vite](https://img.shields.io/badge/Vite-7-646CFF.svg)](https://vite.dev/)

DevGraphics Studio is a local, type-safe design studio for creating premium engineering-focused social graphics. It combines reusable React layouts, a dark high-contrast design system, editable sample content, and one-click PNG export.

It is built for developers who want polished technical posts without rebuilding custom HTML for every graphic.

## Features

- 1080px-wide portrait canvas optimized for the common 1080x1350 social-card format
- Content-driven canvas height and PNG export height
- Local PNG export with `html-to-image`
- Engineering-focused templates for architecture, code, decisions, metrics, career reflections, and learning journeys
- 16 reusable layouts
- Dark theme with high-contrast typography
- Type-safe post model with discriminated TypeScript unions
- Simple local editor for changing title, subtitle, quote, layout data, and post number
- Screenshot mode with `?screenshot=true`
- Easy customization through Tailwind design tokens
- Extensible architecture for new layouts and future themes

## Preview

Screenshot placeholders are reserved for the public repository:

- `docs/images/home.png`
- `docs/images/comparison.png`
- `docs/images/code.png`
- `docs/images/reflection.png`

Add real screenshots before publishing the project page or GitHub release.

## Live Demo

No hosted demo is configured yet.

Recommended deployment options:

- Vercel: import the repository, keep the default Vite settings, and deploy.
- Netlify: connect the repository, use `npm run build`, and publish `dist`.

## Installation

```bash
git clone https://github.com/faheemakram/devgraphics-studio.git
cd devgraphics-studio
npm install
npm run dev
```

Open the local URL printed by Vite, usually:

```text
http://127.0.0.1:5173/
```

Production commands:

```bash
npm run build
npm run preview
```

## Project Structure

```text
src/
  components/    Shared UI building blocks for the editor and exported graphic
  layouts/       Reusable post layout renderers
  posts/         Type-safe sample post data
  renderer/      Canvas renderer that maps post data to visual output
  types/         DevGraphicPost model, layout unions, and layout data interfaces
  styles.css     Tailwind component classes and design-system styles
```

Important root files:

- `tailwind.config.ts`: colors, fonts, type scale, radius, and shadows
- `vite.config.ts`: Vite configuration
- `package.json`: scripts and package metadata
- `README.md`: project documentation
- `CONTRIBUTING.md`: contribution workflow
- `CHANGELOG.md`: release history
- `LICENSE`: MIT license

## Creating a New Post

1. Create a new file in `src/posts/`.

Example:

```text
src/posts/post41.ts
```

2. Import the post type.

```ts
import type { DevGraphicPost } from '../types/post';
```

3. Choose a layout.

```ts
const post41 = {
  title: 'THE CLEAN\nAPI BOUNDARY',
  highlightWord: 'API',
  subtitle: 'A small contract can protect a large system.',
  layout: 'decisionMatrix',
  quote: 'Good boundaries make future changes less expensive.',
  postNumber: { current: 37, total: 37 },
  layoutData: {
    question: 'Where should response mapping live?',
    options: [
      {
        title: 'Controller',
        pros: ['Fast to wire'],
        cons: ['Leaks transport concerns'],
      },
      {
        title: 'Use Case',
        pros: ['Keeps policy explicit'],
        cons: ['Needs clear ownership'],
      },
      {
        title: 'Repository',
        pros: ['Centralizes data mapping'],
        cons: ['Can hide business rules'],
      },
    ],
    decision: 'Map transport data near the boundary. Keep business decisions explicit.',
  },
} satisfies DevGraphicPost;

export default post41;
```

4. Refresh the application.

Posts are loaded automatically with:

```ts
import.meta.glob('./posts/post*.ts')
```

5. Select the post in the editor.

6. Review spacing and text length.

7. Click **Export PNG**.

The exported filename follows the post number:

```text
post-41.png
```

## Supported Layouts

### Selection Guide

| Layout | Purpose | When to use | Example | Best practice |
| --- | --- | --- | --- | --- |
| `comparison` | Contrast two approaches | A clear trade-off | XML vs Compose | Keep both sides parallel. |
| `architecture` | Explain ownership boundaries | Layered systems | UI to Repository | Use 3-5 named boundaries. |
| `flow` | Show a process or loop | Events and state changes | Event to State to UI | Keep every step short. |
| `code` | Focus on one implementation detail | A small code lesson | `StateFlow` setup | Show only the relevant lines. |
| `timeline` | Communicate progress over time | Career or delivery milestones | 2018 to future | Limit to 3-5 milestones. |
| `reflection` | Pair a principle with evidence | Career or learning lessons | Clean code principle | Make the statement specific. |
| `beforeAfter` | Show a transformation | Refactors and mindset shifts | XML to Compose | Make the change measurable. |
| `decisionMatrix` | Explain a technical choice | Architecture trade-offs | UI vs ViewModel ownership | State the final decision plainly. |
| `pyramid` | Build from foundations to outcome | Engineering principles | Fundamentals to judgment | Use 3-4 ordered levels. |
| `checklist` | Create a practical review aid | Rules and habits | ViewModel review | Keep each item actionable. |
| `metrics` | Show before/after impact | Refactoring outcomes | Risky to isolated UI changes | Use comparable values. |
| `quoteHero` | Let one idea dominate | Reflections and career posts | Being a beginner again | Keep support text brief. |
| `projectHero` | Introduce a project | The first post in a project series | Notes App overview | Lead with one outcome and 3 features. |
| `techStack` | Group project technologies | Stack or dependency explainers | Compose, Hilt, Room | Group tools by responsibility. |
| `folderTree` | Explain project organization | Feature or module structure | `app/feature/core` | Highlight only the important boundary. |
| `projectOverview` | Summarize a full system | Architecture showcase | Structure + flow + stack | Keep each column scannable. |

### Comparison

Purpose: compare two tools, ideas, or approaches.

Best use case: "Android vs Flutter", "Old architecture vs new architecture".

```ts
layout: 'comparison',
layoutData: {
  left: { title: 'Before', body: ['Tangled logic', 'Hard to test'] },
  right: { title: 'After', body: ['Clear boundary', 'Focused tests'] },
  centerLabel: 'VS',
}
```

### Architecture

Purpose: show ownership, boundaries, or layered systems.

Best use case: UI to ViewModel to Repository to Data Source.

```ts
layout: 'architecture',
layoutData: {
  nodes: ['UI', 'ViewModel', 'Repository', 'Data Source'],
}
```

### Flow

Purpose: show process, event loops, or pipelines.

Best use case: state updates, request handling, release flow.

```ts
layout: 'flow',
layoutData: {
  steps: [{ label: 'Event' }, { label: 'State' }, { label: 'UI' }],
}
```

### Timeline

Purpose: show progress across years, milestones, or phases.

Best use case: learning journey, migration plan, roadmap.

```ts
layout: 'timeline',
layoutData: {
  events: [
    { time: '2018', title: 'Started', body: 'Built and shipped apps.' },
    { time: '2026', title: 'Refined', body: 'Focused on architecture.' },
  ],
}
```

### Reflection

Purpose: present one strong idea with supporting points.

Best use case: principles, career lessons, engineering beliefs.

```ts
layout: 'reflection',
layoutData: {
  statement: 'Clean code is code prepared for change.',
  points: ['Readable', 'Testable', 'Replaceable'],
}
```

### Code

Purpose: show a focused code example.

Best use case: Kotlin, Java, Dart, or Swift snippets.

```ts
layout: 'code',
layoutData: {
  language: 'kotlin',
  filename: 'ViewModel.kt',
  code: 'class ExampleViewModel : ViewModel()',
  caption: 'Keep state ownership explicit.',
}
```

### Before/After

Purpose: show a transformation, refactor, or mindset shift.

Best use case: XML habits to Compose thinking, callback code to state flow.

```ts
layout: 'beforeAfter',
layoutData: {
  beforeTitle: 'Before',
  beforeItems: ['Find View', 'Update View'],
  afterTitle: 'After',
  afterItems: ['Describe State', 'Render UI'],
  transitionLabel: 'Mindset Shift',
}
```

### Decision Matrix

Purpose: explain architecture trade-offs.

Best use case: choosing where logic belongs.

```ts
layout: 'decisionMatrix',
layoutData: {
  question: 'Where should loading logic live?',
  options: [
    { title: 'UI', pros: ['Easy to start'], cons: ['Hard to test'] },
    { title: 'ViewModel', pros: ['Owns state'], cons: ['Can grow large'] },
  ],
  decision: 'Use ViewModel for screen state.',
}
```

### Checklist

Purpose: create practical, skimmable learning posts.

Best use case: rules, lessons, review criteria.

```ts
layout: 'checklist',
layoutData: {
  heading: 'Before I call a ViewModel clean:',
  items: ['Exposes UI state', 'Handles user events', 'Delegates data work'],
}
```

### Metrics

Purpose: show before/after improvement.

Best use case: refactoring outcomes and engineering impact.

```ts
layout: 'metrics',
layoutData: {
  metrics: [
    { label: 'Testing', before: 'Difficult', after: 'Focused' },
    { label: 'UI Changes', before: 'Risky', after: 'Isolated' },
  ],
}
```

### Pyramid

Purpose: communicate principles from foundation to outcome.

Best use case: fundamentals, architecture, judgment.

```ts
layout: 'pyramid',
layoutData: {
  levels: [
    { title: 'Fundamentals', description: 'Language and platform' },
    { title: 'Architecture', description: 'Boundaries and trade-offs' },
    { title: 'Judgment', description: 'Choosing what scales' },
  ],
}
```

### Quote Hero

Purpose: make one statement dominate the graphic.

Best use case: reflection posts, career advice, strong opinions.

```ts
layout: 'quoteHero',
layoutData: {
  heroStatement: 'Being a beginner again is not a weakness.',
  supportText: 'It is a skill senior engineers need to keep practicing.',
  points: ['Curiosity', 'Humility', 'Consistency'],
}
```

## Template Versions

DevGraphics Studio includes two compatible template variants. Existing Android Comeback Journey posts stay on V1; new project posts can opt into V2 without changing a layout component.

### Template V1

V1 is the completed Android Comeback Journey presentation. It remains the default for every existing post and keeps its original branding:

- `Learning Journey` in the header
- `Android Comeback Journey` in the footer

### Template V2

V2 is the portfolio presentation for project-focused content. It keeps the same visual system while using `Engineering Portfolio` in the header and a custom permanent series name in the footer. Pair `projectName` and `projectNumber` to render the compact project badge; omit both to hide it cleanly.

`src/posts/post37.ts` is the first V2 example: Project 01, Notes App, post 1 of 4.

```ts
import type { DevGraphicPost } from '../types/post';

const project01Post01 = {
  template: 'v2',
  seriesName: 'Modern Android in Practice',
  projectName: 'Notes App',
  projectNumber: 1,
  title: 'NOTES APP\nPROJECT\nOVERVIEW',
  highlightWord: 'OVERVIEW',
  subtitle: 'A focused Android project built to practice maintainable boundaries.',
  layout: 'projectHero',
  quote: 'The best portfolio projects make your engineering decisions easy to inspect.',
  postNumber: { current: 1, total: 4 },
  layoutData: {
    description: 'A local-first notes app with deliberate state ownership and a small, testable data layer.',
    techStack: ['Jetpack Compose', 'MVVM', 'Hilt', 'Room', 'Coroutines'],
    features: [
      'Create, edit, archive, and search notes',
      'Single source of truth for screen state',
      'Offline-first storage with clear boundaries',
    ],
  },
} satisfies DevGraphicPost;

export default project01Post01;
```

V2 post numbers are per project, so Project 02 can also start at `postNumber: { current: 1, total: 6 }`.


## Customization

### Change Colors

Edit the `post` color tokens in `tailwind.config.ts`.

```ts
colors: {
  post: {
    canvas: '#0F1117',
    accent: '#3DDC84',
    card: '#181C24',
  },
}
```

### Change Fonts

Fonts are loaded in `src/main.tsx` and configured in `tailwind.config.ts`.

Current fonts:

- Inter for interface and post typography
- JetBrains Mono for code, labels, and technical diagram text

### Change Branding

Edit:

- `src/components/Header.tsx` for top badges
- `src/components/Footer.tsx` for author, role, link, and series title

### Add a Layout

1. Add the layout data interface in `src/types/post.ts`.
2. Add the layout key to `PostLayout`.
3. Add the typed post union.
4. Create a component in `src/layouts/`.
5. Wire it in `src/renderer/PostRenderer.tsx`.
6. Add editor defaults in `src/components/EditorPanel.tsx`.
7. Add a sample post in `src/posts/`.

### Add Themes

The current project ships with a single dark theme. A future theme system can be added by introducing theme tokens in `tailwind.config.ts` and mapping post components to semantic classes instead of fixed brand values.

## Exporting

DevGraphics Studio exports the rendered card as a PNG using `html-to-image`.

The canvas is fixed at `1080px` wide because that size is crisp for portrait social graphics and maps well to the common `1080x1350` feed format. Height is intentionally content-driven, so longer templates can grow and the exported PNG captures the full rendered graphic.

Use screenshot mode for clean automated capture:

```text
http://127.0.0.1:5173/?post=25&screenshot=true
```

## Roadmap

- Light theme
- Landscape cards
- Carousel support
- Twitter/X size
- Open Graph cards
- Animated export
- Template marketplace
- Markdown import
- AI assisted content generation
- Theme presets
- Batch export

## Contributing

Contributions are welcome. Please read [CONTRIBUTING.md](CONTRIBUTING.md) and follow the [Code of Conduct](CODE_OF_CONDUCT.md).

## License

DevGraphics Studio is released under the [MIT License](LICENSE).
