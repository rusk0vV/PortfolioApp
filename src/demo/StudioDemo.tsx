import { useEffect, useRef, useState } from 'react';
import {
  FOOTER_DATA,
  HERO_CONTENT,
  MORPH_STEPS,
  PROCESS_STEPS,
  SKILL_COLUMNS,
} from '../data/resume';
import './studioDemo.css';

export type FontTheme = 'editorial-swiss' | 'kinetic-grotesk' | 'pure-bricolage';

interface StudioProject {
  index: string;
  name: string;
  pills: string[];
  year: string;
  tagline: string;
  accent: 'blue' | 'red';
  metaLabel: string;
  architecture: string;
  metricValue: string;
  metricLabel: string;
  href: string;
  schematic: 'ot' | 'ml' | 'dlw';
}

const STUDIO_PROJECTS: StudioProject[] = [
  {
    index: '01',
    name: 'Collab-Editor',
    pills: ['React', 'TypeScript', 'Socket.IO', 'Redis', 'WebSockets'],
    year: '2026',
    tagline: 'Real-time OT engine',
    accent: 'blue',
    metaLabel: 'CONCURRENT DOCUMENT STATE',
    architecture:
      'Operational-transformation room server backed by Redis pub/sub channels, deterministic revision logs, and sub-20ms multi-cursor presence broadcasting.',
    metricValue: '< 20ms',
    metricLabel: 'Sync round-trip',
    href: 'https://github.com/rusk0vV',
    schematic: 'ot',
  },
  {
    index: '02',
    name: 'SocioApp',
    pills: ['Python', 'Flask', 'MongoDB', 'Scikit-learn', 'REST APIs'],
    year: '2025',
    tagline: 'ML view forecasting',
    accent: 'red',
    metaLabel: 'PREDICTIVE ENGAGEMENT PIPELINE',
    architecture:
      'End-to-end content feed pairing compound MongoDB aggregation indexes with a trained Scikit-learn regression pipeline that predicts reach velocity.',
    metricValue: 'Sub-100ms',
    metricLabel: 'Feed query p95',
    href: 'https://github.com/rusk0vV',
    schematic: 'ml',
  },
  {
    index: '03',
    name: 'DLW Dashboard',
    pills: ['React', 'Node.js', 'Express.js', 'MongoDB', 'SheetJS'],
    year: '2026',
    tagline: '85% faster reporting',
    accent: 'blue',
    metaLabel: 'INTERNSHIP · PRODUCTION SYSTEM',
    architecture:
      'Automated workshop reporting suite built during the Diesel Locomotive Works internship — ingesting raw spreadsheets into structured MERN analytics views.',
    metricValue: '85%',
    metricLabel: 'Cycle reduction',
    href: 'https://github.com/rusk0vV',
    schematic: 'dlw',
  },
];

const SKILL_TO_PROJECT: Record<string, string> = {
  React: 'Collab · DLW',
  TypeScript: 'Collab-Editor',
  'Socket.IO': 'Collab-Editor',
  WebSockets: 'Collab-Editor',
  Redis: 'Collab-Editor',
  Python: 'SocioApp',
  Flask: 'SocioApp',
  MongoDB: 'Socio · DLW',
  'Node.js': 'DLW Dashboard',
  'Express.js': 'DLW Dashboard',
  'REST APIs': 'Socio · DLW',
  'C/C++': '1,200+ DSA',
};

function ProjectSchematicSvg({ kind }: { kind: StudioProject['schematic'] }) {
  if (kind === 'ot') {
    return (
      <svg viewBox="0 0 260 88" className="w-full" style={{ height: '86px' }} aria-hidden="true">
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
      <svg viewBox="0 0 260 88" className="w-full" style={{ height: '86px' }} aria-hidden="true">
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
    <svg viewBox="0 0 260 88" className="w-full" style={{ height: '86px' }} aria-hidden="true">
      <rect x="0" y="6" width="260" height="76" rx="6" fill="rgba(18,18,18,0.28)" />
      <rect x="24" y="48" width="26" height="24" rx="3" fill="rgba(242,238,230,0.45)" />
      <rect x="64" y="38" width="26" height="34" rx="3" fill="rgba(242,238,230,0.62)" />
      <rect x="104" y="28" width="26" height="44" rx="3" fill="rgba(242,238,230,0.8)" />
      <rect x="144" y="18" width="26" height="54" rx="3" fill="#F2EEE6" />
      <rect x="192" y="22" width="46" height="20" rx="4" fill="#FF4D33" />
    </svg>
  );
}

export function StudioDemo({ fontTheme }: { fontTheme: FontTheme }) {
  const [mounted, setMounted] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollRatio, setScrollRatio] = useState(0);
  const [activeNav, setActiveNav] = useState('sd-work');
  const [istTime, setIstTime] = useState('');

  // Continuous morph state (0..1), scrubbable by scroll OR manual slider
  const morphRef = useRef<HTMLElement>(null);
  const [morphProgress, setMorphProgress] = useState(0);
  const manualOverrideRef = useRef(false);

  // Risograph plate registration refs
  const heroStageRef = useRef<HTMLDivElement>(null);

  // Interactive project rows + spring floating preview
  const [hoveredProject, setHoveredProject] = useState<StudioProject | null>(null);
  const [openProjectIndex, setOpenProjectIndex] = useState<string>('01');
  const previewElRef = useRef<HTMLDivElement>(null);
  const pointerTarget = useRef({ x: 0, y: 0 });
  const pointerCurrent = useRef({ x: 0, y: 0 });

  // Process SVG scroll progress
  const processRef = useRef<HTMLElement>(null);
  const [processProgress, setProcessProgress] = useState(0.35);

  // Interactive skill filter highlight
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);

  // Click-to-copy footer email
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const id = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(id);
  }, []);

  // Live IST clock in header
  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat('en-GB', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
        }).format(new Date());
        setIstTime(`${formatted} IST`);
      } catch {
        setIstTime('IST UTC+5:30');
      }
    };
    updateClock();
    const timer = window.setInterval(updateClock, 30000);
    return () => window.clearInterval(timer);
  }, []);

  // Unified passive scroll listener for progress bar, continuous morph, nav, and process timeline
  useEffect(() => {
    function onScroll() {
      const sy = window.scrollY;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      setScrolled(sy > 12);
      setScrollRatio(Math.min(1, Math.max(0, sy / maxScroll)));

      // Morph continuous progress
      if (morphRef.current && !manualOverrideRef.current) {
        const rect = morphRef.current.getBoundingClientRect();
        const vh = window.innerHeight;
        const docTop = rect.top + sy;
        const startY = Math.max(0, docTop - vh * 0.72);
        const endY = Math.max(startY + 400, docTop + rect.height * 0.65 - vh * 0.15);
        const p = Math.min(1, Math.max(0, (sy - startY) / (endY - startY)));
        setMorphProgress(p);
      }

      // Process SVG connector draw progress
      if (processRef.current) {
        const rect = processRef.current.getBoundingClientRect();
        const vh = window.innerHeight;
        const raw = (vh * 0.85 - rect.top) / (rect.height * 0.9);
        setProcessProgress(Math.min(1, Math.max(0.15, raw)));
      }

      // Active nav section
      const ids = ['sd-work', 'sd-process', 'sd-stack', 'sd-contact'];
      const atBottom = window.innerHeight + sy >= document.body.offsetHeight - 48;
      if (atBottom) {
        setActiveNav('sd-contact');
      } else {
        for (let i = ids.length - 1; i >= 0; i -= 1) {
          const el = document.getElementById(ids[i]);
          if (el && el.getBoundingClientRect().top <= 180) {
            setActiveNav(ids[i]);
            break;
          }
        }
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  // Spring-lerped cursor follower for the project schematic preview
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

  // Subtle Risograph plate registration response on Hero pointer move
  const handleHeroPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!heroStageRef.current) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = heroStageRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    heroStageRef.current.style.setProperty('--plate-bx', `${(-nx * 5).toFixed(2)}px`);
    heroStageRef.current.style.setProperty('--plate-by', `${(-ny * 3).toFixed(2)}px`);
    heroStageRef.current.style.setProperty('--plate-rx', `${(nx * 7).toFixed(2)}px`);
    heroStageRef.current.style.setProperty('--plate-ry', `${(ny * 5).toFixed(2)}px`);
  };

  const handleHeroPointerLeave = () => {
    if (!heroStageRef.current) return;
    heroStageRef.current.style.setProperty('--plate-bx', '0px');
    heroStageRef.current.style.setProperty('--plate-by', '0px');
    heroStageRef.current.style.setProperty('--plate-rx', '0px');
    heroStageRef.current.style.setProperty('--plate-ry', '0px');
  };

  const handleWorkPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    const offsetX = Math.min(e.clientX + 26, window.innerWidth - 324);
    const offsetY = Math.max(16, e.clientY - 92);
    pointerTarget.current = { x: offsetX, y: offsetY };
  };

  // Continuous interpolation across variable font axes (0..1)
  const stepIdx = Math.min(
    MORPH_STEPS.length - 1,
    Math.floor(morphProgress * MORPH_STEPS.length)
  );
  const activeStatement = MORPH_STEPS[stepIdx] ?? MORPH_STEPS[0];
  const liveSize = Math.round(22 + morphProgress * 24); // 22px -> 46px
  const liveWeight = Math.round(420 + morphProgress * 380); // 420 -> 800 continuous!
  const liveWidth = Math.round(86 + morphProgress * 14); // 86% -> 100% continuous!
  const liveOpsz = Math.round(24 + morphProgress * 72); // 24 -> 96 optical size!
  const liveTracking = (-0.015 - morphProgress * 0.03).toFixed(3);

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
    <div
      id="sd-top"
      data-font-theme={fontTheme}
      className={`sd-root ${mounted ? 'sd-mounted' : ''}`}
    >
      {/* Top 2px scroll reading bar */}
      <div
        className="sd-scroll-bar"
        style={{ transform: `scaleX(${scrollRatio})` }}
        aria-hidden="true"
      />

      {/* Subtle SVG cotton paper grain */}
      <svg className="sd-paper-grain" width="100%" height="100%" aria-hidden="true">
        <filter id="sd-grain-filter">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.82"
            numOctaves="3"
            stitchTiles="stitch"
          />
        </filter>
        <rect width="100%" height="100%" filter="url(#sd-grain-filter)" />
      </svg>

      {/* Studio Header */}
      <header className={`sd-nav-wrap ${scrolled ? 'sd-nav-wrap--scrolled' : ''}`}>
        <div className="sd-nav-inner flex justify-between items-center gap-4">
          <div className="flex items-center gap-4">
            <a href="#sd-top" className="sd-brand-pill">
              <span className="sd-brand-dot" aria-hidden="true" />
              <span>{HERO_CONTENT.name}</span>
            </a>
            <span className="sd-status-readout sd-tabular">
              JABALPUR · {istTime} · OPEN 2027
            </span>
          </div>

          <nav aria-label="Studio navigation" className="flex items-center gap-1">
            {[
              { id: 'sd-work', label: 'Work', hideXs: false },
              { id: 'sd-process', label: 'Trajectory', hideXs: true },
              { id: 'sd-stack', label: 'Stack', hideXs: true },
              { id: 'sd-contact', label: 'Contact', hideXs: false },
            ].map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setActiveNav(item.id)}
                className={`sd-nav-link ${activeNav === item.id ? 'sd-nav-link--active' : ''} ${
                  item.hideXs ? 'sd-hide-xs' : ''
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <main>
        {/* 1. Interactive Risograph Hero */}
        <section
          className="sd-hero sd-container"
          onPointerMove={handleHeroPointerMove}
          onPointerLeave={handleHeroPointerLeave}
        >
          <div className="sd-hero-meta sd-tabular">
            <span>{HERO_CONTENT.roleEyebrow}</span>
            <span>IIIT JABALPUR · CGPA 8.7</span>
          </div>

          <div ref={heroStageRef} className="sd-plate-stage">
            <div className="sd-fiducial sd-tabular" aria-hidden="true">
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                <circle cx="6" cy="6" r="4.5" stroke="currentColor" strokeWidth="1" />
                <line x1="6" y1="0" x2="6" y2="12" stroke="currentColor" strokeWidth="1" />
                <line x1="0" y1="6" x2="12" y2="6" stroke="currentColor" strokeWidth="1" />
              </svg>
              <span>OVERPRINT REGISTRATION · MOVE CURSOR</span>
            </div>

            <div className="sd-wordmark">
              <h1 className="sd-word-layer sd-word-blue">{HERO_CONTENT.name}</h1>
              <span className="sd-word-layer sd-word-red" aria-hidden="true">
                {HERO_CONTENT.name}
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
            <a href="#sd-specimen" className="sd-scroll-cue sd-tabular">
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

        {/* 2. Continuous Variable-Font Specimen Lab */}
        <section id="sd-specimen" ref={morphRef} className="sd-morph-wrap">
          <div className="sd-morph-shell">
            <div className="sd-morph-top">
              <div>
                <h2 className="sd-morph-title">Engineering convictions</h2>
                <p className="sd-morph-sub">
                  Scroll or drag the axis scrubber — variable letterforms interpolate live
                </p>
              </div>

              <div className="sd-step-pills" role="tablist" aria-label="Conviction presets">
                {MORPH_STEPS.map((s, idx) => (
                  <button
                    key={s.badge}
                    type="button"
                    role="tab"
                    aria-selected={stepIdx === idx}
                    onClick={() => {
                      manualOverrideRef.current = true;
                      setMorphProgress(idx / (MORPH_STEPS.length - 1));
                      window.setTimeout(() => {
                        manualOverrideRef.current = false;
                      }, 1800);
                    }}
                    className={`sd-step-btn sd-tabular ${
                      stepIdx === idx ? 'sd-step-btn--active' : ''
                    }`}
                  >
                    0{idx + 1}
                  </button>
                ))}
              </div>
            </div>

            <div className="sd-morph-stage">
              <p
                className="sd-morph-specimen"
                style={{
                  fontSize: `${liveSize}px`,
                  fontWeight: liveWeight,
                  letterSpacing: `${liveTracking}em`,
                  fontVariationSettings: `'opsz' ${liveOpsz}, 'wdth' ${liveWidth}, 'wght' ${liveWeight}`,
                }}
              >
                {activeStatement.before}
                <em className="sd-morph-accent">{activeStatement.highlight}</em>
                {activeStatement.after}
              </p>

              <aside className="sd-inspector sd-tabular" aria-label="Variable font inspector">
                <div className="sd-inspector-head">
                  <span>Variable Axes</span>
                  <span className="sd-live-dot" aria-hidden="true" />
                </div>
                <div className="sd-inspector-row">
                  <span className="sd-inspector-k">Size</span>
                  <span className="sd-inspector-v">{liveSize}px</span>
                </div>
                <div className="sd-inspector-row">
                  <span className="sd-inspector-k">wght</span>
                  <span className="sd-inspector-v">{liveWeight}</span>
                </div>
                <div className="sd-inspector-row">
                  <span className="sd-inspector-k">wdth</span>
                  <span className="sd-inspector-v">{liveWidth}%</span>
                </div>
                <div className="sd-inspector-row">
                  <span className="sd-inspector-k">opsz</span>
                  <span className="sd-inspector-v">{liveOpsz}pt</span>
                </div>
                <div className="sd-inspector-row">
                  <span className="sd-inspector-k">Tracking</span>
                  <span className="sd-inspector-v">{liveTracking}em</span>
                </div>

                <div className="sd-scrub-wrap">
                  <label htmlFor="sd-axis-scrub" className="sd-scrub-label">
                    <span>Scrub axis</span>
                    <span>{Math.round(morphProgress * 100)}%</span>
                  </label>
                  <input
                    id="sd-axis-scrub"
                    type="range"
                    min={0}
                    max={100}
                    value={Math.round(morphProgress * 100)}
                    onChange={(e) => {
                      manualOverrideRef.current = true;
                      setMorphProgress(Number(e.target.value) / 100);
                    }}
                    onBlur={() => {
                      manualOverrideRef.current = false;
                    }}
                    className="sd-scrub-range"
                  />
                </div>
              </aside>
            </div>
          </div>
        </section>

        {/* 3. Selected Work — Spring Schematic Preview + Expandable Case Drawer */}
        <section
          id="sd-work"
          className="sd-work-section sd-container"
          onPointerMove={handleWorkPointerMove}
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
                    onClick={() => setOpenProjectIndex(isOpen ? '' : proj.index)}
                    className="sd-work-trigger"
                  >
                    <span className="sd-work-title-group">
                      <span className="sd-work-idx sd-tabular">{proj.index}</span>
                      <span className="sd-work-name">{proj.name}</span>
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

                  {/* Mobile always-visible schematic strip */}
                  <div
                    className={`sd-mobile-schematic ${
                      proj.accent === 'blue'
                        ? 'sd-mobile-schematic--blue'
                        : 'sd-mobile-schematic--red'
                    }`}
                  >
                    <span style={{ fontWeight: 700, fontSize: '14px' }}>{proj.tagline}</span>
                    <span className="sd-tabular" style={{ fontFamily: 'var(--sd-mono)', fontSize: '11px' }}>
                      {proj.metricValue}
                    </span>
                  </div>

                  {/* Expandable Architectural Spec Drawer */}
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

                        <a
                          href={proj.href}
                          target="_blank"
                          rel="noreferrer"
                          className="sd-repo-btn"
                        >
                          <span>Inspect Repository</span>
                          <svg width="13" height="13" viewBox="0 0 14 14" fill="none" aria-hidden="true">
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
              );
            })}
          </div>

          {/* Cursor-following spring schematic window */}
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
        </section>

        {/* 4. Full-Bleed Electric Blue Trajectory + Scroll-Drawn SVG Connector */}
        <section id="sd-process" ref={processRef} className="sd-process-band">
          <div className="sd-container">
            <div className="sd-process-header">
              <h2 className="sd-process-h2">
                From algorithmic rigor
                <br />
                to shipped systems.
              </h2>

              <div className="sd-process-metrics sd-tabular">
                <div className="sd-metric-chip">
                  <span className="sd-metric-val">1,200+</span>
                  <span className="sd-metric-lbl">DSA Solved</span>
                </div>
                <div className="sd-metric-chip">
                  <span className="sd-metric-val">1613</span>
                  <span className="sd-metric-lbl">CodeChef</span>
                </div>
                <div className="sd-metric-chip">
                  <span className="sd-metric-val">8.7</span>
                  <span className="sd-metric-lbl">IIIT CGPA</span>
                </div>
              </div>
            </div>

            {/* Scroll-drawn trajectory track */}
            <svg
              className="sd-timeline-svg"
              viewBox="0 0 1060 24"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <line
                x1="8"
                y1="12"
                x2="1052"
                y2="12"
                stroke="rgba(242,238,230,0.22)"
                strokeWidth="2"
              />
              <line
                x1="8"
                y1="12"
                x2={8 + 1044 * processProgress}
                y2="12"
                stroke="#F2EEE6"
                strokeWidth="2.5"
              />
              <circle cx="8" cy="12" r="5" fill="#F2EEE6" />
              <circle
                cx="366"
                cy="12"
                r="5"
                fill={processProgress >= 0.35 ? '#F2EEE6' : '#3A1FFF'}
                stroke="#F2EEE6"
                strokeWidth="2"
              />
              <circle
                cx="724"
                cy="12"
                r="5"
                fill={processProgress >= 0.7 ? '#F2EEE6' : '#3A1FFF'}
                stroke="#F2EEE6"
                strokeWidth="2"
              />
            </svg>

            <div className="sd-process-grid">
              {PROCESS_STEPS.map((step) => (
                <div key={step.number}>
                  <h3 className="sd-step-title">{step.title}</h3>
                  <p className="sd-step-copy">{step.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 5. Cross-Referenced Stack Matrix */}
        <section id="sd-stack" className="sd-stack-section sd-container">
          <div className="sd-section-head">
            <h2 className="sd-h2">Technical stack.</h2>
            <span className="sd-work-hint">
              Click a technology to highlight matching projects above
            </span>
          </div>

          <div className="sd-stack-grid">
            {SKILL_COLUMNS.map((col) => (
              <div key={col.category} className="sd-stack-col">
                <h3 className="sd-stack-cat">{col.category}</h3>
                <ul className="sd-stack-list">
                  {col.items.map((item) => {
                    const active = selectedSkill === item;
                    const linked = SKILL_TO_PROJECT[item];
                    return (
                      <li key={item}>
                        <button
                          type="button"
                          onClick={() => setSelectedSkill(active ? null : item)}
                          className={`sd-stack-btn ${active ? 'sd-stack-btn--active' : ''}`}
                        >
                          <span>{item}</span>
                          {linked && <span className="sd-stack-tag">{linked}</span>}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* 6. Dark Colophon & Kinetic Variable Email CTA */}
      <footer id="sd-contact" className="sd-footer">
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
    </div>
  );
}
