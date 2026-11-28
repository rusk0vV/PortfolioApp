import { CONTACT_DATA } from '../data/resume';

export function Footer() {
  return (
    <footer id="contact" className="site-footer flex justify-between items-center">
      <div className="footer-cta">
        Let&apos;s build
        <br />
        <span className="text-grad-both">something real.</span>
      </div>

      <div className="footer-right flex flex-col" style={{ gap: '6px' }}>
        <a href={`mailto:${CONTACT_DATA.email}`} className="footer-link">
          {CONTACT_DATA.email}
        </a>
        <a
          href={CONTACT_DATA.linkedinUrl}
          target="_blank"
          rel="noreferrer"
          className="footer-link"
        >
          {CONTACT_DATA.linkedinLabel}
        </a>
        <a
          href={CONTACT_DATA.githubUrl}
          target="_blank"
          rel="noreferrer"
          className="footer-link"
        >
          {CONTACT_DATA.githubLabel}
        </a>
        <p className="footer-copy">{CONTACT_DATA.copyright}</p>
      </div>
    </footer>
  );
}
