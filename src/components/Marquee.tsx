import { MARQUEE_ITEMS } from '../data/resume';

export function Marquee() {
  const items = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <div className="marquee-strip" aria-label="Core technology stack">
      <div className="marquee-track">
        {items.map((item, idx) => (
          <span key={`${item}-${idx}`} className="inline-flex items-center">
            <span className="marquee-item">{item}</span>
            <span className="marquee-dot" aria-hidden="true">
              ·
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}
