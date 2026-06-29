import { ArrowDownTrayIcon, PhotoIcon } from '@heroicons/react/24/outline';
import type {
  ArchitectureLayoutData,
  ComparisonLayoutData,
  FlowLayoutData,
  LinkedInPost,
  PostLayout,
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
];

const languages: SupportedLanguage[] = ['kotlin', 'java', 'dart', 'swift'];

interface EditorPanelProps {
  post: LinkedInPost;
  posts: LinkedInPost[];
  selectedIndex: number;
  onSelectPost: (index: number) => void;
  onPostChange: (post: LinkedInPost) => void;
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

function cardBodyToText(body: string | string[]) {
  return Array.isArray(body) ? linesToText(body) : body;
}

function createDefaultLayoutData(layout: PostLayout): LinkedInPost['layoutData'] {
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
  post: LinkedInPost;
  onChange: (data: LinkedInPost['layoutData']) => void;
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
  const updatePost = (patch: Partial<LinkedInPost>) => {
    onPostChange({ ...post, ...patch } as LinkedInPost);
  };

  const updateLayout = (layout: PostLayout) => {
    onPostChange({
      ...post,
      layout,
      layoutData: createDefaultLayoutData(layout),
    } as LinkedInPost);
  };

  const updateLayoutData = (layoutData: LinkedInPost['layoutData']) => {
    onPostChange({ ...post, layoutData } as LinkedInPost);
  };

  return (
    <aside className="editor-panel">
      <div className="editor-heading">
        <div>
          <p className="text-sm font-semibold uppercase text-post-gray">Generator</p>
          <h2 className="mt-1 text-xl font-bold text-post-white">LinkedIn Post</h2>
        </div>
        <PhotoIcon className="h-7 w-7 text-post-accent" />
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
        <button className="primary-button w-full" type="button" onClick={onExport}>
          <ArrowDownTrayIcon className="h-5 w-5" />
          Export PNG
        </button>
        {exportStatus ? (
          <p className="text-sm font-semibold text-post-accent">{exportStatus}</p>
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
    </aside>
  );
}
