import { useRef, useState } from 'react';
import { CheckIcon, ClipboardDocumentIcon } from '@heroicons/react/24/outline';

interface LinkedInContentPanelProps {
  content?: string;
}

export function LinkedInContentPanel({ content }: LinkedInContentPanelProps) {
  const [copyState, setCopyState] = useState<'idle' | 'copied' | 'failed'>('idle');
  const resetTimerRef = useRef<number | null>(null);
  const linkedinContent = content?.trim();

  if (!linkedinContent) {
    return null;
  }

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(linkedinContent);
      setCopyState('copied');
    } catch (error) {
      console.error(error);
      setCopyState('failed');
    }

    if (resetTimerRef.current) {
      window.clearTimeout(resetTimerRef.current);
    }

    resetTimerRef.current = window.setTimeout(() => setCopyState('idle'), 1800);
  };

  return (
    <section className="linkedin-panel" aria-label="LinkedIn post content">
      <div className="linkedin-panel-header">
        <div>
          <p className="linkedin-panel-eyebrow">LinkedIn Post Content</p>
          <h2 className="linkedin-panel-title">Caption copy</h2>
        </div>
        <button className="secondary-button" type="button" onClick={handleCopy}>
          {copyState === 'copied' ? (
            <CheckIcon className="h-5 w-5" aria-hidden="true" />
          ) : (
            <ClipboardDocumentIcon className="h-5 w-5" aria-hidden="true" />
          )}
          {copyState === 'copied' ? 'Copied' : 'Copy'}
        </button>
      </div>

      <div className="linkedin-content">{linkedinContent}</div>
      {copyState === 'failed' ? (
        <p className="linkedin-copy-error">Clipboard access failed. Select the text manually.</p>
      ) : null}
    </section>
  );
}
