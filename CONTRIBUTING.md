# Contributing to DevGraphics Studio

Thank you for considering a contribution. DevGraphics Studio is intended to be a clean, approachable project for creating engineering-focused social graphics.

## Ways to Contribute

- Report bugs or layout overflow issues.
- Improve documentation.
- Add reusable layouts.
- Add polished sample posts.
- Improve accessibility.
- Improve export quality.
- Refactor duplicated code when it makes the project easier to maintain.

## Development Setup

```bash
git clone https://github.com/faheemakram/devgraphics-studio.git
cd devgraphics-studio
npm install
npm run dev
```

Before opening a pull request, run:

```bash
npm run build
```

## Branch Workflow

1. Fork the repository.
2. Create a branch from `main`.

```bash
git checkout -b feature/layout-name
```

3. Make focused changes.
4. Commit with a clear message.
5. Push your branch.
6. Open a pull request.

## Commit Style

Use short, descriptive commit messages:

```text
Add metrics layout sample post
Fix quote hero spacing
Improve README layout documentation
```

## Coding Standards

- Use TypeScript for all source code.
- Keep layout components content-agnostic.
- Do not hardcode post content inside layout components.
- Prefer existing Tailwind component classes before adding new styles.
- Keep body text high contrast and readable in exported PNGs.
- Avoid tiny text inside the rendered canvas.
- Keep exports working in screenshot mode.
- Run `npm run build` before submitting.

## Adding a New Layout

1. Add a layout data interface in `src/types/post.ts`.
2. Add the layout key to `PostLayout`.
3. Add the typed post union.
4. Create the layout component in `src/layouts/`.
5. Wire the component in `src/renderer/PostRenderer.tsx`.
6. Add starter content to `createDefaultLayoutData` in `src/lib/factories.ts`.
7. Describe the layout in `src/lib/layoutRegistry.ts` so the editor lists it.
8. Add at least one sample post in a project under `src/projects/`.
9. Verify the layout has no overflow at 1080px wide.

## Pull Request Checklist

- [ ] The project builds with `npm run build`.
- [ ] New layouts are documented in `README.md`.
- [ ] New layout data is strongly typed.
- [ ] No low-contrast text was introduced.
- [ ] No generated images or build artifacts were committed.
- [ ] The change is scoped and easy to review.

## Code of Conduct

By participating, you agree to follow the [Code of Conduct](CODE_OF_CONDUCT.md).
