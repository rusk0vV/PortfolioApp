import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { MorphDemo } from './components/MorphDemo';
import { Nav } from './components/Nav';
import { Process } from './components/Process';
import { ProjectsList } from './components/ProjectsList';
import { Skills } from './components/Skills';
import { useScrollReveal } from './hooks/useScrollReveal';

export default function App() {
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
