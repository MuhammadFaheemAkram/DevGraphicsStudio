import { useLayoutEffect, useRef } from 'react';

interface TitleProps {
  title: string;
  highlightWord?: string;
}

const MIN_SINGLE_LINE_TITLE_SIZE = 34;

function splitByHighlight(value: string, highlightWord?: string) {
  if (!highlightWord) {
    return [value];
  }

  const escaped = highlightWord.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return value.split(new RegExp(`(${escaped})`, 'gi'));
}

export function Title({ title, highlightWord }: TitleProps) {
  const titleRef = useRef<HTMLHeadingElement>(null);
  const normalizedTitle = title.replace(/\s+/g, ' ').trim();

  useLayoutEffect(() => {
    const element = titleRef.current;

    if (!element) {
      return undefined;
    }

    let frame = 0;

    const fitTitle = () => {
      window.cancelAnimationFrame(frame);

      frame = window.requestAnimationFrame(() => {
        element.style.fontSize = '';
        element.style.whiteSpace = 'nowrap';

        const baseFontSize = Number.parseFloat(window.getComputedStyle(element).fontSize);
        const availableWidth = element.clientWidth;
        const requiredWidth = element.scrollWidth;

        if (!availableWidth || !requiredWidth || requiredWidth <= availableWidth) {
          element.style.whiteSpace = 'normal';
          return;
        }

        const fittedFontSize = Math.floor((baseFontSize * availableWidth) / requiredWidth);

        if (fittedFontSize >= MIN_SINGLE_LINE_TITLE_SIZE) {
          element.style.fontSize = `${fittedFontSize}px`;
          element.style.whiteSpace = 'nowrap';
          return;
        }

        element.style.fontSize = `${MIN_SINGLE_LINE_TITLE_SIZE}px`;
        element.style.whiteSpace = 'normal';
      });
    };

    fitTitle();

    const resizeObserver = new ResizeObserver(fitTitle);
    resizeObserver.observe(element);
    window.addEventListener('resize', fitTitle);
    void document.fonts?.ready?.then(fitTitle);

    return () => {
      window.cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      window.removeEventListener('resize', fitTitle);
    };
  }, [normalizedTitle, highlightWord]);

  return (
    <h1 ref={titleRef} className="post-title">
      {splitByHighlight(normalizedTitle, highlightWord).map((part, partIndex) => {
        const isHighlight =
          highlightWord && part.toLowerCase() === highlightWord.toLowerCase();

        return (
          <span
            key={`${part}-${partIndex}`}
            className={isHighlight ? 'text-post-accent' : undefined}
          >
            {part}
          </span>
        );
      })}
    </h1>
  );
}
