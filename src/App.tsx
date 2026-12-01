import { useEffect, useRef, useState } from 'react';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { KineticTicker } from './components/KineticTicker';
import { MorphDemo } from './components/MorphDemo';
import { Nav } from './components/Nav';
import { Process } from './components/Process';
import { ProjectsList } from './components/ProjectsList';
import { Skills } from './components/Skills';
import { SwissGridXRay } from './components/SwissGridXRay';
import { FontTheme } from './data/resume';

export default function App() {
  const [mounted, setMounted] = useState(false);
  const [fontTheme, setFontTheme] = useState<FontTheme>('editorial-swiss');
  const [xrayOn, setXrayOn] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollRatio, setScrollRatio] = useState(0);
  const [scrollDir, setScrollDir] = useState<'down' | 'up'>('down');
  const [tickerSkewDeg, setTickerSkewDeg] = useState(0);
  const [activeNav, setActiveNav] = useState('work');
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);

  const morphRef = useRef<HTMLElement>(null);
  const [morphProgress, setMorphProgress] = useState(0);
  const manualOverrideRef = useRef(false);
  const manualTimerRef = useRef<number | null>(null);

  const processRef = useRef<HTMLElement>(null);
  const [processProgress, setProcessProgress] = useState(0.35);

  const lastScrollY = useRef(0);
  const skewDecayTimer = useRef<number | null>(null);

  useEffect(() => {
    const id = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(id);
  }, []);

  // Keyboard shortcut 'G' to toggle Swiss Grid X-Ray
  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'SELECT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable)
      ) {
        return;
      }
      if (e.key === 'g' || e.key === 'G') {
        setXrayOn((prev) => !prev);
      } else if (e.key === 'Escape') {
        setXrayOn(false);
      }
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    function onScroll() {
      const sy = window.scrollY;
      const delta = sy - lastScrollY.current;
      lastScrollY.current = sy;

      if (Math.abs(delta) > 2) {
        setScrollDir(delta > 0 ? 'down' : 'up');
        const clampedSkew = Math.max(-7, Math.min(7, -delta * 0.14));
        setTickerSkewDeg(clampedSkew);
        if (skewDecayTimer.current !== null) {
          window.clearTimeout(skewDecayTimer.current);
        }
        skewDecayTimer.current = window.setTimeout(() => {
          setTickerSkewDeg(0);
        }, 140);
      }

      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      setScrolled(sy > 12);
      setScrollRatio(Math.min(1, Math.max(0, sy / maxScroll)));

      if (morphRef.current && !manualOverrideRef.current) {
        const rect = morphRef.current.getBoundingClientRect();
        const vh = window.innerHeight;
        const docTop = rect.top + sy;
        const startY = Math.max(0, docTop - vh * 0.72);
        const endY = Math.max(startY + 400, docTop + rect.height * 0.65 - vh * 0.15);
        const p = Math.min(1, Math.max(0, (sy - startY) / (endY - startY)));
        setMorphProgress(p);
      }

      if (processRef.current) {
        const rect = processRef.current.getBoundingClientRect();
        const vh = window.innerHeight;
        const raw = (vh * 0.85 - rect.top) / (rect.height * 0.9);
        setProcessProgress(Math.min(1, Math.max(0.15, raw)));
      }

      const ids = ['work', 'trajectory', 'stack', 'contact'];
      const atBottom = window.innerHeight + sy >= document.body.offsetHeight - 48;
      if (atBottom) {
        setActiveNav('contact');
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

  const handleManualScrub = (progress: number, holdMs?: number) => {
    manualOverrideRef.current = true;
    setMorphProgress(progress);
    if (manualTimerRef.current !== null) {
      window.clearTimeout(manualTimerRef.current);
    }
    if (holdMs) {
      manualTimerRef.current = window.setTimeout(() => {
        manualOverrideRef.current = false;
      }, holdMs);
    }
  };

  const handleReleaseManual = () => {
    manualOverrideRef.current = false;
  };

  return (
    <div
      id="top"
      data-font-theme={fontTheme}
      data-xray={xrayOn ? 'on' : 'off'}
      className={`sd-root ${mounted ? 'sd-mounted' : ''}`}
    >
      <div
        className="sd-scroll-bar"
        style={{ transform: `scaleX(${scrollRatio})` }}
        aria-hidden="true"
      />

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

      <SwissGridXRay scrollRatio={scrollRatio} />

      <Nav
        scrolled={scrolled}
        activeNav={activeNav}
        onSelectNav={setActiveNav}
        fontTheme={fontTheme}
        onChangeFontTheme={setFontTheme}
        xrayOn={xrayOn}
        onToggleXray={() => setXrayOn((prev) => !prev)}
      />

      <main>
        <Hero />
        <MorphDemo
          ref={morphRef}
          morphProgress={morphProgress}
          onManualScrub={handleManualScrub}
          onReleaseManual={handleReleaseManual}
        />
        <KineticTicker scrollDir={scrollDir} tickerSkewDeg={tickerSkewDeg} />
        <ProjectsList selectedSkill={selectedSkill} />
        <Process ref={processRef} processProgress={processProgress} />
        <Skills
          selectedSkill={selectedSkill}
          onToggleSkill={(skill) =>
            setSelectedSkill((prev) => (prev === skill ? null : skill))
          }
        />
      </main>

      <Footer />
    </div>
  );
}
