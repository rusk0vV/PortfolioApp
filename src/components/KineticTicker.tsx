import { CSSProperties, useEffect, useRef, useState } from 'react';

const TICKER_PHRASES = [
  'OPERATIONAL TRANSFORMATION',
  '1,200+ DSA PROOFS',
  'LOW-LATENCY WEBSOCKETS',
  'ML REACH FORECASTING',
  'REDIS PUB/SUB',
  'DLW PRODUCTION TOOLING',
  'IIIT JABALPUR · 8.7 CGPA',
];

interface KineticTickerProps {
  scrollDir: 'down' | 'up';
  tickerSkewDeg: number;
}

export function KineticTicker({ scrollDir, tickerSkewDeg }: KineticTickerProps) {
  const bandRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(true);

  useEffect(() => {
    const el = bandRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        setInView(entries[0]?.isIntersecting ?? false);
      },
      { threshold: 0 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const items = [...TICKER_PHRASES, ...TICKER_PHRASES];

  return (
    <div
      ref={bandRef}
      data-scroll-dir={scrollDir}
      data-in-view={inView ? 'true' : 'false'}
      style={{ '--ticker-skew': `${tickerSkewDeg.toFixed(2)}deg` } as CSSProperties}
      className="sd-ticker-band"
      aria-label="Engineering focus areas"
    >
      <div className="sd-ticker-badge sd-tabular" aria-hidden="true">
        <svg
          className="sd-dir-arrow"
          width="11"
          height="11"
          viewBox="0 0 12 12"
          fill="none"
        >
          <path
            d="M6 2V10M6 10L2.8 6.8M6 10L9.2 6.8"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <span>{scrollDir === 'down' ? 'FORWARD REEL' : 'REVERSE REEL'}</span>
      </div>

      <div className="sd-ticker-mask">
        <div className="sd-ticker-skew-wrap">
          <div className="sd-ticker-track">
            {items.map((phrase, idx) => (
              <span
                key={`${phrase}-${idx}`}
                style={{ '--item-idx': idx % TICKER_PHRASES.length } as CSSProperties}
                className="sd-ticker-phrase"
              >
                <span>{phrase}</span>
                <span className="sd-ticker-sep" aria-hidden="true" />
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
