import { useEffect, useState } from 'react';
import { FontTheme, HERO_CONTENT } from '../data/resume';

interface NavProps {
  scrolled: boolean;
  activeNav: string;
  onSelectNav: (id: string) => void;
  fontTheme: FontTheme;
  onChangeFontTheme: (theme: FontTheme) => void;
  xrayOn: boolean;
  onToggleXray: () => void;
}

export function Nav({
  scrolled,
  activeNav,
  onSelectNav,
  fontTheme,
  onChangeFontTheme,
  xrayOn,
  onToggleXray,
}: NavProps) {
  const [istTime, setIstTime] = useState('');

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

  const navItems = [
    { id: 'work', label: 'Work', hideXs: false },
    { id: 'trajectory', label: 'Trajectory', hideXs: true },
    { id: 'stack', label: 'Stack', hideXs: true },
    { id: 'contact', label: 'Contact', hideXs: false },
  ];

  return (
    <header className={`sd-nav-wrap ${scrolled ? 'sd-nav-wrap--scrolled' : ''}`}>
      <div className="sd-nav-inner flex justify-between items-center gap-4">
        <div className="flex items-center gap-4">
          <a href="#top" className="sd-brand-pill">
            <span className="sd-brand-dot" aria-hidden="true" />
            <span>{HERO_CONTENT.name}</span>
          </a>
          <span className="sd-status-readout sd-tabular">
            JABALPUR · {istTime} · OPEN 2027
          </span>
        </div>

        <nav aria-label="Primary navigation" className="flex items-center gap-1">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={() => onSelectNav(item.id)}
              className={`sd-nav-link ${activeNav === item.id ? 'sd-nav-link--active' : ''} ${
                item.hideXs ? 'sd-hide-xs' : ''
              }`}
            >
              {item.label}
            </a>
          ))}

          <button
            type="button"
            aria-pressed={xrayOn}
            onClick={onToggleXray}
            className={`sd-xray-btn ${xrayOn ? 'sd-xray-btn--active' : ''}`}
            title="Toggle Swiss 12-column & baseline grid X-Ray (Shortcut: G)"
          >
            <svg width="13" height="13" viewBox="0 0 14 14" fill="none" aria-hidden="true">
              <rect
                x="1.5"
                y="1.5"
                width="11"
                height="11"
                rx="2"
                stroke="currentColor"
                strokeWidth="1.4"
              />
              <line x1="5.2" y1="1.5" x2="5.2" y2="12.5" stroke="currentColor" strokeWidth="1.2" />
              <line x1="8.8" y1="1.5" x2="8.8" y2="12.5" stroke="currentColor" strokeWidth="1.2" />
              <line x1="1.5" y1="7" x2="12.5" y2="7" stroke="currentColor" strokeWidth="1.2" />
            </svg>
            <span>X-Ray</span>
            <span className="sd-kbd-chip sd-hide-xs" aria-hidden="true">
              G
            </span>
          </button>

          <select
            aria-label="Typography pairing"
            value={fontTheme}
            onChange={(e) => onChangeFontTheme(e.target.value as FontTheme)}
            className="sd-type-select sd-hide-xs"
          >
            <option value="editorial-swiss">Bricolage + Caslon</option>
            <option value="kinetic-grotesk">Archivo Swiss</option>
            <option value="pure-bricolage">Pure Bricolage</option>
          </select>
        </nav>
      </div>
    </header>
  );
}
