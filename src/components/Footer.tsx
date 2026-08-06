import { BRAND } from '../brand';
import type { PostNumber, PostTemplate } from '../types/post';

interface FooterProps {
  postNumber: PostNumber;
  template?: PostTemplate;
  seriesName?: string;
}

export function Footer({ postNumber, template = 'v1', seriesName }: FooterProps) {
  const isV2 = template === 'v2';
  const footerSeriesName = seriesName ?? (isV2 ? BRAND.series : BRAND.journeySeries);

  return (
    <footer className="footer">
      <div className="footer-brand-row">
        <div className="footer-brand-mark" aria-hidden="true" />
        <span className="footer-brand-title">{footerSeriesName}</span>
      </div>

      <div className="footer-meta-row">
        <div className="footer-info">
          <div className="footer-author-row">
            <span className="footer-dash">-</span>
            <span className="footer-name">{BRAND.author}</span>
          </div>
          <p className="footer-role">{BRAND.role}</p>
          <p className="footer-link">{BRAND.website}</p>
        </div>
        <div className="footer-watermark" aria-label={`Post ${postNumber.current} of ${postNumber.total}`}>
          {postNumber.current}/{postNumber.total}
        </div>
      </div>
    </footer>
  );
}
