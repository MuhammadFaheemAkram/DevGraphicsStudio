interface QuoteCardProps {
  quote: string;
}

export function QuoteCard({ quote }: QuoteCardProps) {
  const lines = quote
    .split(/\n+/)
    .map((line) => line.trim())
    .filter(Boolean);

  return (
    <aside className="quote-card">
      <p className="quote-text">
        {lines.map((line, index) => (
          <span key={`${line}-${index}`} className="block">
            {index === 0 ? '"' : ''}
            {line}
            {index === lines.length - 1 ? '"' : ''}
          </span>
        ))}
      </p>
    </aside>
  );
}
