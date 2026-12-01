import { useRef, useState } from 'react';
import { HERO_CONTENT } from '../data/resume';

export function Hero() {
  const heroStageRef = useRef<HTMLDivElement>(null);
  const [coords, setCoords] = useState({ x: 0, y: 0 });

  const handleStageMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!heroStageRef.current) return;
    const rect = heroStageRef.current.getBoundingClientRect();
    const lx = Math.round(e.clientX - rect.left);
    const ly = Math.round(e.clientY - rect.top);

    heroStageRef.current.style.setProperty('--loupe-x', `${lx}px`);
    heroStageRef.current.style.setProperty('--loupe-y', `${ly}px`);
    setCoords({ x: lx, y: ly });

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const nx = lx / rect.width - 0.5;
    const ny = ly / rect.height - 0.5;
    heroStageRef.current.style.setProperty('--plate-bx', `${(-nx * 5).toFixed(2)}px`);
    heroStageRef.current.style.setProperty('--plate-by', `${(-ny * 3).toFixed(2)}px`);
    heroStageRef.current.style.setProperty('--plate-rx', `${(nx * 7).toFixed(2)}px`);
    heroStageRef.current.style.setProperty('--plate-ry', `${(ny * 5).toFixed(2)}px`);
  };

  const handleStageLeave = () => {
    if (!heroStageRef.current) return;
    heroStageRef.current.style.setProperty('--plate-bx', '0px');
    heroStageRef.current.style.setProperty('--plate-by', '0px');
    heroStageRef.current.style.setProperty('--plate-rx', '0px');
    heroStageRef.current.style.setProperty('--plate-ry', '0px');
  };

  return (
    <section className="sd-hero sd-container">
      <div className="sd-hero-meta sd-tabular">
        <span>{HERO_CONTENT.roleEyebrow}</span>
        <span>{HERO_CONTENT.locationEyebrow}</span>
      </div>

      <div
        ref={heroStageRef}
        className="sd-plate-stage"
        onPointerMove={handleStageMove}
        onPointerLeave={handleStageLeave}
      >
        <div className="sd-fiducial sd-tabular" aria-hidden="true">
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
            <circle cx="6" cy="6" r="4.5" stroke="currentColor" strokeWidth="1" />
            <line x1="6" y1="0" x2="6" y2="12" stroke="currentColor" strokeWidth="1" />
            <line x1="0" y1="6" x2="12" y2="6" stroke="currentColor" strokeWidth="1" />
          </svg>
          <span>HOVER WORDMARK · GLYPH BASELINE LOUPE</span>
        </div>

        <div className="sd-wordmark">
          <h1 className="sd-word-layer sd-word-blue">{HERO_CONTENT.name}</h1>
          <span className="sd-word-layer sd-word-red" aria-hidden="true">
            {HERO_CONTENT.name}
          </span>
        </div>

        {/* Pure CSS clip-path: circle() X-Ray Inspection Layer */}
        <div className="sd-loupe-layer" aria-hidden="true">
          <div className="sd-fiducial sd-tabular">
            <span>BLUEPRINT X-RAY · 8PX RHYTHM</span>
          </div>

          <div className="sd-wordmark">
            <div className="sd-metric-rail sd-metric-rail--cap">
              <span className="sd-metric-tag sd-tabular">CAP 0.72EM</span>
            </div>
            <div className="sd-metric-rail sd-metric-rail--xht">
              <span className="sd-metric-tag sd-tabular">X-HT 0.51EM</span>
            </div>
            <div className="sd-metric-rail sd-metric-rail--base">
              <span className="sd-metric-tag sd-tabular">BASELINE 0.00</span>
            </div>

            <span className="sd-word-layer sd-word-wireframe">
              {HERO_CONTENT.name}
            </span>
            <span className="sd-word-layer sd-word-wireframe-red">
              {HERO_CONTENT.name}
            </span>
          </div>
        </div>

        {/* Circular Optical Ring + Live Coordinate Readout */}
        <div className="sd-loupe-ring" aria-hidden="true">
          <span className="sd-loupe-readout sd-tabular">
            {coords.x}PX · {coords.y}PX
          </span>
        </div>
      </div>

      <h2 className="sd-hero-headline">
        <span className="sd-line-mask">
          <span className="sd-line-inner">{HERO_CONTENT.headlineLine1}</span>
        </span>
        <span className="sd-line-mask">
          <span className="sd-line-inner sd-line-delay-1">
            built{' '}
            <em className="sd-editorial-em">
              by hand.
              <svg
                className="sd-pen-underline"
                viewBox="0 0 210 14"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path
                  className="sd-pen-path"
                  d="M3 10 C 58 3, 138 12, 207 5"
                  stroke="var(--sd-red)"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  fill="none"
                />
              </svg>
            </em>
          </span>
        </span>
      </h2>

      <div className="flex justify-between items-end gap-6 flex-wrap">
        <p className="sd-hero-sub">{HERO_CONTENT.subDescription}</p>
        <a href="#specimen" className="sd-scroll-cue sd-tabular">
          <span>Specimen 01–04</span>
          <svg width="13" height="13" viewBox="0 0 14 14" fill="none" aria-hidden="true">
            <path
              d="M7 2.5V11.5M7 11.5L3.5 8M7 11.5L10.5 8"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </a>
      </div>
    </section>
  );
}
