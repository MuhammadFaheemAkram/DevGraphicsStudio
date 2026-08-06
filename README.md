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
  brand.ts       Author, role, link, header badges, default series names
  components/    Shared UI building blocks for the editor and exported graphic
  layouts/       Reusable post layout renderers
  lib/           definePost/defineProject factories and the layout registry
  projects/      One folder per series: metadata + post files
  renderer/      Canvas renderer that maps post data to visual output
  types/         Post model, project metadata, and layout data interfaces
  styles.css     Tailwind component classes and design-system styles
```

Every series — the finished journey and each portfolio project — lives in its own
folder under `src/projects/`:

```text
src/projects/
  index.ts                    The registry: the studio's first dropdown, in order
  _template/                  Copy this folder to start a new project
  android-comeback-journey/    36 posts, V1 template
  movie-explorer/              Project 01, V2 template
  connect-hub/                 Project 02, V2 template
  spend-wise/                  Project 03, V2 template
    project.ts                Metadata: name, template, number, series, planned total
    index.ts                  Bundles the posts, in publish order
    post01.ts …               One file per post — content only
```

`project.ts` is the single place series metadata is written. `defineProject`
merges it into every post and derives each post's `1/N` number from list order,
so post files never repeat the template, series name, project name, project
number, or post number.

Important root files:

- `tailwind.config.ts`: colors, fonts, type scale, radius, and shadows
- `vite.config.ts`: Vite configuration
- `package.json`: scripts and package metadata
- `README.md`: project documentation
- `CONTRIBUTING.md`: contribution workflow
- `CHANGELOG.md`: release history
- `LICENSE`: MIT license

## Creating a New Post

1. Add a file to the project's folder, named after its position in the series.

```text
src/projects/movie-explorer/post09.ts
```

2. Author the content with `definePost`. Choose a `layout`; TypeScript then
   requires the matching `layoutData` shape.

```ts
import { definePost } from '../../lib/factories';

export default definePost({
  title: 'THE CLEAN\nAPI BOUNDARY',
  highlightWord: 'API',
  subtitle: 'A small contract can protect a large system.',
  layout: 'decisionMatrix',
  quote: 'Good boundaries make future changes less expensive.',
  layoutData: {
    question: 'Where should response mapping live?',
    options: [
      { title: 'Controller', pros: ['Fast to wire'], cons: ['Leaks transport concerns'] },
      { title: 'Use Case', pros: ['Keeps policy explicit'], cons: ['Needs clear ownership'] },
      { title: 'Repository', pros: ['Centralizes data mapping'], cons: ['Can hide business rules'] },
    ],
    decision: 'Map transport data near the boundary. Keep business decisions explicit.',
  },
  linkedinContent: `Your ready-to-publish caption. Plain text and hashtags only.`,
});
```

3. Register it in the project's `index.ts`.

```ts
import post09 from './post09';

export const movieExplorer = defineProject(movieExplorerMeta, [
  post01,
  // …
  post09,
]);
```

The post's number comes from this list, so `post09` renders as `9/N`. Override
`postNumber` in the post file only when already-published numbering must not
shift.

4. Refresh the studio, pick the series and the post, then review spacing and
   text length.

5. Click **Export PNG**. The filename includes the project slug:

```text
movie-explorer-post-09.png
```

Deep-link straight to any post with `?project=<slug>&post=<number>`:

```text
http://127.0.0.1:5173/?project=movie-explorer&post=9
```

## Creating a New Project

1. Copy `src/projects/_template` to `src/projects/<your-slug>`.
2. Fill in `project.ts` — `id`, `name`, `template: 'v2'`, and `number`. Add
   `postTotal` while the series is in progress so posts render as `x/8` before
   all eight exist.
3. Write `post01.ts`, `post02.ts`, … and list them in `index.ts`.
4. Register the project in `src/projects/index.ts`:

```ts
import { yourProject } from './your-project';

export const projects: Project[] = [
  androidComebackJourney,
  movieExplorer,
  connectHub,
  spendWise,
  yourProject,
];
```

The project appears in the studio's first dropdown, and its posts become the
only options in the second one.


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

DevGraphics Studio includes two compatible template variants. A series picks its
template once, in `project.ts`, and every post in that series inherits it — no
layout component changes, no per-post flags.

### Template V1

V1 is the completed Android Comeback Journey presentation:

- `Learning Journey` in the header
- `Android Comeback Journey` in the footer
- no project badge

```ts
// src/projects/android-comeback-journey/project.ts
export const androidComebackJourneyMeta: ProjectMeta = {
  id: 'android-comeback-journey',
  name: 'Android Comeback Journey',
  template: 'v1',
  seriesName: 'Android Comeback Journey',
  postTotal: 36,
};
```

### Template V2

V2 is the portfolio presentation for project-focused content. It keeps the same
visual system while using `Engineering Portfolio` in the header, a permanent
series name in the footer, and the compact `Project NN / Name` badge in the
top-right corner. Set `number` to render the badge; omit it to hide it cleanly.

```ts
// src/projects/movie-explorer/project.ts
export const movieExplorerMeta: ProjectMeta = {
  id: 'movie-explorer',
  name: 'Movie Explorer',
  template: 'v2',
  number: 1,
  // seriesName defaults to BRAND.series ("Modern Android in Practice")
};
```

Post numbers are per project, so every project starts again at `1/N`.

### Post Numbering

`postNumber` is derived, in this order of precedence:

1. An explicit `postNumber` in the post file — used to freeze already-published
   numbering. Comeback Journey posts 1–24 went out as `x/24` before the series
   grew to 36, so those files keep the override.
2. `meta.postTotal` — the planned length of a series still in progress
   (SpendWise renders `1/7` and `2/7` with only two posts written).
3. The number of posts in the project.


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

Edit `src/brand.ts` — it holds the footer author, role, and link, the header
badges for both templates, and the default series names. `src/components/Header.tsx`
and `src/components/Footer.tsx` read from it, so nothing else needs changing.

Per-series overrides live in that project's `project.ts` (`seriesName`).

### Add a Layout

1. Add the layout data interface in `src/types/post.ts`.
2. Add the layout key to `PostLayout`.
3. Add the typed post union.
4. Create a component in `src/layouts/`.
5. Wire it in `src/renderer/PostRenderer.tsx`.
6. Add starter content to `createDefaultLayoutData` in `src/lib/factories.ts`.
7. Describe it in `src/lib/layoutRegistry.ts` so the editor's picker lists it.
8. Add a sample post in a project under `src/projects/`.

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
