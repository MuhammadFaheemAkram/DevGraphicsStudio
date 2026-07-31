import { ArrowDownTrayIcon, PhotoIcon } from '@heroicons/react/24/outline';
import type {
  ArchitectureLayoutData,
  BeforeAfterLayoutData,
  ChecklistLayoutData,
  ComparisonLayoutData,
  DecisionMatrixLayoutData,
  DecisionOption,
  FlowLayoutData,
  DevGraphicPost,
  MetricsLayoutData,
  PyramidLayoutData,
  PostLayout,
  QuoteHeroLayoutData,
  ReflectionLayoutData,
  SupportedLanguage,
  TimelineLayoutData,
} from '../types/post';

const layouts: PostLayout[] = [
  'comparison',
  'architecture',
  'flow',
  'code',
  'timeline',
  'reflection',
  'beforeAfter',
  'projectHero',
  'techStack',
  'folderTree',
  'projectOverview',
  'decisionMatrix',
  'pyramid',
  'checklist',
  'metrics',
  'quoteHero',
];

const languages: SupportedLanguage[] = ['kotlin', 'java', 'dart', 'swift'];

interface EditorPanelProps {
  post: DevGraphicPost;
  posts: DevGraphicPost[];
  selectedIndex: number;
  onSelectPost: (index: number) => void;
  onPostChange: (post: DevGraphicPost) => void;
  onExport: () => void;
  exportStatus: string;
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

function createDefaultLayoutData(layout: PostLayout): DevGraphicPost['layoutData'] {
  if (layout === 'comparison') {
    return {
      left: { title: 'BEFORE', body: ['Tightly coupled', 'Hard to test', 'Slow to change'] },
      right: { title: 'AFTER', body: ['Clear boundary', 'Easy to test', 'Ready to evolve'] },
      centerLabel: 'VS',
    };
  }

  if (layout === 'architecture') {
    return {
      nodes: ['UI', 'ViewModel', 'Repository', 'Data Source'],
    };
  }

  if (layout === 'flow') {
    return {
      steps: [
        { label: 'State' },
        { label: 'Compose' },
        { label: 'UI' },
        { label: 'User Action' },
        { label: 'State' },
      ],
    };
  }

  if (layout === 'code') {
    return {
      language: 'kotlin',
      filename: 'Example.kt',
      code: 'class ExampleViewModel : ViewModel() {\n    val state = MutableStateFlow(UiState())\n}',
      caption: 'Keep state ownership explicit.',
    };
  }

  if (layout === 'timeline') {
    return {
      events: [
        { time: '2018', title: 'Started shipping', body: 'Learning by building real apps.' },
        { time: '2026', title: 'Rebuilding depth', body: 'Returning to Android with clearer architecture.' },
        { time: 'Future', title: 'Better systems', body: 'Designing code that stays understandable.' },
      ],
    };
  }

  if (layout === 'beforeAfter') {
    return {
      beforeTitle: 'Before',
      beforeItems: ['Find View', 'Update View', 'Refresh Layout'],
      afterTitle: 'After',
      afterItems: ['Describe State', 'Render UI', 'Let Compose Update'],
      transitionLabel: 'Mindset Shift',
    };
  }

  if (layout === 'decisionMatrix') {
    return {
      question: 'Should loading logic live in UI, ViewModel, or Repository?',
      options: [
        {
          title: 'UI',
          pros: ['Easy to start'],
          cons: ['Hard to test', 'Couples UI and logic'],
        },
        {
          title: 'ViewModel',
          pros: ['Owns screen state', 'Testable'],
          cons: ['Can become too large'],
        },
        {
          title: 'Repository',
          pros: ['Owns data access'],
          cons: ['Should not know UI state'],
        },
      ],
      decision: 'Use ViewModel for screen state. Use Repository for data access.',
    };
  }

  if (layout === 'pyramid') {
    return {
      levels: [
        { title: 'Fundamentals', description: 'Language, platform, lifecycle' },
        { title: 'Architecture', description: 'Boundaries and trade-offs' },
        { title: 'Judgment', description: 'Choosing what scales' },
      ],
    };
  }

  if (layout === 'checklist') {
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
  }

  if (layout === 'metrics') {
    return {
      metrics: [
        { label: 'Testing', before: 'Difficult', after: 'Focused' },
        { label: 'UI Changes', before: 'Risky', after: 'Isolated' },
        { label: 'Data Logic', before: 'Scattered', after: 'Centralized' },
      ],
    };
  }
  if (layout === 'projectHero') {
    return {
      description: 'A production-minded Android project built to make architecture visible.',
      techStack: ['Jetpack Compose', 'MVVM', 'Hilt', 'Room'],
      features: ['Clear state ownership', 'Offline-first data', 'Focused test seams'],
      githubUrl: 'https://github.com/',
      stats: { stars: 0, commits: 1, version: '1.0.0' },
    };
  }

  if (layout === 'techStack') {
    return {
      categories: [
        { title: 'UI', technologies: ['Compose', 'Material 3', 'Navigation'] },
        { title: 'Architecture', technologies: ['MVVM', 'Repository', 'Hilt'] },
        { title: 'Data', technologies: ['Room', 'Retrofit', 'Coroutines'] },
      ],
    };
  }

  if (layout === 'folderTree') {
    return {
      roots: [
        {
          name: 'app',
          children: [{ name: 'feature', highlighted: true }, { name: 'core' }, { name: 'di' }],
        },
      ],
    };
  }

  if (layout === 'projectOverview') {
    return {
      folderTree: [{ name: 'app', children: [{ name: 'feature' }, { name: 'core', highlighted: true }] }],
      architectureNodes: ['UI', 'ViewModel', 'Use Case', 'Repository', 'Remote'],
      techSummary: ['Compose', 'MVVM', 'Hilt', 'Room', 'Retrofit', 'Coroutines'],
      notes: ['Feature-first boundaries', 'UI state stays in ViewModels', 'Data sources stay replaceable'],
    };
  }


  if (layout === 'quoteHero') {
    return {
      heroStatement: 'Being a beginner again is not a weakness.',
      supportText: 'It is a skill senior engineers need to keep practicing.',
      points: ['Curiosity', 'Humility', 'Consistency'],
    };
  }

  return {
    statement: 'The code is only clean when the next change is easier.',
    points: ['Own the state', 'Name the boundary', 'Protect the UI'],
  };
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
  post: DevGraphicPost;
  onChange: (data: DevGraphicPost['layoutData']) => void;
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
  post,
  posts,
  selectedIndex,
  onSelectPost,
  onPostChange,
  onExport,
  exportStatus,
}: EditorPanelProps) {
  const updatePost = (patch: Partial<DevGraphicPost>) => {
    onPostChange({ ...post, ...patch } as DevGraphicPost);
  };

  const updateTemplate = (template: 'v1' | 'v2') => {
    if (template === 'v2') {
      onPostChange({
        ...post,
        template: 'v2',
        seriesName: post.template === 'v2' ? post.seriesName : 'Modern Android in Practice',
        projectName: post.template === 'v2' ? post.projectName : 'Notes App',
        projectNumber: post.template === 'v2' ? post.projectNumber : 1,
      } as DevGraphicPost);
      return;
    }

    const v1Post = { ...post } as Record<string, unknown>;
    delete v1Post.seriesName;
    delete v1Post.projectName;
    delete v1Post.projectNumber;
    onPostChange({ ...v1Post, template: 'v1' } as unknown as DevGraphicPost);
  };

  const updateLayout = (layout: PostLayout) => {
    onPostChange({
      ...post,
      layout,
      layoutData: createDefaultLayoutData(layout),
    } as DevGraphicPost);
  };

  const updateLayoutData = (layoutData: DevGraphicPost['layoutData']) => {
    onPostChange({ ...post, layoutData } as DevGraphicPost);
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
          Design high-contrast developer graphics from reusable layouts, edit content locally,
          and export clean PNGs.
        </p>
        <div className="editor-intro-meta" aria-label="Project capabilities">
          <span>16 layouts</span>
          <span>1080px wide</span>
          <span>PNG export</span>
        </div>
      </div>

      <div className="editor-section">
        <label>
          <span className="editor-label">Post</span>
          <select
            className="editor-input"
            value={selectedIndex}
            onChange={(event) => onSelectPost(Number(event.target.value))}
          >
            {posts.map((option, index) => (
              <option key={`${option.postNumber.current}-${option.title}`} value={index}>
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
          aria-label={`Export post ${post.postNumber.current} as PNG`}
        >
          <ArrowDownTrayIcon className="h-5 w-5" aria-hidden="true" />
          Export PNG
        </button>
        {exportStatus ? (
          <p className="text-sm font-semibold text-post-accent">{exportStatus}</p>
        ) : null}
      </div>

      <div className="editor-section">
        <label>
          <span className="editor-label">Template</span>
          <select
            className="editor-input"
            value={post.template === 'v2' ? 'v2' : 'v1'}
            onChange={(event) => updateTemplate(event.target.value as 'v1' | 'v2')}
          >
            <option value="v1">V1 - Android Comeback Journey</option>
            <option value="v2">V2 - Engineering Portfolio</option>
          </select>
        </label>
        {post.template === 'v2' ? (
          <>
            <label>
              <span className="editor-label">Series name</span>
              <input
                className="editor-input"
                value={post.seriesName}
                onChange={(event) =>
                  onPostChange({ ...post, seriesName: event.target.value } as DevGraphicPost)
                }
              />
            </label>
            <div className="editor-grid">
              <label>
                <span className="editor-label">Project number</span>
                <input
                  className="editor-input"
                  type="number"
                  min="1"
                  value={post.projectNumber ?? 1}
                  onChange={(event) =>
                    onPostChange({ ...post, projectNumber: Number(event.target.value) } as DevGraphicPost)
                  }
                />
              </label>
              <label>
                <span className="editor-label">Project name</span>
                <input
                  className="editor-input"
                  value={post.projectName ?? ''}
                  onChange={(event) =>
                    onPostChange({ ...post, projectName: event.target.value } as DevGraphicPost)
                  }
                />
              </label>
            </div>
          </>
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
            {layouts.map((layout) => (
              <option key={layout} value={layout}>
                {layout}
              </option>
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
