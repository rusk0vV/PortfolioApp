import { HERO_CONTENT } from '../data/resume';

export function Hero() {
  return (
    <section className="hero-section site-container">
      <div className="flex justify-between items-center gap-4 flex-wrap">
        <span className="mono-eyebrow">{HERO_CONTENT.roleEyebrow}</span>
        <span className="mono-eyebrow">{HERO_CONTENT.locationEyebrow}</span>
      </div>

      <div className="wordmark">
        <h1 className="word-layer word-blue">{HERO_CONTENT.name}</h1>
        <span className="word-layer word-red" aria-hidden="true">
          {HERO_CONTENT.name}
        </span>
      </div>

      <h2 className="hero-headline">
        <span className="block">{HERO_CONTENT.headlineLine1}</span>
        <span className="block hero-headline-accent">
          {HERO_CONTENT.headlineLine2Blue}
        </span>
      </h2>

      <div className="flex justify-between items-end gap-6 flex-wrap">
        <p className="hero-sub justified">{HERO_CONTENT.subDescription}</p>
        <a href="#how-i-think" className="hero-scroll">
          Scroll ↓
        </a>
      </div>
    </section>
  );
}
