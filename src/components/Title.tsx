interface TitleProps {
  title: string;
  highlightWord?: string;
}

function splitByHighlight(value: string, highlightWord?: string) {
  if (!highlightWord) {
    return [value];
  }

  const escaped = highlightWord.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return value.split(new RegExp(`(${escaped})`, 'gi'));
}

export function Title({ title, highlightWord }: TitleProps) {
  const normalizedTitle = title.replace(/\s+/g, ' ').trim();

  return (
    <h1 className="post-title">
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
