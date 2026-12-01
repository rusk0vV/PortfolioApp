import { useState } from 'react';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { MorphDemo } from './components/MorphDemo';
import { Nav } from './components/Nav';
import { Process } from './components/Process';
import { ProjectsList } from './components/ProjectsList';
import { Skills } from './components/Skills';
import { FontTheme, StudioDemo } from './demo/StudioDemo';
import { useScrollReveal } from './hooks/useScrollReveal';

export default function App() {
  const [mode, setMode] = useState<'studio' | 'v2'>('studio');
  const [fontTheme, setFontTheme] = useState<FontTheme>('editorial-swiss');

  return (
    <>
      {mode === 'studio' ? (
        <StudioDemo fontTheme={fontTheme} />
      ) : (
        <OriginalV2View />
      )}

      {/* Non-intrusive Studio Comparison & Font-System Dock */}
      <div className="studio-dock" role="region" aria-label="Design preview switcher">
        <button
          type="button"
          onClick={() => setMode('studio')}
          className={`studio-dock-btn ${mode === 'studio' ? 'studio-dock-btn--active' : ''}`}
        >
          Studio Demo
        </button>
        <button
          type="button"
          onClick={() => setMode('v2')}
          className={`studio-dock-btn ${mode === 'v2' ? 'studio-dock-btn--active' : ''}`}
        >
          Baseline v2
        </button>

        {mode === 'studio' && (
          <>
            <span className="studio-dock-sep" aria-hidden="true" />
            <select
              aria-label="Select typography system"
              value={fontTheme}
              onChange={(e) => setFontTheme(e.target.value as FontTheme)}
              className="studio-font-select"
            >
              <option value="editorial-swiss">Bricolage + Libre Caslon</option>
              <option value="kinetic-grotesk">Archivo Variable Swiss</option>
              <option value="pure-bricolage">Pure Bricolage Optical</option>
            </select>
          </>
        )}
      </div>
    </>
  );
}

function OriginalV2View() {
  const revealRef = useScrollReveal();

  return (
    <div id="top" ref={revealRef}>
      <Nav />
      <main>
        <Hero />
        <MorphDemo />
        <ProjectsList />
        <Process />
        <Skills />
      </main>
      <Footer />
    </div>
  );
}
