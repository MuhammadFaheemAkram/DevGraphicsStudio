import {
  ArrowDownTrayIcon,
  PhotoIcon,
  RectangleStackIcon,
} from '@heroicons/react/24/outline';
import { createDefaultLayoutData } from '../lib/factories';
import { layoutCategories, layouts as layoutRegistry } from '../lib/layoutRegistry';
import type {
  ArchitectureLayoutData,
  BeforeAfterLayoutData,
  ChecklistLayoutData,
  ComparisonLayoutData,
  DecisionMatrixLayoutData,
  DecisionOption,
  FlowLayoutData,
  MetricsLayoutData,
  Project,
  PyramidLayoutData,
  PostLayout,
  QuoteHeroLayoutData,
  ReflectionLayoutData,
  RenderablePost,
  SupportedLanguage,
  TimelineLayoutData,
} from '../types/post';

const languages: SupportedLanguage[] = ['kotlin', 'java', 'dart', 'swift'];

interface EditorPanelProps {
  projects: Project[];
  projectIndex: number;
  postIndex: number;
  post: RenderablePost;
  onSelectProject: (index: number) => void;
  onSelectPost: (index: number) => void;
  onPostChange: (post: RenderablePost) => void;
  onExport: () => void;
  onExportAll: () => void;
  isExporting: boolean;
  exportStatus: string;
}

/** Label for the project picker: the journey by name, projects as "Project NN — Name". */
function projectOptionLabel(project: Project): string {
  const { name, number, template } = project.meta;
  if (template === 'v2' && typeof number === 'number') {
    return `Project ${String(number).padStart(2, '0')} - ${name}`;
  }
  return name;
}

function linesToText(lines: string[]) {
  return lines.join('\n');
}

function textToLines(value: string) {
  return value
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean);
}

function splitListCell(value: string) {
  return value
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean);
}

function cardBodyToText(body: string | string[]) {
  return Array.isArray(body) ? linesToText(body) : body;
}

function parseTimeline(value: string): TimelineLayoutData['events'] {
  return value
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      const [time = '', title = '', body = ''] = line.split('|').map((part) => part.trim());
      return { time, title, body };
    });
}

function formatTimeline(events: TimelineLayoutData['events']) {
  return events.map((event) => `${event.time} | ${event.title} | ${event.body}`).join('\n');
}

function parseDecisionOptions(value: string): DecisionOption[] {
  return value
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      const [title = '', pros = '', cons = ''] = line.split('|').map((part) => part.trim());
      return {
        title,
        pros: splitListCell(pros),
        cons: splitListCell(cons),
      };
    });
}

function formatDecisionOptions(options: DecisionOption[]) {
  return options
    .map((option) => `${option.title} | ${option.pros.join(', ')} | ${(option.cons ?? []).join(', ')}`)
    .join('\n');
}

function parsePyramidLevels(value: string): PyramidLayoutData['levels'] {
  return value
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      const [title = '', description = ''] = line.split('|').map((part) => part.trim());
      return { title, description };
    });
}

function formatPyramidLevels(levels: PyramidLayoutData['levels']) {
  return levels.map((level) => `${level.title} | ${level.description ?? ''}`).join('\n');
}

function parseMetrics(value: string): MetricsLayoutData['metrics'] {
  return value
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      const [label = '', before = '', after = ''] = line.split('|').map((part) => part.trim());
      return { label, before, after };
    });
}

function formatMetrics(metrics: MetricsLayoutData['metrics']) {
  return metrics.map((metric) => `${metric.label} | ${metric.before} | ${metric.after}`).join('\n');
}

function ArchitectureFields({
  data,
  onChange,
}: {
  data: ArchitectureLayoutData;
  onChange: (data: ArchitectureLayoutData) => void;
}) {
  const leftItems = data.left?.items ?? [];
  const rightItems = data.right?.items ?? [];

  return (
    <>
      <label>
        <span className="editor-label">Left title</span>
        <input
          className="editor-input"
          value={data.left?.title ?? ''}
          onChange={(event) =>
            onChange({
              ...data,
              left: { title: event.target.value, items: leftItems },
              nodes: undefined,
            })
          }
        />
      </label>
      <label>
        <span className="editor-label">Left items</span>
        <textarea
          className="editor-input editor-textarea"
          value={linesToText(leftItems)}
          onChange={(event) =>
            onChange({
              ...data,
              left: { title: data.left?.title ?? 'LEFT', items: textToLines(event.target.value) },
              nodes: undefined,
            })
          }
        />
      </label>
      <label>
        <span className="editor-label">Center statement</span>
        <textarea
          className="editor-input editor-textarea"
          value={data.center ?? ''}
          onChange={(event) => onChange({ ...data, center: event.target.value })}
        />
      </label>
      <label>
        <span className="editor-label">Right title</span>
        <input
          className="editor-input"
          value={data.right?.title ?? ''}
          onChange={(event) =>
            onChange({
              ...data,
              right: { title: event.target.value, items: rightItems },
              nodes: undefined,
            })
          }
        />
      </label>
      <label>
        <span className="editor-label">Right items</span>
        <textarea
          className="editor-input editor-textarea"
          value={linesToText(rightItems)}
          onChange={(event) =>
            onChange({
              ...data,
              right: { title: data.right?.title ?? 'RIGHT', items: textToLines(event.target.value) },
              nodes: undefined,
            })
          }
        />
      </label>
      <label>
        <span className="editor-label">Simple flow nodes</span>
        <textarea
          className="editor-input editor-textarea"
          value={linesToText(data.nodes ?? [])}
          onChange={(event) =>
            onChange({
              nodes: textToLines(event.target.value),
              center: data.center,
            })
          }
        />
      </label>
    </>
  );
}

function LayoutDataFields({
  post,
  onChange,
}: {
  post: RenderablePost;
  onChange: (data: RenderablePost['layoutData']) => void;
}) {
  if (post.layout === 'comparison') {
    const data: ComparisonLayoutData = post.layoutData;

    return (
      <>
        <label>
          <span className="editor-label">Left title</span>
          <input
            className="editor-input"
            value={data.left.title}
            onChange={(event) =>
              onChange({ ...data, left: { ...data.left, title: event.target.value } })
            }
          />
        </label>
        <label>
          <span className="editor-label">Left body</span>
          <textarea
            className="editor-input editor-textarea"
            value={cardBodyToText(data.left.body)}
            onChange={(event) =>
              onChange({ ...data, left: { ...data.left, body: textToLines(event.target.value) } })
            }
          />
        </label>
        <label>
          <span className="editor-label">Center label</span>
          <input
            className="editor-input"
            value={data.centerLabel ?? ''}
            onChange={(event) => onChange({ ...data, centerLabel: event.target.value })}
          />
        </label>
        <label>
          <span className="editor-label">Right title</span>
          <input
            className="editor-input"
            value={data.right.title}
            onChange={(event) =>
              onChange({ ...data, right: { ...data.right, title: event.target.value } })
            }
          />
        </label>
        <label>
          <span className="editor-label">Right body</span>
          <textarea
            className="editor-input editor-textarea"
            value={cardBodyToText(data.right.body)}
            onChange={(event) =>
              onChange({ ...data, right: { ...data.right, body: textToLines(event.target.value) } })
            }
          />
        </label>
      </>
    );
  }

  if (post.layout === 'architecture') {
    return <ArchitectureFields data={post.layoutData} onChange={onChange} />;
  }

  if (post.layout === 'flow') {
    const data: FlowLayoutData = post.layoutData;

    return (
      <label>
        <span className="editor-label">Steps</span>
        <textarea
          className="editor-input editor-textarea"
          value={data.steps.map((step) => step.label).join('\n')}
          onChange={(event) =>
            onChange({ steps: textToLines(event.target.value).map((label) => ({ label })) })
          }
        />
      </label>
    );
  }

  if (post.layout === 'code') {
    return (
      <>
        <label>
          <span className="editor-label">Language</span>
          <select
            className="editor-input"
            value={post.layoutData.language}
            onChange={(event) =>
              onChange({
                ...post.layoutData,
                language: event.target.value as SupportedLanguage,
              })
            }
          >
            {languages.map((language) => (
              <option key={language} value={language}>
                {language}
              </option>
            ))}
          </select>
        </label>
        <label>
          <span className="editor-label">Filename</span>
          <input
            className="editor-input"
            value={post.layoutData.filename ?? ''}
            onChange={(event) => onChange({ ...post.layoutData, filename: event.target.value })}
          />
        </label>
        <label>
          <span className="editor-label">Code</span>
          <textarea
            className="editor-input min-h-60 resize-y font-mono"
            value={post.layoutData.code}
            onChange={(event) => onChange({ ...post.layoutData, code: event.target.value })}
          />
        </label>
        <label>
          <span className="editor-label">Caption</span>
          <textarea
            className="editor-input editor-textarea"
            value={post.layoutData.caption ?? ''}
            onChange={(event) => onChange({ ...post.layoutData, caption: event.target.value })}
          />
        </label>
      </>
    );
  }

  if (post.layout === 'timeline') {
    const data: TimelineLayoutData = post.layoutData;

    return (
      <label>
        <span className="editor-label">Events</span>
        <textarea
          className="editor-input min-h-52 resize-y"
          value={formatTimeline(data.events)}
          onChange={(event) => onChange({ events: parseTimeline(event.target.value) })}
        />
      </label>
    );
  }

  if (post.layout === 'beforeAfter') {
    const data: BeforeAfterLayoutData = post.layoutData;

    return (
      <>
        <label>
          <span className="editor-label">Before title</span>
          <input
            className="editor-input"
            value={data.beforeTitle}
            onChange={(event) => onChange({ ...data, beforeTitle: event.target.value })}
          />
        </label>
        <label>
          <span className="editor-label">Before items</span>
          <textarea
            className="editor-input editor-textarea"
            value={linesToText(data.beforeItems)}
            onChange={(event) => onChange({ ...data, beforeItems: textToLines(event.target.value) })}
          />
        </label>
        <label>
          <span className="editor-label">Transition label</span>
          <input
            className="editor-input"
            value={data.transitionLabel ?? ''}
            onChange={(event) => onChange({ ...data, transitionLabel: event.target.value })}
          />
        </label>
        <label>
          <span className="editor-label">After title</span>
          <input
            className="editor-input"
            value={data.afterTitle}
            onChange={(event) => onChange({ ...data, afterTitle: event.target.value })}
          />
        </label>
        <label>
          <span className="editor-label">After items</span>
          <textarea
            className="editor-input editor-textarea"
            value={linesToText(data.afterItems)}
            onChange={(event) => onChange({ ...data, afterItems: textToLines(event.target.value) })}
          />
        </label>
      </>
    );
  }

  if (post.layout === 'decisionMatrix') {
    const data: DecisionMatrixLayoutData = post.layoutData;

    return (
      <>
        <label>
          <span className="editor-label">Question</span>
          <textarea
            className="editor-input editor-textarea"
            value={data.question}
            onChange={(event) => onChange({ ...data, question: event.target.value })}
          />
        </label>
        <label>
          <span className="editor-label">Options</span>
          <textarea
            className="editor-input min-h-52 resize-y"
            value={formatDecisionOptions(data.options)}
            onChange={(event) => onChange({ ...data, options: parseDecisionOptions(event.target.value) })}
          />
        </label>
        <label>
          <span className="editor-label">Decision</span>
          <textarea
            className="editor-input editor-textarea"
            value={data.decision}
            onChange={(event) => onChange({ ...data, decision: event.target.value })}
          />
        </label>
      </>
    );
  }

  if (post.layout === 'pyramid') {
    const data: PyramidLayoutData = post.layoutData;

    return (
      <label>
        <span className="editor-label">Levels</span>
        <textarea
          className="editor-input min-h-52 resize-y"
          value={formatPyramidLevels(data.levels)}
          onChange={(event) => onChange({ levels: parsePyramidLevels(event.target.value) })}
        />
      </label>
    );
  }

  if (post.layout === 'checklist') {
    const data: ChecklistLayoutData = post.layoutData;

    return (
      <>
        <label>
          <span className="editor-label">Heading</span>
          <input
            className="editor-input"
            value={data.heading ?? ''}
            onChange={(event) => onChange({ ...data, heading: event.target.value })}
          />
        </label>
        <label>
          <span className="editor-label">Items</span>
          <textarea
            className="editor-input min-h-52 resize-y"
            value={linesToText(data.items)}
            onChange={(event) => onChange({ ...data, items: textToLines(event.target.value) })}
          />
        </label>
      </>
    );
  }

  if (post.layout === 'metrics') {
    const data: MetricsLayoutData = post.layoutData;

    return (
      <label>
        <span className="editor-label">Metrics</span>
        <textarea
          className="editor-input min-h-52 resize-y"
          value={formatMetrics(data.metrics)}
          onChange={(event) => onChange({ metrics: parseMetrics(event.target.value) })}
        />
      </label>
    );
  }

  if (post.layout === 'quoteHero') {
    const data: QuoteHeroLayoutData = post.layoutData;

    return (
      <>
        <label>
          <span className="editor-label">Hero statement</span>
          <textarea
            className="editor-input editor-textarea"
            value={data.heroStatement}
            onChange={(event) => onChange({ ...data, heroStatement: event.target.value })}
          />
        </label>
        <label>
          <span className="editor-label">Support text</span>
          <textarea
            className="editor-input editor-textarea"
            value={data.supportText ?? ''}
            onChange={(event) => onChange({ ...data, supportText: event.target.value })}
          />
        </label>
        <label>
          <span className="editor-label">Points</span>
          <textarea
            className="editor-input editor-textarea"
            value={linesToText(data.points ?? [])}
            onChange={(event) => onChange({ ...data, points: textToLines(event.target.value) })}
          />
        </label>
      </>
    );
  }

  if (post.layout !== 'reflection') {
    return <p className="text-sm font-medium text-post-gray">Edit this structured layout in its post module.</p>;
  }

  const data: ReflectionLayoutData = post.layoutData;

  return (
    <>
      <label>
        <span className="editor-label">Statement</span>
        <textarea
          className="editor-input editor-textarea"
          value={data.statement}
          onChange={(event) => onChange({ ...data, statement: event.target.value })}
        />
      </label>
      <label>
        <span className="editor-label">Points</span>
        <textarea
          className="editor-input editor-textarea"
          value={linesToText(data.points)}
          onChange={(event) => onChange({ ...data, points: textToLines(event.target.value) })}
        />
      </label>
    </>
  );
}

export function EditorPanel({
  projects,
  projectIndex,
  postIndex,
  post,
  onSelectProject,
  onSelectPost,
  onPostChange,
  onExport,
  onExportAll,
  isExporting,
  exportStatus,
}: EditorPanelProps) {
  const activeProject = projects[projectIndex];
  const isV2 = post.template === 'v2';

  const updatePost = (patch: Partial<RenderablePost>) => {
    onPostChange({ ...post, ...patch } as RenderablePost);
  };

  const updateLayout = (layout: PostLayout) => {
    onPostChange({
      ...post,
      layout,
      layoutData: createDefaultLayoutData(layout),
    } as RenderablePost);
  };

  const updateLayoutData = (layoutData: RenderablePost['layoutData']) => {
    onPostChange({ ...post, layoutData } as RenderablePost);
  };

  return (
    <aside className="editor-panel" aria-label="Post editor">
      <div className="editor-heading">
        <div>
          <p className="text-sm font-semibold uppercase text-post-gray">DevGraphics Studio</p>
          <h2 className="mt-1 text-xl font-bold text-post-white">Engineering Social Cards</h2>
        </div>
        <PhotoIcon className="h-7 w-7 text-post-accent" aria-hidden="true" />
      </div>

      <div className="editor-intro">
        <p>
          Pick a series, pick a post, edit the content locally, and export a clean PNG.
        </p>
        <div className="editor-intro-meta" aria-label="Project capabilities">
          <span>{projects.length} series</span>
          <span>25 layouts</span>
          <span>1080px wide</span>
        </div>
      </div>

      <div className="editor-section">
        <label>
          <span className="editor-label">Series / Project</span>
          <select
            className="editor-input"
            value={projectIndex}
            onChange={(event) => onSelectProject(Number(event.target.value))}
          >
            {projects.map((project, index) => (
              <option key={project.meta.id} value={index}>
                {projectOptionLabel(project)}
              </option>
            ))}
          </select>
        </label>
        <label>
          <span className="editor-label">Post</span>
          <select
            className="editor-input"
            value={postIndex}
            onChange={(event) => onSelectPost(Number(event.target.value))}
          >
            {activeProject.posts.map((option, index) => (
              <option key={option.id} value={index}>
                {option.postNumber.current}/{option.postNumber.total} -{' '}
                {option.title.split('\n')[0]}
              </option>
            ))}
          </select>
        </label>
        <button
          className="primary-button w-full"
          type="button"
          onClick={onExport}
          disabled={isExporting}
          aria-label={`Export post ${post.postNumber.current} as PNG`}
        >
          <ArrowDownTrayIcon className="h-5 w-5" aria-hidden="true" />
          Export PNG
        </button>
        <button
          className="secondary-button w-full"
          type="button"
          onClick={onExportAll}
          disabled={isExporting}
          aria-label={`Export all ${activeProject.posts.length} posts in ${activeProject.meta.name} as PNGs`}
        >
          <RectangleStackIcon className="h-5 w-5" aria-hidden="true" />
          Export all {activeProject.posts.length} posts
        </button>
        {exportStatus ? (
          <p className="text-sm font-semibold text-post-accent">{exportStatus}</p>
        ) : null}
        {isExporting ? (
          <p className="text-xs font-medium text-post-gray2">
            Keep this tab visible — browsers pause rendering in background tabs.
          </p>
        ) : null}
      </div>

      <div className="editor-section">
        <label>
          <span className="editor-label">Template</span>
          <input
            className="editor-input"
            value={isV2 ? 'V2 - Engineering Portfolio' : 'V1 - Learning Journey'}
            readOnly
            aria-readonly="true"
          />
          <span className="mt-2 block text-xs font-medium text-post-gray">
            Set once in {activeProject.meta.id}/project.ts
          </span>
        </label>
        <label>
          <span className="editor-label">Series name</span>
          <input
            className="editor-input"
            value={post.seriesName}
            onChange={(event) => updatePost({ seriesName: event.target.value })}
          />
        </label>
        {isV2 ? (
          <div className="editor-grid">
            <label>
              <span className="editor-label">Project number</span>
              <input
                className="editor-input"
                type="number"
                min="1"
                value={post.projectNumber ?? 1}
                onChange={(event) => updatePost({ projectNumber: Number(event.target.value) })}
              />
            </label>
            <label>
              <span className="editor-label">Project name</span>
              <input
                className="editor-input"
                value={post.projectName ?? ''}
                onChange={(event) => updatePost({ projectName: event.target.value })}
              />
            </label>
          </div>
        ) : null}
      </div>

      <div className="editor-section">
        <label>
          <span className="editor-label">Title</span>
          <textarea
            className="editor-input editor-textarea"
            value={post.title}
            onChange={(event) => updatePost({ title: event.target.value })}
          />
        </label>
        <label>
          <span className="editor-label">Highlight word</span>
          <input
            className="editor-input"
            value={post.highlightWord ?? ''}
            onChange={(event) => updatePost({ highlightWord: event.target.value })}
          />
        </label>
        <label>
          <span className="editor-label">Subtitle</span>
          <textarea
            className="editor-input"
            value={post.subtitle ?? ''}
            onChange={(event) => updatePost({ subtitle: event.target.value })}
          />
        </label>
        <div className="editor-grid">
          <label>
            <span className="editor-label">Post number</span>
            <input
              className="editor-input"
              type="number"
              min="1"
              value={post.postNumber.current}
              onChange={(event) =>
                updatePost({
                  postNumber: {
                    ...post.postNumber,
                    current: Number(event.target.value),
                  },
                })
              }
            />
          </label>
          <label>
            <span className="editor-label">Total</span>
            <input
              className="editor-input"
              type="number"
              min="1"
              value={post.postNumber.total}
              onChange={(event) =>
                updatePost({
                  postNumber: {
                    ...post.postNumber,
                    total: Number(event.target.value),
                  },
                })
              }
            />
          </label>
        </div>
      </div>

      <div className="editor-section">
        <label>
          <span className="editor-label">Layout</span>
          <select
            className="editor-input"
            value={post.layout}
            onChange={(event) => updateLayout(event.target.value as PostLayout)}
          >
            {layoutCategories.map((category) => (
              <optgroup key={category} label={category}>
                {layoutRegistry
                  .filter((layout) => layout.category === category)
                  .map((layout) => (
                    <option key={layout.id} value={layout.id}>
                      {layout.name}
                    </option>
                  ))}
              </optgroup>
            ))}
          </select>
        </label>
        <LayoutDataFields post={post} onChange={updateLayoutData} />
      </div>

      <div className="editor-section">
        <label>
          <span className="editor-label">Quote</span>
          <textarea
            className="editor-input editor-textarea"
            value={post.quote}
            onChange={(event) => updatePost({ quote: event.target.value })}
          />
        </label>
      </div>

      <div className="editor-section">
        <label>
          <span className="editor-label">LinkedIn post content</span>
          <textarea
            className="editor-input min-h-52 resize-y"
            value={post.linkedinContent ?? ''}
            onChange={(event) =>
              updatePost({ linkedinContent: event.target.value || undefined })
            }
          />
        </label>
      </div>
    </aside>
  );
}
