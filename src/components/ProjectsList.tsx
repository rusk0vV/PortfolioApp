import { PROJECTS_LIST } from '../data/resume';

export function ProjectsList() {
  return (
    <section id="projects" className="projects-section site-container">
      <p className="mono-eyebrow reveal">// WHAT I&apos;VE BUILT</p>

      <div className="section-title-wrap reveal">
        <h2 className="section-title">Projects.</h2>
        <svg
          className="scribble-svg"
          viewBox="0 0 64 26"
          aria-hidden="true"
          focusable="false"
        >
          <path
            d="M4 18 C 14 5, 22 23, 32 11 C 41 2, 49 21, 60 9"
            stroke="var(--red)"
            strokeWidth="6"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
        </svg>
      </div>

      <div className="projects-rows reveal">
        {PROJECTS_LIST.map((proj) => {
          const previewAccent =
            proj.accent === 'blue' ? 'hover-preview--blue' : 'hover-preview--red';
          const mobileAccent =
            proj.accent === 'blue'
              ? 'mobile-proj-thumb--blue'
              : 'mobile-proj-thumb--red';

          return (
            <a
              key={proj.name}
              href={proj.href}
              target="_blank"
              rel="noreferrer"
              className="proj-row"
            >
              <span className="proj-row-name">{proj.name}</span>

              <div className={`hover-preview ${previewAccent}`} aria-hidden="true">
                <div className="flex justify-between items-center">
                  <span className="preview-meta">{proj.metaLabel}</span>
                  <span className="preview-meta">{proj.year}</span>
                </div>
                <p className="preview-tagline">{proj.tagline}</p>
              </div>

              <div className={`mobile-proj-thumb ${mobileAccent}`}>
                <span className="mobile-thumb-tagline">{proj.tagline}</span>
                <span className="mobile-thumb-meta">{proj.year}</span>
              </div>

              <div className="flex items-center gap-2 flex-wrap">
                {proj.pills.map((pill) => (
                  <span key={pill} className="proj-pill">
                    {pill}
                  </span>
                ))}
                <span className="proj-year">{proj.year}</span>
              </div>
            </a>
          );
        })}
      </div>
    </section>
  );
}
