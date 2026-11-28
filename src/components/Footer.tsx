import { FOOTER_DATA } from '../data/resume';

export function Footer() {
  return (
    <footer id="contact" className="footer-section">
      <div className="site-container">
        <p className="footer-label">{FOOTER_DATA.eyebrow}</p>

        <a href={`mailto:${FOOTER_DATA.email}`} className="footer-email">
          {FOOTER_DATA.email}
        </a>

        <div className="footer-divider flex justify-between items-center gap-6 flex-wrap">
          <div className="flex items-center gap-6 flex-wrap">
            <a
              href={FOOTER_DATA.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="footer-ext-link"
            >
              {FOOTER_DATA.githubLabel}
            </a>
            <a
              href={FOOTER_DATA.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="footer-ext-link"
            >
              {FOOTER_DATA.linkedinLabel}
            </a>
          </div>

          <p className="footer-copy">{FOOTER_DATA.copyright}</p>
        </div>
      </div>
    </footer>
  );
}
