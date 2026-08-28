import { useMemo, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { toBlob } from 'html-to-image';
import { EditorPanel } from './components/EditorPanel';
import { LinkedInContentPanel } from './components/LinkedInContentPanel';
import { PostRenderer } from './renderer/PostRenderer';
import { projects } from './projects';
import type { RenderablePost } from './types/post';

const CANVAS_BG = '#0F1117';
/** Canvas is authored at 1080px; 2 exports at 2160px so LinkedIn has room to downscale. */
const EXPORT_PIXEL_RATIO = 2;
/** Gap between downloads so the browser does not drop queued files. */
const BATCH_DOWNLOAD_GAP_MS = 400;
/** Upper bound on waiting for a paint, for when rAF is paused (hidden tab). */
const FRAME_FALLBACK_MS = 120;

function clonePost(post: RenderablePost): RenderablePost {
  return JSON.parse(JSON.stringify(post)) as RenderablePost;
}

function padNumber(value: number): string {
  return String(value).padStart(2, '0');
}

function filenameFor(post: RenderablePost): string {
  return `${post.project.id}-post-${padNumber(post.postNumber.current)}.png`;
}

/**
 * Resolve after a paint. `requestAnimationFrame` never fires while the tab is
 * hidden, so a timer fallback is always armed — otherwise a batch export would
 * hang forever the moment the user switched away from the studio.
 */
function afterFrame(): Promise<void> {
  return new Promise<void>((resolve) => {
    let settled = false;
    const finish = () => {
      if (settled) {
        return;
      }
      settled = true;
      resolve();
    };

    if (!document.hidden) {
      requestAnimationFrame(() => requestAnimationFrame(finish));
    }
    window.setTimeout(finish, FRAME_FALLBACK_MS);
  });
}

/**
 * Wait for fonts, then three frames. `Title` refits itself on `fonts.ready` and
 * schedules its own rAF, so a single frame can capture a half-sized heading.
 */
async function settle(): Promise<void> {
  await document.fonts.ready;
  for (let i = 0; i < 3; i += 1) {
    await afterFrame();
  }
}

async function elementToBlob(element: HTMLElement): Promise<Blob> {
  const rect = element.getBoundingClientRect();
  const blob = await toBlob(element, {
    width: Math.ceil(rect.width),
    height: Math.ceil(rect.height),
    pixelRatio: EXPORT_PIXEL_RATIO,
    cacheBust: true,
    backgroundColor: CANVAS_BG,
  });
  if (!blob) {
    throw new Error('PNG export failed.');
  }
  return blob;
}

function downloadBlob(blob: Blob, filename: string) {
  const objectUrl = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.download = filename;
  link.href = objectUrl;
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(objectUrl), 1000);
}

/** Render a post off-screen at full canvas width and capture it to a PNG blob. */
async function renderPostToBlob(post: RenderablePost): Promise<Blob> {
  const container = document.createElement('div');
  container.style.position = 'fixed';
  container.style.left = '-100000px';
  container.style.top = '0';
  container.style.width = '1080px';
  document.body.appendChild(container);

  const root = createRoot(container);
  try {
    root.render(<PostRenderer post={post} />);
    await settle();
    const canvas = container.querySelector<HTMLElement>('.post-canvas');
    if (!canvas) {
      throw new Error('Off-screen canvas not found.');
    }
    return await elementToBlob(canvas);
  } finally {
    root.unmount();
    container.remove();
  }
}

/** Resolve `?project=<id>&post=<n>` into indexes, falling back to the first post. */
function getInitialSelection(searchParams: URLSearchParams) {
  const projectParam = searchParams.get('project');
  const postParam = Number(searchParams.get('post'));

  let projectIndex = projects.findIndex((project) => project.meta.id === projectParam);
  if (projectIndex < 0) {
    projectIndex = 0;
  }

  let postIndex = projects[projectIndex].posts.findIndex(
    (post) => post.postNumber.current === postParam,
  );
  if (postIndex < 0) {
    postIndex = 0;
  }

  return { projectIndex, postIndex };
}

function App() {
  const searchParams = useMemo(() => new URLSearchParams(window.location.search), []);
  const screenshotMode = searchParams.get('screenshot') === 'true';
  const initial = useMemo(() => getInitialSelection(searchParams), [searchParams]);

  const [projectIndex, setProjectIndex] = useState(initial.projectIndex);
  const [postIndex, setPostIndex] = useState(initial.postIndex);
  const [draftPost, setDraftPost] = useState(() =>
    clonePost(projects[initial.projectIndex].posts[initial.postIndex]),
  );
  const [exportStatus, setExportStatus] = useState('');
  const [isExporting, setIsExporting] = useState(false);
  const canvasRef = useRef<HTMLDivElement>(null);

  const handleSelectProject = (index: number) => {
    setProjectIndex(index);
    setPostIndex(0);
    setDraftPost(clonePost(projects[index].posts[0]));
    setExportStatus('');
  };

  const handleSelectPost = (index: number) => {
    setPostIndex(index);
    setDraftPost(clonePost(projects[projectIndex].posts[index]));
    setExportStatus('');
  };

  const handlePostChange = (post: RenderablePost) => {
    setDraftPost(post);
    setExportStatus('');
  };

  const handleExport = async () => {
    if (!canvasRef.current || isExporting) {
      return;
    }

    setIsExporting(true);
    setExportStatus('Exporting...');

    try {
      await settle();
      const blob = await elementToBlob(canvasRef.current);
      const filename = filenameFor(draftPost);
      downloadBlob(blob, filename);
      setExportStatus(`Downloaded ${filename}`);
    } catch (error) {
      console.error(error);
      setExportStatus('Export failed');
    } finally {
      setIsExporting(false);
    }
  };

  /**
   * Export every post in the selected project. Each post is rendered off-screen
   * from its source module, so unsaved edits to the current draft are not included.
   */
  const handleExportAll = async () => {
    if (isExporting) {
      return;
    }

    const project = projects[projectIndex];
    const total = project.posts.length;

    setIsExporting(true);
    setExportStatus(`Exporting 0/${total}...`);

    try {
      for (let index = 0; index < total; index += 1) {
        const post = project.posts[index];
        setExportStatus(`Exporting ${index + 1}/${total} - ${filenameFor(post)}`);
        const blob = await renderPostToBlob(post);
        downloadBlob(blob, filenameFor(post));
        await new Promise((resolve) => window.setTimeout(resolve, BATCH_DOWNLOAD_GAP_MS));
      }
      setExportStatus(`Downloaded ${total} posts from ${project.meta.name}`);
    } catch (error) {
      console.error(error);
      setExportStatus('Batch export failed');
    } finally {
      setIsExporting(false);
    }
  };

  if (screenshotMode) {
    return (
      <div className="screenshot-shell">
        <PostRenderer ref={canvasRef} post={draftPost} />
      </div>
    );
  }

  return (
    <div className="app-shell">
      <div className="studio-shell">
        <EditorPanel
          projects={projects}
          projectIndex={projectIndex}
          postIndex={postIndex}
          post={draftPost}
          onSelectProject={handleSelectProject}
          onSelectPost={handleSelectPost}
          onPostChange={handlePostChange}
          onExport={handleExport}
          onExportAll={handleExportAll}
          isExporting={isExporting}
          exportStatus={exportStatus}
        />
        <div className="preview-column">
          <div className="canvas-wrap">
            <PostRenderer ref={canvasRef} post={draftPost} />
          </div>
          <LinkedInContentPanel content={draftPost.linkedinContent} />
        </div>
      </div>
    </div>
  );
}

export default App;
