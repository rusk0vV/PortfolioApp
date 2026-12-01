import { useState } from 'react';
import { FOOTER_DATA } from '../data/resume';

export function Footer() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(FOOTER_DATA.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      window.location.href = `mailto:${FOOTER_DATA.email}`;
    }
  };

  return (
    <footer id="contact" className="sd-footer">
      <div className="sd-container">
        <p className="sd-footer-pitch">
          Open to SWE internships &amp; 2027 new-grad roles —
        </p>

        <div className="sd-email-row">
          <a href={`mailto:${FOOTER_DATA.email}`} className="sd-kinetic-email">
            {FOOTER_DATA.email}
          </a>

          <button
            type="button"
            onClick={handleCopyEmail}
            className={`sd-copy-btn ${copied ? 'sd-copy-btn--copied' : ''}`}
          >
            {copied ? (
              <>
                <svg width="13" height="13" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                  <path
                    d="M2.5 7.5L5.5 10.5L11.5 4"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <span>Copied address</span>
              </>
            ) : (
              <>
                <svg width="13" height="13" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                  <rect
                    x="4.5"
                    y="4.5"
                    width="7"
                    height="7"
                    rx="1.5"
                    stroke="currentColor"
                    strokeWidth="1.4"
                  />
                  <path
                    d="M9.5 4.5V3C9.5 2.45 9.05 2 8.5 2H3C2.45 2 2 2.45 2 3V8.5C2 9.05 2.45 9.5 3 9.5H4.5"
                    stroke="currentColor"
                    strokeWidth="1.4"
                  />
                </svg>
                <span>Copy email</span>
              </>
            )}
          </button>
        </div>

        <div className="sd-footer-bottom">
          <div className="flex items-center gap-6 flex-wrap">
            <a
              href={FOOTER_DATA.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="sd-ext-link"
            >
              <span>{FOOTER_DATA.githubLabel}</span>
              <svg width="13" height="13" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                <path
                  d="M3.5 10.5L10.5 3.5M10.5 3.5H4.5M10.5 3.5V9.5"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
            <a
              href={FOOTER_DATA.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="sd-ext-link"
            >
              <span>{FOOTER_DATA.linkedinLabel}</span>
              <svg width="13" height="13" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                <path
                  d="M3.5 10.5L10.5 3.5M10.5 3.5H4.5M10.5 3.5V9.5"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
          </div>

          <p className="sd-colophon sd-tabular">{FOOTER_DATA.copyright}</p>
        </div>
      </div>
    </footer>
  );
}
