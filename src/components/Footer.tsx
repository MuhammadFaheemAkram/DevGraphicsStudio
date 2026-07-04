import type { PostNumber } from '../types/post';

interface FooterProps {
  postNumber: PostNumber;
}

export function Footer({ postNumber }: FooterProps) {
  return (
    <footer className="footer">
      <div className="footer-brand-row">
        <div className="footer-brand-mark" aria-hidden="true" />
        <span className="footer-brand-title">Android Comeback Journey</span>
      </div>

      <div className="footer-meta-row">
        <div className="footer-info">
          <div className="footer-author-row">
            <span className="footer-dash">-</span>
            <span className="footer-name">Faheem Akram</span>
          </div>
          <p className="footer-role">Senior Mobile Developer | Tech Lead</p>
          <p className="footer-link">faheem-flutter.vercel.app</p>
        </div>
        <div className="footer-watermark" aria-label={`Post ${postNumber.current} of ${postNumber.total}`}>
          {postNumber.current}/{postNumber.total}
        </div>
      </div>
    </footer>
  );
}
