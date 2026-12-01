import { useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { STUDIO_PROJECTS, StudioProject } from '../data/resume';

type ViewTransitionDoc = Document & {
  startViewTransition?: (update: () => void) => { finished: Promise<void> };
};

const supportsViewTransitions =
  typeof document !== 'undefined' &&
  typeof (document as ViewTransitionDoc).startViewTransition === 'function';

function runTransition(update: () => void) {
  const doc = document as ViewTransitionDoc;
  if (
    !doc.startViewTransition ||
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  ) {
    update();
    return null;
  }
  return doc.startViewTransition(update);
}

function ProjectSchematicSvg({
  kind,
  height = 86,
}: {
  kind: StudioProject['schematic'];
  height?: number;
}) {
  const common = { viewBox: '0 0 260 88', className: 'w-full', 'aria-hidden': true } as const;
  const style = { height: `${height}px` };

  if (kind === 'ot') {
    return (
      <svg {...common} style={style}>
        <rect x="0" y="6" width="260" height="76" rx="6" fill="rgba(18,18,18,0.28)" />
        <line x1="34" y1="6" x2="34" y2="82" stroke="rgba(242,238,230,0.2)" strokeWidth="1" />
        <rect x="46" y="20" width="96" height="6" rx="3" fill="rgba(242,238,230,0.85)" />
        <rect x="148" y="16" width="2" height="14" fill="#FF4D33" />
        <rect x="150" y="12" width="34" height="11" rx="3" fill="#FF4D33" />
        <rect x="46" y="38" width="142" height="6" rx="3" fill="rgba(242,238,230,0.55)" />
        <rect x="46" y="56" width="72" height="6" rx="3" fill="rgba(242,238,230,0.85)" />
        <rect x="122" y="52" width="2" height="14" fill="#F2EEE6" />
        <circle cx="236" cy="23" r="4" fill="#6EF2B1" />
      </svg>
    );
  }
  if (kind === 'ml') {
    return (
      <svg {...common} style={style}>
        <rect x="0" y="6" width="260" height="76" rx="6" fill="rgba(18,18,18,0.24)" />
        <path
          d="M 16 66 Q 74 60, 118 42 T 244 18 L 244 72 L 16 72 Z"
          fill="rgba(242,238,230,0.16)"
        />
        <path
          d="M 16 66 Q 74 60, 118 42 T 244 18"
          fill="none"
          stroke="#F2EEE6"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <circle cx="118" cy="42" r="4" fill="#F2EEE6" />
        <circle cx="186" cy="27" r="4" fill="#F2EEE6" />
        <circle cx="244" cy="18" r="4.5" fill="#121212" stroke="#F2EEE6" strokeWidth="2" />
      </svg>
    );
  }
  return (
    <svg {...common} style={style}>
      <rect x="0" y="6" width="260" height="76" rx="6" fill="rgba(18,18,18,0.28)" />
      <rect x="24" y="48" width="26" height="24" rx="3" fill="rgba(242,238,230,0.45)" />
      <rect x="64" y="38" width="26" height="34" rx="3" fill="rgba(242,238,230,0.62)" />
      <rect x="104" y="28" width="26" height="44" rx="3" fill="rgba(242,238,230,0.8)" />
      <rect x="144" y="18" width="26" height="54" rx="3" fill="#F2EEE6" />
      <rect x="192" y="22" width="46" height="20" rx="4" fill="#FF4D33" />
    </svg>
  );
}

export function ProjectsList({ selectedSkill }: { selectedSkill: string | null }) {
  const [hoveredProject, setHoveredProject] = useState<StudioProject | null>(null);
  const [openProjectIndex, setOpenProjectIndex] = useState<string>('01');
  const [caseIdx, setCaseIdx] = useState<string | null>(null);
  const previewElRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const pointerTarget = useRef({ x: 0, y: 0 });
  const pointerCurrent = useRef({ x: 0, y: 0 });

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let rafId = 0;
    const tick = () => {
      const cur = pointerCurrent.current;
      const tgt = pointerTarget.current;
      const dx = tgt.x - cur.x;
      const dy = tgt.y - cur.y;
      cur.x += dx * 0.16;
      cur.y += dy * 0.16;
      const tilt = Math.max(-5, Math.min(5, dx * 0.045 - 2));
      if (previewElRef.current) {
        previewElRef.current.style.transform = `translate3d(${cur.x}px, ${cur.y}px, 0) rotate(${tilt.toFixed(2)}deg)`;
      }
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  // Lock page scroll, focus the close button, and close on Escape while a case is open
  useEffect(() => {
    if (caseIdx === null) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeCase();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKey);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [caseIdx]);

  const openCase = (idx: string) => {
    const title = document.querySelector<HTMLElement>(`[data-vt-title="${idx}"]`);
    title?.style.setProperty('view-transition-name', 'case-title');
    runTransition(() => {
      title?.style.removeProperty('view-transition-name');
      flushSync(() => setCaseIdx(idx));
    });
  };

  function closeCase() {
    const idx = caseIdx;
    if (idx === null) return;
    const title = () =>
      document.querySelector<HTMLElement>(`[data-vt-title="${idx}"]`);
    const focusTrigger = () =>
      document.querySelector<HTMLElement>(`[data-trigger="${idx}"]`)?.focus();

    const transition = runTransition(() => {
      flushSync(() => setCaseIdx(null));
      title()?.style.setProperty('view-transition-name', 'case-title');
    });

    if (transition) {
      transition.finished.finally(() => {
        title()?.style.removeProperty('view-transition-name');
        focusTrigger();
      });
    } else {
      focusTrigger();
    }
  }

  const stepCase = (direction: 1 | -1) => {
    if (caseIdx === null) return;
    const current = STUDIO_PROJECTS.findIndex((p) => p.index === caseIdx);
    const next =
      STUDIO_PROJECTS[(current + direction + STUDIO_PROJECTS.length) % STUDIO_PROJECTS.length];
    setCaseIdx(next.index);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    const offsetX = Math.min(e.clientX + 26, window.innerWidth - 324);
    const offsetY = Math.max(16, e.clientY - 92);
    pointerTarget.current = { x: offsetX, y: offsetY };
  };

  const caseProject = STUDIO_PROJECTS.find((p) => p.index === caseIdx) ?? null;

  return (
    <section
      id="work"
      className="sd-work-section sd-container"
      onPointerMove={handlePointerMove}
      onPointerLeave={() => setHoveredProject(null)}
    >
      <div className="sd-section-head">
        <div className="sd-h2-wrap">
          <h2 className="sd-h2">Selected work.</h2>
          <svg className="sd-scribble" viewBox="0 0 64 26" aria-hidden="true">
            <path
              d="M4 18 C 14 5, 22 23, 32 11 C 41 2, 49 21, 60 9"
              stroke="var(--sd-red)"
              strokeWidth="5.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />
          </svg>
        </div>
        <span className="sd-work-hint">
          {selectedSkill
            ? `Filtered highlight: ${selectedSkill}`
            : 'Click any row to inspect architecture'}
        </span>
      </div>

      <div className="sd-work-list">
        {STUDIO_PROJECTS.map((proj) => {
          const isOpen = openProjectIndex === proj.index;
          const matchesSkill =
            selectedSkill !== null && proj.pills.includes(selectedSkill);

          return (
            <div
              key={proj.name}
              className={`sd-work-item ${isOpen ? 'sd-work-item--open' : ''} ${
                matchesSkill ? 'sd-work-item--highlighted' : ''
              }`}
              onPointerEnter={(e) => {
                pointerTarget.current = {
                  x: Math.min(e.clientX + 26, window.innerWidth - 324),
                  y: Math.max(16, e.clientY - 92),
                };
                if (!hoveredProject) {
                  pointerCurrent.current = { ...pointerTarget.current };
                }
                setHoveredProject(proj);
              }}
            >
              <button
                type="button"
                aria-expanded={isOpen}
                data-trigger={proj.index}
                onClick={() => setOpenProjectIndex(isOpen ? '' : proj.index)}
                className="sd-work-trigger"
              >
                <span className="sd-work-title-group">
                  <span className="sd-work-idx sd-tabular">{proj.index}</span>
                  <span className="sd-work-name" data-vt-title={proj.index}>
                    {proj.name}
                  </span>
                  <svg
                    className="sd-work-chevron"
                    viewBox="0 0 18 18"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M9 3.5V14.5M3.5 9H14.5"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>

                <div className="flex items-center gap-2 flex-wrap">
                  {proj.pills.slice(0, 3).map((pill) => (
                    <span
                      key={pill}
                      className={`sd-pill ${
                        selectedSkill === pill ? 'sd-pill--match' : ''
                      }`}
                    >
                      {pill}
                    </span>
                  ))}
                  <span className="sd-year sd-tabular">{proj.year}</span>
                </div>
              </button>

              <div
                className={`sd-mobile-schematic ${
                  proj.accent === 'blue'
                    ? 'sd-mobile-schematic--blue'
                    : 'sd-mobile-schematic--red'
                }`}
              >
                <span style={{ fontWeight: 700, fontSize: '14px' }}>{proj.tagline}</span>
                <span
                  className="sd-tabular"
                  style={{ fontFamily: 'var(--sd-mono)', fontSize: '11px' }}
                >
                  {proj.metricValue}
                </span>
              </div>

              <div className="sd-drawer">
                <div className="sd-drawer-inner">
                  <div className="sd-drawer-content">
                    <div>
                      <p className="sd-spec-label">System Architecture</p>
                      <p className="sd-spec-body">{proj.architecture}</p>
                    </div>

                    <div>
                      <p className="sd-spec-label">{proj.metricLabel}</p>
                      <p className="sd-spec-metric sd-tabular">{proj.metricValue}</p>
                    </div>

                    <div className="sd-drawer-actions">
                      <button
                        type="button"
                        className="sd-repo-btn sd-case-open-btn"
                        tabIndex={isOpen ? 0 : -1}
                        onClick={() => openCase(proj.index)}
                      >
                        <span>Open case study</span>
                      </button>
                      <a
                        href={proj.href}
                        target="_blank"
                        rel="noreferrer"
                        tabIndex={isOpen ? 0 : -1}
                        className="sd-ghost-btn"
                      >
                        <span>Repository</span>
                        <svg
                          width="13"
                          height="13"
                          viewBox="0 0 14 14"
                          fill="none"
                          aria-hidden="true"
                        >
                          <path
                            d="M3.5 10.5L10.5 3.5M10.5 3.5H4.5M10.5 3.5V9.5"
                            stroke="currentColor"
                            strokeWidth="1.6"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div
        ref={previewElRef}
        aria-hidden="true"
        className={`sd-floating-preview ${
          hoveredProject ? 'sd-floating-preview--visible' : ''
        } ${
          hoveredProject?.accent === 'red'
            ? 'sd-floating-preview--red'
            : 'sd-floating-preview--blue'
        }`}
      >
        {hoveredProject && (
          <>
            <div className="sd-preview-chrome sd-tabular">
              <span>{hoveredProject.metaLabel}</span>
              <span>{hoveredProject.year}</span>
            </div>
            <ProjectSchematicSvg kind={hoveredProject.schematic} />
            <p className="sd-preview-caption">{hoveredProject.tagline}</p>
          </>
        )}
      </div>

      {caseProject && (
        <div
          className={`sd-case-sheet ${supportsViewTransitions ? '' : 'sd-case-sheet--fallback'}`}
          role="dialog"
          aria-modal="true"
          aria-labelledby="sd-case-heading"
        >
          <div className="sd-case-bar sd-container">
            <button
              ref={closeBtnRef}
              type="button"
              onClick={closeCase}
              className="sd-case-close"
            >
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                <path
                  d="M11 7H3M3 7L6.5 3.5M3 7L6.5 10.5"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span>Back to work</span>
              <span className="sd-kbd-chip" aria-hidden="true">
                Esc
              </span>
            </button>
            <span className="sd-work-hint sd-tabular">
              CASE {caseProject.index} / 0{STUDIO_PROJECTS.length}
            </span>
          </div>

          <div className="sd-case-body sd-container">
            <h2 id="sd-case-heading" className="sd-case-title">
              {caseProject.name}
            </h2>
            <p className="sd-case-tagline">{caseProject.tagline}</p>

            <div className="sd-case-grid">
              <div
                className={`sd-case-panel ${
                  caseProject.accent === 'blue' ? 'sd-case-panel--blue' : 'sd-case-panel--red'
                }`}
              >
                <div className="sd-preview-chrome sd-tabular">
                  <span>{caseProject.metaLabel}</span>
                  <span>{caseProject.year}</span>
                </div>
                <ProjectSchematicSvg kind={caseProject.schematic} height={150} />
                <div>
                  <p className="sd-case-metric sd-tabular">{caseProject.metricValue}</p>
                  <p className="sd-case-metric-label sd-tabular">{caseProject.metricLabel}</p>
                </div>
              </div>

              <div className="sd-case-copy">
                <p className="sd-spec-label">System architecture</p>
                <p className="sd-case-text">{caseProject.architecture}</p>

                <p className="sd-spec-label" style={{ marginTop: '28px' }}>
                  Built with
                </p>
                <div className="flex flex-wrap gap-2">
                  {caseProject.pills.map((pill) => (
                    <span key={pill} className="sd-pill">
                      {pill}
                    </span>
                  ))}
                </div>

                <div className="sd-case-actions">
                  <a
                    href={caseProject.href}
                    target="_blank"
                    rel="noreferrer"
                    className="sd-repo-btn"
                  >
                    <span>Inspect repository</span>
                    <svg
                      width="13"
                      height="13"
                      viewBox="0 0 14 14"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M3.5 10.5L10.5 3.5M10.5 3.5H4.5M10.5 3.5V9.5"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </a>
                </div>
              </div>
            </div>

            <div className="sd-case-pager">
              <button type="button" className="sd-ghost-btn" onClick={() => stepCase(-1)}>
                <span>Previous case</span>
              </button>
              <button type="button" className="sd-ghost-btn" onClick={() => stepCase(1)}>
                <span>Next case</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
