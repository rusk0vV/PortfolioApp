import { About } from './components/About';
import { Experience } from './components/Experience';
import { Footer } from './components/Footer';
import { GhostText } from './components/GhostText';
import { Hero } from './components/Hero';
import { Marquee } from './components/Marquee';
import { Nav } from './components/Nav';
import { Projects } from './components/Projects';
import { Skills } from './components/Skills';
import { Stats } from './components/Stats';
import { useScrollReveal } from './hooks/useScrollReveal';

export default function App() {
  const revealRef = useScrollReveal();

  return (
    <div id="top" className="page-container">
      <Nav />
      <main>
        <Hero />
        <div ref={revealRef}>
          <Marquee />
          <Stats />
          <GhostText />
          <Experience />
          <Projects />
          <Skills />
          <About />
        </div>
      </main>
      <Footer />
    </div>
  );
}
