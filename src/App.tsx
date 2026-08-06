import { useMemo, useRef, useState } from 'react';
import { toBlob } from 'html-to-image';
import { EditorPanel } from './components/EditorPanel';
import { LinkedInContentPanel } from './components/LinkedInContentPanel';
import { PostRenderer } from './renderer/PostRenderer';
import { projects } from './projects';
import type { RenderablePost } from './types/post';

const CANVAS_BG = '#0F1117';

function clonePost(post: RenderablePost): RenderablePost {
  return JSON.parse(JSON.stringify(post)) as RenderablePost;
}

function padNumber(value: number): string {
  return String(value).padStart(2, '0');
}

function filenameFor(post: RenderablePost): string {
  return `${post.project.id}-post-${padNumber(post.postNumber.current)}.png`;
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
    if (!canvasRef.current) {
      return;
    }

    setExportStatus('Exporting...');

    try {
      await document.fonts.ready;

      const canvasRect = canvasRef.current.getBoundingClientRect();
      const exportWidth = Math.ceil(canvasRect.width);
      const exportHeight = Math.ceil(canvasRect.height);

      const blob = await toBlob(canvasRef.current, {
        width: exportWidth,
        height: exportHeight,
        pixelRatio: 1,
        cacheBust: true,
        backgroundColor: CANVAS_BG,
      });

      if (!blob) {
        throw new Error('PNG export failed.');
      }

      const filename = filenameFor(draftPost);
      const objectUrl = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.download = filename;
      link.href = objectUrl;
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.setTimeout(() => URL.revokeObjectURL(objectUrl), 1000);
      setExportStatus(`Downloaded ${filename}`);
    } catch (error) {
      console.error(error);
      setExportStatus('Export failed');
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
