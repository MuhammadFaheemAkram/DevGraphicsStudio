import type { QuoteHeroLayoutData } from '../types/post';

interface QuoteHeroLayoutProps {
  data: QuoteHeroLayoutData;
}

export function QuoteHeroLayout({ data }: QuoteHeroLayoutProps) {
  return (
    <div className="quote-hero-layout">
      <p className="quote-hero-statement">{data.heroStatement}</p>
      {data.supportText ? <p className="quote-hero-support">{data.supportText}</p> : null}
      {data.points?.length ? (
        <div className="quote-hero-points">
          {data.points.map((point) => (
            <span key={point} className="quote-hero-point">
              {point}
            </span>
          ))}
        </div>
      ) : null}
    </div>
  );
}
