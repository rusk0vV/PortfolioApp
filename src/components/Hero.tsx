import { useEffect, useState } from 'react';
import { HERO_DATA } from '../data/resume';

export function Hero() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      setMounted(true);
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  const inClass = mounted ? 'in' : '';

  return (
    <section className="hero-section">
      <div className="hero-top">
        <div className={`eyebrow flex items-center gap-3 reveal d1 ${inClass}`}>
          <span className="eyebrow-line" aria-hidden="true" />
          <span>{HERO_DATA.eyebrow}</span>
        </div>

        <h1 className={`hero-display reveal d2 ${inClass}`}>
          <span className="block">
            <span className="text-grad-blue">{HERO_DATA.line1Blue}</span>
          </span>
          <span className="block">
            <em>{HERO_DATA.line2Italic}</em> &amp;
          </span>
          <span className="block">
            <span className="text-grad-red">{HERO_DATA.line3Red}</span> {HERO_DATA.line3Plain}
          </span>
        </h1>
      </div>

      <div className="hero-bottom flex justify-between items-end">
        <p className={`hero-bio justified reveal d3 ${inClass}`}>
          {HERO_DATA.description}
        </p>
        <a href="#experience" className={`scroll-indicator reveal d4 ${inClass}`}>
          Scroll <span className="bob-arrow">↓</span>
        </a>
      </div>
    </section>
  );
}
