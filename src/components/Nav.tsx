import { useEffect, useState } from 'react';
import { HERO_CONTENT, NAV_ITEMS } from '../data/resume';

export function Nav() {
  const [activeId, setActiveId] = useState<string>('projects');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    function handleScroll() {
      setScrolled(window.scrollY > 12);

      const offsets = NAV_ITEMS.map((item) => {
        const el = document.getElementById(item.id);
        if (!el) return { id: item.id, top: Infinity };
        return { id: item.id, top: el.getBoundingClientRect().top };
      });

      const atBottom =
        window.innerHeight + window.scrollY >= document.body.offsetHeight - 40;
      if (atBottom) {
        setActiveId('contact');
        return;
      }

      const passed = offsets.filter((o) => o.top <= 180);
      if (passed.length > 0) {
        setActiveId(passed[passed.length - 1].id);
      } else {
        setActiveId('projects');
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`nav-wrap ${scrolled ? 'nav-scrolled' : ''}`}>
      <div className="nav-bar flex justify-between items-center">
        <a href="#top" className="nav-logo">
          {HERO_CONTENT.name}
        </a>

        <nav aria-label="Primary navigation" className="flex items-center gap-2">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            const mobileClass = item.hideOnSmallMobile ? 'nav-hide-mobile' : '';
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={() => setActiveId(item.id)}
                className={`nav-pill ${isActive ? 'nav-pill--active' : ''} ${mobileClass}`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
