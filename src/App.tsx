import { useMemo, useRef, useState } from 'react';
import { toBlob } from 'html-to-image';
import { EditorPanel } from './components/EditorPanel';
import { LinkedInContentPanel } from './components/LinkedInContentPanel';
import { PostRenderer } from './renderer/PostRenderer';
import type { DevGraphicPost } from './types/post';

interface PostModule {
  default: DevGraphicPost;
}

const postModules = import.meta.glob<PostModule>(['./posts/*.ts', './posts/projects/movie_explorer/*.ts', './posts/projects/connecthub/*.ts', './posts/projects/spendwise/*.ts'], { eager: true });

const posts = Object.values(postModules)
  .map((module) => module.default)
  .sort((a, b) => a.postNumber.current - b.postNumber.current);

function clonePost(post: DevGraphicPost): DevGraphicPost {
  return JSON.parse(JSON.stringify(post)) as DevGraphicPost;
}

function getInitialIndex(searchParams: URLSearchParams) {
  const postParam = Number(searchParams.get('post'));
  const requestedIndex = posts.findIndex((post) => post.postNumber.current === postParam);
  const defaultIndex = posts.findIndex((post) => post.postNumber.current === 15);

  if (requestedIndex >= 0) {
    return requestedIndex;
  }

  return defaultIndex >= 0 ? defaultIndex : 0;
}

function App() {
  const searchParams = useMemo(() => new URLSearchParams(window.location.search), []);
  const screenshotMode = searchParams.get('screenshot') === 'true';
  const initialIndex = useMemo(() => getInitialIndex(searchParams), [searchParams]);
  const [selectedIndex, setSelectedIndex] = useState(initialIndex);
  const [draftPost, setDraftPost] = useState(() => clonePost(posts[initialIndex]));
  const [exportStatus, setExportStatus] = useState('');
  const canvasRef = useRef<HTMLDivElement>(null);

  const handleSelectPost = (index: number) => {
    setSelectedIndex(index);
    setDraftPost(clonePost(posts[index]));
    setExportStatus('');
  };

  const handlePostChange = (post: DevGraphicPost) => {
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
        backgroundColor: '#0F1117',
      });

      if (!blob) {
        throw new Error('PNG export failed.');
      }

      const filename = `post-${draftPost.postNumber.current}.png`;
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
          post={draftPost}
          posts={posts}
          selectedIndex={selectedIndex}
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
